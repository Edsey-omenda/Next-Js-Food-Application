"use client";

import { useSyncExternalStore } from "react";
import { meals } from "@/data/meals";
import { singularName } from "@/lib/amounts";

// Everything a visitor saves stays in their own browser. There are no accounts.
const KEY = "nextlevel-food";
const empty = {
  profile: null, // { name, favorite }
  saved: [], // meal slugs
  mine: [], // the visitor's own recipes
  notes: {}, // slug: text
  ratings: {}, // slug: 1 to 5
  plan: {}, // "Monday-Dinner": slug
  list: [], // shopping list items
  going: [], // event ids
  posts: [], // { id, thread, title, text }
};

let state = empty;
let loaded = false;
const listeners = new Set();

function read(text) {
  try {
    const stored = JSON.parse(text) ?? {};
    return Object.fromEntries(
      Object.entries(empty).map(([key, fallback]) => {
        const value = stored[key];
        const usable =
          value &&
          typeof value === "object" &&
          Array.isArray(value) === Array.isArray(fallback);
        return [key, usable ? value : fallback];
      })
    );
  } catch {
    return empty;
  }
}

function load() {
  try {
    state = read(localStorage.getItem(KEY));
  } catch {
    state = empty; // Storage is blocked
  }
  loaded = true;
}

function getState() {
  if (!loaded) load();
  return state;
}

function handleStorage(event) {
  if (event.key !== KEY && event.key !== null) return;
  load();
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  if (listeners.size === 0) window.addEventListener("storage", handleStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
  };
}

/** Saves a change. Returns false when the browser has no room or blocks storage. */
export function update(change) {
  const next = { ...getState(), ...change(getState()) };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  state = next;
  listeners.forEach((listener) => listener());
  return true;
}

export const clearAll = () => update(() => empty);
export const useStore = () => useSyncExternalStore(subscribe, getState, () => empty);

const never = () => () => {};
/** False while the page is first drawn, true once the visitor's own data can be shown. */
export const useReady = () =>
  useSyncExternalStore(never, () => true, () => false);

export const toggle = (items, item) =>
  items.includes(item) ? items.filter((other) => other !== item) : [...items, item];

export const newId = () =>
  `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

export const mealHref = (meal) =>
  meal.mine ? `/my-kitchen/recipe?id=${meal.slug}` : `/meals/${meal.slug}`;

export const anyMeal = (store, slug) =>
  meals.find((meal) => meal.slug === slug) ??
  store.mine.find((meal) => meal.slug === slug);

/** Adds ingredients to a list, joining ones with the same name and unit. */
export function mergeIngredients(list, ingredients, scale = 1) {
  const next = [...list];
  for (const [amount, unit, written] of ingredients) {
    if (/^(warm )?water$/i.test(written)) continue;
    const name = unit ? written : singularName(written);
    const id = `${name.toLowerCase()}|${unit}`;
    const scaled = amount === null ? null : amount * scale;
    const index = next.findIndex((item) => item.id === id);
    const old = next[index];
    if (!old) next.push({ id, amount: scaled, unit, name, done: false });
    else if (old.done) next[index] = { ...old, amount: scaled, done: false };
    else if (scaled !== null)
      next[index] = { ...old, amount: (old.amount ?? 0) + scaled };
  }
  return next;
}

export const planDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export const planTimes = ["Breakfast", "Lunch", "Dinner"];
