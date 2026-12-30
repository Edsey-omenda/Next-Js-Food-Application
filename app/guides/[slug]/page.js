import Link from "next/link";
import { notFound } from "next/navigation";
import ui from "@/components/ui.module.css";
import { findGuide, guides } from "@/data/guides";
import styles from "./page.module.css";

export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const guide = findGuide((await params).slug);
  if (!guide) notFound();
  return { title: guide.title, description: guide.summary };
}

export default async function GuidePage({ params }) {
  const guide = findGuide((await params).slug);
  if (!guide) notFound();
  const next = guides[(guides.indexOf(guide) + 1) % guides.length];
  return (
    <main className={`${ui.page} ${ui.narrow}`}>
      <p>
        <Link className={ui.link} href="/guides">
          All guides
        </Link>
      </p>
      <header className={ui.intro}>
        <h1>{guide.title}</h1>
        <p>{guide.summary}</p>
      </header>
      <div className={styles.text}>
        {guide.sections.map(([heading, body]) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {Array.isArray(body) ? (
              <ul>
                {body.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p>{body}</p>
            )}
          </section>
        ))}
      </div>
      {guide.source && (
        <p>
          Source:{" "}
          <a className={ui.link} href={guide.source.url}>
            {guide.source.label}
          </a>
        </p>
      )}
      <p className={ui.notice}>
        Next guide:{" "}
        <Link className={ui.link} href={`/guides/${next.slug}`}>
          {next.title}
        </Link>
      </p>
    </main>
  );
}
