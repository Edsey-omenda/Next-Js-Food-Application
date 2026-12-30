"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useReady, useStore } from "@/lib/store";
import RecipeView from "@/components/meals/recipe-view";
import ui from "@/components/ui.module.css";

export default function MyRecipe() {
  const id = useSearchParams().get("id");
  const recipe = useStore().mine.find((meal) => meal.slug === id);
  if (!useReady()) return <p>Opening your recipe…</p>;
  if (!recipe)
    return (
      <div className={ui.empty}>
        <p>This recipe isn&apos;t saved in this browser.</p>
        <Link className={ui.button} href="/my-kitchen">
          Go to my kitchen
        </Link>
      </div>
    );
  return (
    <>
      <RecipeView key={recipe.slug} meal={recipe} />
      <p className={ui.noPrint}>
        <Link className={ui.link} href={`/meals/share?edit=${recipe.slug}`}>
          Edit this recipe
        </Link>
      </p>
    </>
  );
}
