"use client";

import { useState } from "react";
import Link from "next/link";
import { formatAmount, formatName, parseIngredient } from "@/lib/amounts";
import { mergeIngredients, update, useReady, useStore } from "@/lib/store";
import ui from "@/components/ui.module.css";
import styles from "./shopping-list.module.css";

const itemText = ({ amount, unit, name }) => [formatAmount(amount, unit), formatName(amount, unit, name)].filter(Boolean).join(" ");

export default function ShoppingList() {
  const { list } = useStore();
  const ready = useReady();
  const [message, setMessage] = useState("");
  const left = list.filter((item) => !item.done);

  function add(event) {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get("item").trim();
    if (!text) return;
    const done = update((store) => ({ list: mergeIngredients(store.list, [parseIngredient(text)]) }));
    setMessage(done ? "" : "Your browser couldn't save this.");
    if (done) event.currentTarget.reset();
  }

  const change = (id, done) =>
    update((store) => ({ list: store.list.map((item) => (item.id === id ? { ...item, done } : item)) }));

  async function copy() {
    try {
      await navigator.clipboard.writeText(left.map(itemText).join("\n"));
      setMessage("Copied. Paste it into any message or note.");
    } catch {
      setMessage("Your browser didn't allow copying.");
    }
  }

  if (!ready) return <p>Opening your list…</p>;
  return (
    <>
      <form onSubmit={add} className={`${styles.add} ${ui.noPrint}`}>
        <div className={ui.field}>
          <label htmlFor="item">Add something</label>
          <input id="item" name="item" maxLength={100} placeholder="2 lemons" autoComplete="off" />
        </div>
        <button className={ui.button}>Add</button>
      </form>
      {list.length ? (
        <>
          <p role="status">
            {left.length ? `${left.length} ${left.length === 1 ? "item" : "items"} to buy` : "All done!"}
          </p>
          <ul className={styles.list}>
            {[...list].sort((a, b) => a.done - b.done).map((item) => (
              <li key={item.id}>
                <label>
                  <input type="checkbox" checked={item.done} onChange={(event) => change(item.id, event.target.checked)} />
                  <span>{itemText(item)}</span>
                </label>
                <button type="button" className={`${ui.textButton} ${ui.noPrint}`} aria-label={`Remove ${item.name}`} onClick={() => update((store) => ({ list: store.list.filter((other) => other.id !== item.id) }))}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className={`${ui.row} ${ui.noPrint}`}>
            <button type="button" className={ui.button} disabled={!left.length} onClick={copy}>
              Copy list
            </button>
            <button type="button" className={`${ui.button} ${ui.quiet}`} onClick={() => window.print()}>
              Print
            </button>
            <button type="button" className={ui.textButton} onClick={() => window.confirm("Remove everything from your list?") && update(() => ({ list: [] }))}>
              Clear list
            </button>
          </div>
        </>
      ) : (
        <div className={ui.empty}>
          <p>Your list is empty. Add ingredients from any meal, or plan a whole week.</p>
          <Link className={ui.button} href="/planner">
            Open planner
          </Link>
        </div>
      )}
      <p role="status">{message}</p>
    </>
  );
}
