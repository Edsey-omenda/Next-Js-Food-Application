import Link from "next/link";
import { notFound } from "next/navigation";
import MealsGrid from "@/components/meals/meals-grid";
import ui from "@/components/ui.module.css";
import { cooks, findCook } from "@/data/community";

export const generateStaticParams = () => cooks.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const cook = findCook((await params).slug);
  if (!cook) notFound();
  return { title: cook.name, description: cook.bio };
}

export default async function CookPage({ params }) {
  const cook = findCook((await params).slug);
  if (!cook) notFound();
  return (
    <main className={ui.page}>
      <p>
        <Link className={ui.link} href="/community/cooks">
          All cooks
        </Link>
      </p>
      <header className={ui.intro}>
        <h1>{cook.name}</h1>
        <p>{cook.bio}</p>
        <p className={ui.muted}>Sample profile</p>
      </header>
      <h2 className={ui.heading}>Recipes by {cook.name}</h2>
      <MealsGrid meals={cook.meals} />
    </main>
  );
}
