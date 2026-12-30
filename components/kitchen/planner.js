"use client";

import { useState } from "react";
import Link from "next/link";
import { meals } from "@/data/meals";
import { anyMeal, mealHref, mergeIngredients, planDays, planTimes, update, useReady, useStore } from "@/lib/store";
import ui from "@/components/ui.module.css";
import styles from "./planner.module.css";

export default function Planner() {
  const store = useStore();
  const ready = useReady();
  const [message, setMessage] = useState("");
  const planned = planDays
    .flatMap((day) => planTimes.map((time) => store.plan[`${day}-${time}`]))
    .map((slug) => anyMeal(store, slug))
    .filter(Boolean);

  function choose(slot, slug) {
    setMessage("");
    update(({ plan }) => {
      const next = { ...plan, [slot]: slug };
      if (!slug) delete next[slot];
      return { plan: next };
    });
  }

  function shop() {
    const done = update(({ list }) => ({
      list: planned.reduce((all, meal) => mergeIngredients(all, meal.ingredients), list),
    }));
    setMessage(done ? `Added ingredients for ${planned.length} ${planned.length === 1 ? "meal" : "meals"}.` : "Your browser couldn't save this.");
  }

  function clear() {
    if (!window.confirm("Clear every meal from your week?")) return;
    update(() => ({ plan: {} }));
    setMessage("");
  }

  return (
    <>
      <div className={`${ui.row} ${ui.noPrint}`}>
        <button type="button" className={ui.button} disabled={!ready || !planned.length} onClick={shop}>
          Add week to shopping list
        </button>
        <button type="button" className={`${ui.button} ${ui.quiet}`} onClick={() => window.print()}>
          Print
        </button>
        {ready && planned.length > 0 && (
          <button type="button" className={ui.textButton} onClick={clear}>
            Clear week
          </button>
        )}
      </div>
      <p role="status">
        {message}{" "}
        {message.startsWith("Added") && (
          <Link className={ui.link} href="/shopping-list">
            Open list
          </Link>
        )}
      </p>
      <ul className={styles.week}>
        {planDays.map((day) => (
          <li key={day} className={ui.panel}>
            <h2>{day}</h2>
            {planTimes.map((time) => {
              const slot = `${day}-${time}`;
              const meal = anyMeal(store, store.plan[slot]);
              return (
                <div key={time} className={styles.slot}>
                  <label htmlFor={slot}>{time}</label>
                  <select id={slot} aria-label={`${day} ${time.toLowerCase()}`} value={meal?.slug ?? ""} disabled={!ready} onChange={(event) => choose(slot, event.target.value)}>
                    <option value="">Nothing planned</option>
                    {store.mine.length > 0 && (
                      <optgroup label="Your recipes">
                        {store.mine.map((mine) => (
                          <option key={mine.slug} value={mine.slug}>
                            {mine.title}
                          </option>
                        ))}
                      </optgroup>
                    )}
                    <optgroup label="All meals">
                      {meals.map(({ slug, title }) => (
                        <option key={slug} value={slug}>
                          {title}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {meal && (
                    <Link className={`${ui.link} ${ui.noPrint}`} href={mealHref(meal)} aria-label={`Open ${meal.title}`}>
                      Open recipe
                    </Link>
                  )}
                </div>
              );
            })}
          </li>
        ))}
      </ul>
    </>
  );
}
