import Link from "next/link";
import Posts from "@/components/community/posts";
import SampleNote from "@/components/community/sample-note";
import ui from "@/components/ui.module.css";
import { threads } from "@/data/community";

export const metadata = { title: "Discussions", description: "Cooking questions, answers and ideas." };

export default function DiscussionsPage() {
  return (
    <main className={ui.page}>
      <header className={ui.intro}>
        <h1>
          Talk about <span className={ui.highlight}>food</span>
        </h1>
        <p>Questions, answers and ideas from the kitchen.</p>
      </header>
      <SampleNote />
      <ul className={ui.grid} style={{ marginBottom: "2rem" }}>
        {threads.map((thread) => (
          <li key={thread.slug} className={ui.panel}>
            <span className={ui.chip}>{thread.topic}</span>
            <h2 style={{ marginTop: "0.75rem", fontSize: "1.3rem" }}>
              <Link className={ui.link} href={`/community/discussions/${thread.slug}`}>
                {thread.title}
              </Link>
            </h2>
            <p className={ui.muted}>
              {thread.author} · {thread.replies.length} {thread.replies.length === 1 ? "reply" : "replies"}
            </p>
          </li>
        ))}
      </ul>
      <Posts />
    </main>
  );
}
