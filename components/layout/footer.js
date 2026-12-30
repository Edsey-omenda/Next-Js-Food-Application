import Link from "next/link";
import styles from "./footer.module.css";

const groups = [
  ["Cook", [["/meals", "All meals"], ["/guides", "Cooking guides"], ["/meals/share", "Write a recipe"]]],
  ["Plan", [["/planner", "Meal planner"], ["/shopping-list", "Shopping list"], ["/my-kitchen", "My kitchen"]]],
  ["Community", [["/community/cooks", "Cooks"], ["/community/events", "Events"], ["/community/discussions", "Discussions"]]],
  ["Site", [["/about", "About"], ["/about#questions", "Questions"], ["/about#privacy", "Your data"]]],
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <nav className={styles.groups} aria-label="Footer">
        {groups.map(([title, links]) => (
          <div key={title}>
            <h2>{title}</h2>
            <ul>
              {links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <p>
        A demo project by{" "}
        <a href="https://edspace-solutions.vercel.app">James Omenda</a>, built
        with Next.js and React.
      </p>
    </footer>
  );
}
