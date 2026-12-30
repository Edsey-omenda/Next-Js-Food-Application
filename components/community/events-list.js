"use client";

import Link from "next/link";
import { events } from "@/data/community";
import { findMeal } from "@/data/meals";
import { toggle, update, useReady, useStore } from "@/lib/store";
import ui from "@/components/ui.module.css";

const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const order = ["", "First", "Second", "Third", "Fourth"];

/** The next time an event like "second Saturday of the month" comes round. */
function nextDate({ weekday, week, time }, now) {
  const [hour, minute] = time.split(":").map(Number);
  for (const ahead of [0, 1]) {
    const first = new Date(now.getFullYear(), now.getMonth() + ahead, 1);
    const day = 1 + ((weekday - first.getDay() + 7) % 7) + (week - 1) * 7;
    const date = new Date(first.getFullYear(), first.getMonth(), day, hour, minute);
    if (date > now) return date;
  }
  return null;
}

export default function EventsList() {
  const { going } = useStore();
  const ready = useReady();
  const now = ready ? new Date() : null;
  const list = events.map((event) => ({ ...event, date: now && nextDate(event, now) }));
  if (now) list.sort((a, b) => a.date - b.date);

  return (
    <ul className={ui.grid}>
      {list.map((event) => {
        const joined = going.includes(event.id);
        return (
          <li key={event.id} className={ui.panel}>
            <span className={ui.chip}>{event.place}</span>
            <h2 style={{ marginTop: "0.75rem" }}>{event.title}</h2>
            <p>
              <strong>
                {event.date
                  ? event.date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })
                  : `${order[event.week]} ${names[event.weekday]} of the month`}
                , {event.time}
              </strong>
              <br />
              <span className={ui.muted}>
                {order[event.week]} {names[event.weekday]} of every month
              </span>
            </p>
            <p>{event.text}</p>
            <p>
              Cooking:{" "}
              <Link className={ui.link} href={`/meals/${event.meal}`}>
                {findMeal(event.meal).title}
              </Link>
            </p>
            <button type="button" className={joined ? `${ui.button} ${ui.quiet}` : ui.button} aria-pressed={joined} aria-label={`I'm going to ${event.title}`} onClick={() => update((store) => ({ going: toggle(store.going, event.id) }))}>
              {joined ? "✓ You're going" : "I'm going"}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
