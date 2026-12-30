import Link from "next/link";
import ui from "@/components/ui.module.css";
import { guides } from "@/data/guides";

export const metadata = { title: "Cooking Guides", description: "Short guides to food safety, knife skills, spices and planning." };

export default function GuidesPage() {
  return (
    <main className={ui.page}>
      <header className={ui.intro}>
        <h1>
          Cook with <span className={ui.highlight}>confidence</span>
        </h1>
        <p>Short guides to the skills every recipe takes for granted.</p>
      </header>
      <ul className={ui.grid}>
        {guides.map((guide) => (
          <li key={guide.slug} className={ui.panel}>
            <span className={ui.chip}>{guide.minutes} min read</span>
            <h2 style={{ marginTop: "0.75rem" }}>
              <Link className={ui.link} href={`/guides/${guide.slug}`}>
                {guide.title}
              </Link>
            </h2>
            <p>{guide.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
