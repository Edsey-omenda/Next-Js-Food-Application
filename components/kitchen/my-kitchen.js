"use client";

import Link from "next/link";
import { mealHref, update, useReady, useStore } from "@/lib/store";
import { meals } from "@/data/meals";
import MealItem from "@/components/meals/meal-item";
import MealsGrid from "@/components/meals/meals-grid";
import ui from "@/components/ui.module.css";

function remove(recipe) {
  if (!window.confirm(`Delete “${recipe.title}”? This can't be undone.`)) return;
  update((store) => ({
    mine: store.mine.filter((other) => other.slug !== recipe.slug),
    plan: Object.fromEntries(Object.entries(store.plan).filter(([, slug]) => slug !== recipe.slug)),
  }));
}

export default function MyKitchen() {
  const store = useStore();
  if (!useReady()) return <p>Opening your kitchen…</p>;
  const saved = store.saved.map((slug) => meals.find((meal) => meal.slug === slug)).filter(Boolean);

  return (
    <>
      <h2 className={ui.heading}>Saved meals</h2>
      {saved.length ? (
        <MealsGrid meals={saved} />
      ) : (
        <div className={ui.empty}>
          <p>Tap the heart on any meal to keep it here.</p>
          <Link className={ui.button} href="/meals">
            Browse meals
          </Link>
        </div>
      )}

      <div className={ui.headingRow}>
        <h2 className={ui.heading}>Your own recipes</h2>
        {store.mine.length > 0 && (
          <Link className={ui.link} href="/meals/share">
            Add another
          </Link>
        )}
      </div>
      {store.mine.length ? (
        <ul className={ui.meals}>
          {store.mine.map((recipe) => (
            <li key={recipe.slug}>
              <MealItem meal={recipe} href={mealHref(recipe)} />
            </li>
          ))}
        </ul>
      ) : (
        <div className={ui.empty}>
          <p>Nothing here yet. Which recipe do you never want to lose?</p>
          <Link className={ui.button} href="/meals/share">
            Write a recipe
          </Link>
        </div>
      )}
      {store.mine.length > 0 && (
        <>
          <h3>Manage your recipes</h3>
          <ul>
            {store.mine.map((recipe) => (
              <li key={recipe.slug}>
                <span className={ui.row}>
                  {recipe.title}
                  <Link className={ui.link} href={`/meals/share?edit=${recipe.slug}`} aria-label={`Edit ${recipe.title}`}>
                    Edit
                  </Link>
                  <button type="button" className={ui.textButton} onClick={() => remove(recipe)} aria-label={`Delete ${recipe.title}`}>
                    Delete
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
