import { Suspense } from "react";
import Link from "next/link";
import MealBrowser from "@/components/meals/meal-browser";
import MealsGrid from "@/components/meals/meals-grid";
import ui from "@/components/ui.module.css";
import { meals } from "@/data/meals";

export const metadata = {
  title: "All Meals",
  description: "Search recipes by dish, ingredient, time, diet or cuisine.",
};

export default function MealsPage() {
  return (
    <main className={ui.page}>
      <header className={ui.intro}>
        <h1>
          Delicious meals, created{" "}
          <span className={ui.highlight}>by you</span>
        </h1>
        <p>
          Choose your favorite recipe and cook it yourself, or{" "}
          <Link className={ui.link} href="/meals/share">
            write down your own
          </Link>
          .
        </p>
      </header>
      <Suspense fallback={<MealsGrid meals={meals} />}>
        <MealBrowser />
      </Suspense>
    </main>
  );
}
