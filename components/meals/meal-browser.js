"use client";

import { useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { courses, cuisines, diets, meals } from "@/data/meals";
import ui from "@/components/ui.module.css";
import MealsGrid from "./meals-grid";

const times = [["20", "20 min or less"], ["45", "45 min or less"], ["60", "1 hour or less"]];
const sorts = {
  quickest: (a, b) => a.minutes - b.minutes,
  name: (a, b) => a.title.localeCompare(b.title),
};

function findMeals({ q, course, cuisine, diet, time, sort }) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = meals.filter((meal) => {
    const text = [meal.title, meal.summary, meal.cuisine, meal.creator, ...meal.ingredients.map(([, , name]) => name)]
      .join(" ")
      .toLowerCase();
    return (
      words.every((word) => text.includes(word)) &&
      (!course || meal.course === course) &&
      (!cuisine || meal.cuisine === cuisine) &&
      (!diet || meal.diets.includes(diet)) &&
      (!Number(time) || meal.minutes <= Number(time))
    );
  });
  return sorts[sort] ? found.sort(sorts[sort]) : found;
}

export default function MealBrowser() {
  const router = useRouter();
  const params = useSearchParams();
  const names = ["q", "course", "cuisine", "diet", "time", "sort"];
  const filters = Object.fromEntries(names.map((name) => [name, params.get(name) ?? ""]));
  const found = findMeals(filters);
  const filtered = names.some((name) => name !== "sort" && filters[name]);

  const search = useRef(null);
  // Follows the address (Back, Clear filters) but never overwrites someone typing.
  useEffect(() => {
    if (document.activeElement !== search.current) search.current.value = filters.q;
  }, [filters.q]);

  function apply(event) {
    // The address holds the filters, so a search can be shared or bookmarked.
    const next = new URLSearchParams();
    for (const [name, value] of new FormData(event.currentTarget)) if (value.trim()) next.set(name, value);
    router.replace(next.size ? `/meals?${next}` : "/meals", { scroll: false });
  }

  const select = (name, label, options) => (
    <div className={ui.field}>
      <label htmlFor={name}>{label}</label>
      <select id={name} name={name} value={filters[name]} onChange={() => {}}>
        {options.map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </div>
  );
  const any = (label, options) => [["", label], ...options.map((option) => [option, option])];

  return (
    <>
      <form role="search" onChange={apply} onSubmit={(event) => { event.preventDefault(); apply(event); }}>
        <div className={ui.field}>
          <label htmlFor="q">Search by dish or ingredient</label>
          <input ref={search} id="q" name="q" type="search" defaultValue={filters.q} placeholder="Tomato, chapati, coconut…" />
        </div>
        <div className={ui.fields}>
          {select("course", "Course", any("Any course", courses))}
          {select("cuisine", "Cuisine", any("Any cuisine", cuisines))}
          {select("diet", "Diet", any("Any diet", diets))}
          {select("time", "Time", [["", "Any time"], ...times])}
          {select("sort", "Sort by", [["", "Featured"], ["quickest", "Quickest first"], ["name", "Name, A to Z"]])}
        </div>
      </form>
      <div className={ui.headingRow}>
        <p role="status">
          {found.length} {found.length === 1 ? "meal" : "meals"}
        </p>
        {filtered && (
          <button type="button" className={ui.textButton} onClick={() => router.replace("/meals", { scroll: false })}>
            Clear filters
          </button>
        )}
      </div>
      {found.length ? (
        <MealsGrid meals={found} />
      ) : (
        <div className={ui.empty}>
          <p>No meals match that. Try fewer filters or a different word.</p>
          <button type="button" className={ui.button} onClick={() => router.replace("/meals", { scroll: false })}>
            Show all meals
          </button>
        </div>
      )}
    </>
  );
}
