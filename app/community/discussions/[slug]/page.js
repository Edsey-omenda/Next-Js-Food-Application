import Link from "next/link";
import { notFound } from "next/navigation";
import Posts from "@/components/community/posts";
import SampleNote from "@/components/community/sample-note";
import styles from "@/components/community/posts.module.css";
import ui from "@/components/ui.module.css";
import { findThread, threads } from "@/data/community";

export const generateStaticParams = () => threads.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const thread = findThread((await params).slug);
  if (!thread) notFound();
  return { title: thread.title, description: thread.text };
}

export default async function DiscussionPage({ params }) {
  const thread = findThread((await params).slug);
  if (!thread) notFound();
  return (
    <main className={`${ui.page} ${ui.narrow}`}>
      <p>
        <Link className={ui.link} href="/community/discussions">
          All discussions
        </Link>
      </p>
      <header className={ui.intro}>
        <span className={ui.chip}>{thread.topic}</span>
        <h1 style={{ marginTop: "0.75rem" }}>{thread.title}</h1>
        <p className={ui.muted}>{thread.author}</p>
        <p>{thread.text}</p>
      </header>
      <SampleNote />
      <h2 className={ui.heading}>Replies</h2>
      <ul className={styles.posts}>
        {thread.replies.map(([author, text]) => (
          <li key={author}>
            <p className={ui.muted}>{author}</p>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <Posts thread={thread.slug} />
    </main>
  );
}
