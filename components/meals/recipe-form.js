"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { courses } from "@/data/meals";
import { ingredientText, parseIngredient } from "@/lib/amounts";
import { mealHref, newId, update, useReady, useStore } from "@/lib/store";
import ui from "@/components/ui.module.css";
import ImagePicker from "./image-picker";

const lines = (text) => text.split("\n").map((line) => line.trim()).filter(Boolean);

function Form({ meal, name }) {
  const router = useRouter();
  const [image, setImage] = useState(meal?.image ?? null);
  const [error, setError] = useState("");

  function save(event) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    const ingredients = lines(form.ingredients).map(parseIngredient);
    const steps = lines(form.steps).map((text, index) => ({ title: `Step ${index + 1}`, text }));
    if (!form.title.trim() || !ingredients.length || !steps.length) {
      setError("Please add a title, at least one ingredient and at least one step.");
      return;
    }
    const recipe = {
      slug: meal?.slug ?? newId(),
      mine: true,
      title: form.title.trim(),
      creator: form.name.trim() || "You",
      summary: form.summary.trim(),
      course: form.course,
      cuisine: "",
      diets: [],
      difficulty: form.difficulty,
      minutes: Number(form.minutes),
      servings: Number(form.servings),
      ingredients,
      steps,
      image,
    };
    const saved = update((store) => ({
      mine: [recipe, ...store.mine.filter((other) => other.slug !== recipe.slug)],
    }));
    if (saved) router.push(mealHref(recipe));
    else setError("Your browser is out of room for this. Try a recipe without a photo, or remove an older one.");
  }

  return (
    <form onSubmit={save}>
      <div className={ui.field}>
        <label htmlFor="title">Recipe name</label>
        <input id="title" name="title" maxLength={80} required defaultValue={meal?.title} />
      </div>
      <div className={ui.field}>
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" maxLength={60} autoComplete="name" required defaultValue={meal?.creator ?? name} />
      </div>
      <div className={ui.field}>
        <label htmlFor="summary">Short summary</label>
        <input id="summary" name="summary" maxLength={200} required defaultValue={meal?.summary} />
      </div>
      <div className={ui.fields}>
        <div className={ui.field}>
          <label htmlFor="course">Course</label>
          <select id="course" name="course" defaultValue={meal?.course ?? "Main"}>
            {courses.map((course) => (
              <option key={course}>{course}</option>
            ))}
          </select>
        </div>
        <div className={ui.field}>
          <label htmlFor="difficulty">Difficulty</label>
          <select id="difficulty" name="difficulty" defaultValue={meal?.difficulty ?? "Easy"}>
            {["Easy", "Medium", "Hard"].map((level) => (
              <option key={level}>{level}</option>
            ))}
          </select>
        </div>
        <div className={ui.field}>
          <label htmlFor="minutes">Minutes</label>
          <input id="minutes" name="minutes" type="number" min="1" max="1440" required defaultValue={meal?.minutes ?? 30} />
        </div>
        <div className={ui.field}>
          <label htmlFor="servings">Servings</label>
          <input id="servings" name="servings" type="number" min="1" max="50" required defaultValue={meal?.servings ?? 4} />
        </div>
      </div>
      <div className={ui.field}>
        <label htmlFor="ingredients">Ingredients</label>
        <textarea id="ingredients" name="ingredients" rows="7" maxLength={4000} required placeholder={"200 g flour\n2 eggs\n1/2 tsp salt"} defaultValue={meal?.ingredients.map(ingredientText).join("\n")} aria-describedby="ingredients-help" />
        <small id="ingredients-help">One on each line, amount first, so servings can be adjusted.</small>
      </div>
      <div className={ui.field}>
        <label htmlFor="steps">Steps</label>
        <textarea id="steps" name="steps" rows="8" maxLength={8000} required defaultValue={meal?.steps.map((step) => step.text).join("\n")} aria-describedby="steps-help" />
        <small id="steps-help">One on each line. We number them for you.</small>
      </div>
      <ImagePicker image={image} onPick={setImage} />
      <p role="alert">{error}</p>
      <button className={ui.button}>{meal ? "Save changes" : "Save recipe"}</button>
    </form>
  );
}

export default function RecipeForm() {
  const ready = useReady();
  const store = useStore();
  const id = useSearchParams().get("edit");
  const meal = store.mine.find((recipe) => recipe.slug === id);
  // Starts again once the visitor's saved name or recipe is available.
  return <Form key={`${ready}-${meal?.slug}`} meal={meal} name={store.profile?.name ?? ""} />;
}
