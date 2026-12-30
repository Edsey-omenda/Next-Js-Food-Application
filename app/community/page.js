import Image from "next/image";
import Link from "next/link";

import mealIcon from "@/assets/icons/meal.png";
import communityIcon from "@/assets/icons/community.png";
import eventsIcon from "@/assets/icons/events.png";
import Join from "@/components/community/join";
import SampleNote from "@/components/community/sample-note";
import ui from "@/components/ui.module.css";
import { cooks, threads } from "@/data/community";
import styles from "./page.module.css";

export const metadata = { title: "Community", description: "Meet the cooks, join an event or ask a cooking question." };

const perks = [
  [mealIcon, "Meet the cooks", "See who is behind each recipe and what they love to make.", "/community/cooks"],
  [communityIcon, "Join a discussion", "Ask a question or share the trick that finally worked for you.", "/community/discussions"],
  [eventsIcon, "Cook together", "Monthly sessions, online and in Nairobi.", "/community/events"],
];

export default function CommunityPage() {
  return (
    <main className={ui.page}>
      <header className={ui.intro}>
        <h1>
          One shared passion: <span className={ui.highlight}>Food</span>
        </h1>
        <p>Join our community and share your favorite recipes!</p>
      </header>
      <SampleNote />
      <ul className={styles.perks}>
        {perks.map(([icon, title, text, href]) => (
          <li key={href}>
            <Image src={icon} alt="" sizes="8rem" />
            <h2>
              <Link href={href}>{title}</Link>
            </h2>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <Join />

      <div className={ui.headingRow}>
        <h2 className={ui.heading}>People are talking about</h2>
        <Link className={ui.link} href="/community/discussions">
          All discussions
        </Link>
      </div>
      <ul className={ui.grid}>
        {threads.slice(0, 3).map((thread) => (
          <li key={thread.slug} className={ui.panel}>
            <h3>
              <Link className={ui.link} href={`/community/discussions/${thread.slug}`}>
                {thread.title}
              </Link>
            </h3>
            <p className={ui.muted}>
              {thread.author} · {thread.replies.length} {thread.replies.length === 1 ? "reply" : "replies"}
            </p>
          </li>
        ))}
      </ul>

      <div className={ui.headingRow}>
        <h2 className={ui.heading}>Some of our cooks</h2>
        <Link className={ui.link} href="/community/cooks">
          All {cooks.length} cooks
        </Link>
      </div>
      <ul className={ui.grid}>
        {cooks.slice(-3).map((cook) => (
          <li key={cook.slug} className={ui.panel}>
            <h3>
              <Link className={ui.link} href={`/community/cooks/${cook.slug}`}>
                {cook.name}
              </Link>
            </h3>
            <p>{cook.speciality}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
