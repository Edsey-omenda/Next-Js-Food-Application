import { Suspense } from "react";
import RecipeForm from "@/components/meals/recipe-form";
import ui from "@/components/ui.module.css";

export const metadata = {
  title: "Share a Recipe",
  description: "Write down your own recipe and cook from it like any other.",
};

export default function SharePage() {
  return (
    <main className={`${ui.page} ${ui.narrow}`}>
      <header className={ui.intro}>
        <h1>
          Share your <span className={ui.highlight}>favorite meal</span>
        </h1>
        <p>Write it once, then scale it, plan it and cook from it like any other recipe here.</p>
      </header>
      <p className={ui.notice}>
        This site is a demo, so your recipe is saved in this browser only. It isn&apos;t published or sent to anyone.
      </p>
      <Suspense>
        <RecipeForm />
      </Suspense>
    </main>
  );
}
