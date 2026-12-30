import { Suspense } from "react";
import MyRecipe from "@/components/kitchen/my-recipe";
import ui from "@/components/ui.module.css";

export const metadata = { title: "My Recipe", robots: { index: false } };

export default function MyRecipePage() {
  return (
    <main className={ui.page}>
      <Suspense fallback={<p>Opening your recipe…</p>}>
        <MyRecipe />
      </Suspense>
    </main>
  );
}
