"use client";

import { useState } from "react";
import Link from "next/link";
import { formatAmount, formatMinutes, formatName } from "@/lib/amounts";
import { mergeIngredients, planDays, planTimes, update, useReady, useStore } from "@/lib/store";
import ui from "@/components/ui.module.css";
import CookMode from "./cook-mode";
import MealPicture from "./meal-picture";
import SaveButton from "./save-button";
import styles from "./recipe-view.module.css";

function Rating({ slug }) {
  const mine = useStore().ratings[slug] ?? 0;
  return (
    <fieldset className={styles.rating}>
      <legend>Your rating</legend>
      {[1, 2, 3, 4, 5].map((stars) => (
        <label key={stars} className={stars <= mine ? styles.lit : undefined}>
          <input type="radio" name="rating" value={stars} checked={mine === stars} onChange={() => update((store) => ({ ratings: { ...store.ratings, [slug]: stars } }))} />
          <span aria-hidden="true">★</span>
          <span className={styles.hidden}>{stars === 1 ? "1 star" : `${stars} stars`}</span>
        </label>
      ))}
    </fieldset>
  );
}

function Notes({ slug }) {
  const saved = useStore().notes[slug] ?? "";
  const [message, setMessage] = useState("");

  function save(event) {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get("note").trim();
    const done = update((store) => ({ notes: { ...store.notes, [slug]: text } }));
    setMessage(done ? "Saved on this device." : "Your browser couldn't save this.");
  }

  return (
    <form onSubmit={save}>
      <div className={ui.field}>
        <label htmlFor="note">Your notes</label>
        <textarea id="note" name="note" rows="4" maxLength={2000} defaultValue={saved} placeholder="Less salt next time…" onChange={() => setMessage("")} />
        <small>Only you can see these.</small>
      </div>
      <div className={ui.row}>
        <button className={`${ui.button} ${ui.quiet}`}>Save notes</button>
        <span role="status">{message}</span>
      </div>
    </form>
  );
}

function AddToPlan({ slug }) {
  const [message, setMessage] = useState("");

  function add(event) {
    event.preventDefault();
    const { day, time } = Object.fromEntries(new FormData(event.currentTarget));
    const done = update((store) => ({ plan: { ...store.plan, [`${day}-${time}`]: slug } }));
    setMessage(done ? `Added to ${day} ${time.toLowerCase()}.` : "Your browser couldn't save this.");
  }

  return (
    <form onSubmit={add}>
      <h2>Plan this meal</h2>
      <div className={ui.fields}>
        <div className={ui.field}>
          <label htmlFor="day">Day</label>
          <select id="day" name="day">
            {planDays.map((day) => (
              <option key={day}>{day}</option>
            ))}
          </select>
        </div>
        <div className={ui.field}>
          <label htmlFor="time">Meal</label>
          <select id="time" name="time" defaultValue="Dinner">
            {planTimes.map((time) => (
              <option key={time}>{time}</option>
            ))}
          </select>
        </div>
      </div>
      <button className={`${ui.button} ${ui.quiet}`}>Add to planner</button>
      <p role="status">
        {message}{" "}
        {message.startsWith("Added") && (
          <Link className={ui.link} href="/planner">
            Open planner
          </Link>
        )}
      </p>
    </form>
  );
}

export default function RecipeView({ meal, cookHref }) {
  const ready = useReady();
  const [servings, setServings] = useState(meal.servings);
  const [cooking, setCooking] = useState(false);
  const [message, setMessage] = useState("");
  const scale = servings / meal.servings;

  function changeServings(next) {
    setServings(next);
    setMessage("");
  }

  function addToList() {
    const done = update((store) => ({ list: mergeIngredients(store.list, meal.ingredients, scale) }));
    setMessage(done ? "Added to your shopping list." : "Your browser couldn't save this.");
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.image}>
          <MealPicture meal={meal} priority sizes="(max-width: 1000px) 90vw, 34rem" />
        </div>
        <div className={styles.headerText}>
          <h1>{meal.title}</h1>
          <p className={styles.creator}>
            by {cookHref ? <Link href={cookHref}>{meal.creator}</Link> : meal.creator}
          </p>
          <p className={styles.summary}>{meal.summary}</p>
          <ul className={`${ui.row} ${styles.facts}`}>
            {[formatMinutes(meal.minutes), meal.difficulty, meal.course, meal.cuisine, ...meal.diets].filter(Boolean).map((fact) => (
              <li key={fact} className={ui.chip}>
                {fact}
              </li>
            ))}
          </ul>
          <div className={`${ui.row} ${ui.noPrint}`}>
            <button type="button" className={ui.button} onClick={() => setCooking(true)}>
              Start cooking
            </button>
            <button type="button" className={`${ui.button} ${ui.quiet}`} onClick={() => window.print()}>
              Print
            </button>
            {!meal.mine && <SaveButton slug={meal.slug} title={meal.title} />}
          </div>
        </div>
      </header>

      <div className={styles.columns}>
        <section className={`${ui.panel} ${styles.ingredients}`} aria-labelledby="ingredients">
          <h2 id="ingredients">Ingredients</h2>
          <div className={styles.servings}>
            <button type="button" aria-label="Fewer servings" disabled={servings <= 1} onClick={() => changeServings(servings - 1)} className={ui.noPrint}>
              −
            </button>
            <span role="status">
              {servings} {servings === 1 ? "serving" : "servings"}
            </span>
            <button type="button" aria-label="More servings" disabled={servings >= 50} onClick={() => changeServings(servings + 1)} className={ui.noPrint}>
              +
            </button>
          </div>
          <ul className={styles.list}>
            {meal.ingredients.map(([amount, unit, name], index) => (
              <li key={index}>
                <label>
                  <input type="checkbox" />
                  <span>
                    <strong>{formatAmount(amount === null ? null : amount * scale, unit)}</strong> {formatName(amount * scale, unit, name)}
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <div className={ui.noPrint}>
            <button type="button" className={ui.button} onClick={addToList}>
              Add to shopping list
            </button>
            <p role="status">
              {message}{" "}
              {message.startsWith("Added") && (
                <Link className={ui.link} href="/shopping-list">
                  Open list
                </Link>
              )}
            </p>
          </div>
        </section>

        <section aria-labelledby="method" className={styles.method}>
          <h2 id="method">Method</h2>
          {scale !== 1 && (
            <p className={ui.notice}>
              Ingredient amounts are adjusted. Any amounts and cooking times in the steps are for {meal.servings} servings.
            </p>
          )}
          <ol>
            {meal.steps.map((step, index) => (
              <li key={index}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          {meal.tip && (
            <p className={ui.notice}>
              <strong>Tip:</strong> {meal.tip}
            </p>
          )}
        </section>
      </div>

      <div className={`${styles.extras} ${ui.noPrint}`}>
        <section className={ui.panel}>
          <AddToPlan slug={meal.slug} />
        </section>
        <section className={ui.panel} aria-label="Your rating and notes">
          <Rating slug={meal.slug} />
          <Notes key={ready ? "mine" : "blank"} slug={meal.slug} />
        </section>
      </div>

      {cooking && <CookMode title={meal.title} steps={meal.steps} onClose={() => setCooking(false)} />}
    </>
  );
}
