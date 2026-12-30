import { notFound } from "next/navigation";
import MealsGrid from "@/components/meals/meals-grid";
import RecipeView from "@/components/meals/recipe-view";
import ui from "@/components/ui.module.css";
import { slugOf } from "@/data/community";
import { findMeal, meals, relatedTo } from "@/data/meals";
import { ingredientText } from "@/lib/amounts";

export const generateStaticParams = () =>
  meals.map(({ slug }) => ({ mealSlug: slug }));

export async function generateMetadata({ params }) {
  const meal = findMeal((await params).mealSlug);
  if (!meal) notFound();
  return {
    title: meal.title,
    description: meal.summary,
    openGraph: { title: meal.title, description: meal.summary, images: meal.image ? [meal.image] : [] },
  };
}

// Lets search engines recognise the page as a recipe. They require a photo.
const recipeData = (meal) => ({
  "@context": "https://schema.org",
  "@type": "Recipe",
  name: meal.title,
  description: meal.summary,
  image: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? [`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}${meal.image}`]
    : [meal.image],
  author: { "@type": "Person", name: meal.creator },
  totalTime: `PT${meal.minutes}M`,
  recipeYield: `${meal.servings} servings`,
  recipeCategory: meal.course,
  recipeCuisine: meal.cuisine,
  recipeIngredient: meal.ingredients.map(ingredientText),
  recipeInstructions: meal.steps.map(({ title, text }) => ({ "@type": "HowToStep", name: title, text })),
});

export default async function MealDetailsPage({ params }) {
  const meal = findMeal((await params).mealSlug);
  if (!meal) notFound();

  return (
    <main className={ui.page}>
      {meal.image && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeData(meal)).replace(/</g, "\\u003c") }}
        />
      )}
      <RecipeView meal={meal} cookHref={`/community/cooks/${slugOf(meal.creator)}`} />
      <section className={ui.noPrint}>
        <h2 className={ui.heading}>You might also like</h2>
        <MealsGrid meals={relatedTo(meal)} />
      </section>
    </main>
  );
}
