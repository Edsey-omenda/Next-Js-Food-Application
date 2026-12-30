import Link from "next/link";
import SampleNote from "@/components/community/sample-note";
import ui from "@/components/ui.module.css";
import { cooks } from "@/data/community";

export const metadata = { title: "Cooks", description: "The people behind the recipes." };

export default function CooksPage() {
  return (
    <main className={ui.page}>
      <header className={ui.intro}>
        <h1>
          Meet the <span className={ui.highlight}>cooks</span>
        </h1>
        <p>Every recipe has someone behind it. Find a style of cooking you like.</p>
      </header>
      <SampleNote />
      <ul className={ui.grid}>
        {cooks.map((cook) => (
          <li key={cook.slug} className={ui.panel}>
            <h2>
              <Link className={ui.link} href={`/community/cooks/${cook.slug}`}>
                {cook.name}
              </Link>
            </h2>
            <p>{cook.speciality}</p>
            <p className={ui.muted}>
              {cook.meals.length} {cook.meals.length === 1 ? "recipe" : "recipes"}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
