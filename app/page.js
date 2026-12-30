import Link from "next/link";
import ImageSlideshow from "@/components/images/image-slideshow";
import MealsGrid from "@/components/meals/meals-grid";
import ui from "@/components/ui.module.css";
import { guides } from "@/data/guides";
import { findMeal, meals } from "@/data/meals";
import styles from "./page.module.css";

const featured = ["authentic-pizza", "kenyan-pilau", "spicy-curry"].map(findMeal);

const shortcuts = [
  ["/meals?time=20", "20 minutes or less", (meal) => meal.minutes <= 20],
  ["/meals?cuisine=Kenyan", "Kenyan kitchen", (meal) => meal.cuisine === "Kenyan"],
  ["/meals?diet=Vegetarian", "Vegetarian", (meal) => meal.diets.includes("Vegetarian")],
  ["/meals?course=Side", "Sides and salads", (meal) => meal.course === "Side"],
];

const steps = [
  ["Find something good", "Search by dish or by what's in your cupboard, then filter by time, diet or cuisine."],
  ["Plan and shop", "Drop meals into your week. Their ingredients become one shopping list."],
  ["Cook without scrolling", "Cook mode shows one step at a time in large text, with timers built in."],
];

export default function Home() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.slideshow}>
          <ImageSlideshow />
        </div>
        <div className={styles.hero}>
          <h1>NextLevel Food for NextLevel Foodies</h1>
          <p>Taste &amp; share food from all over the world.</p>
          <form action="/meals" className={styles.search} role="search">
            <label htmlFor="home-search">What do you feel like eating?</label>
            <div>
              <input id="home-search" type="search" name="q" placeholder="Pizza, beans, coconut…" />
              <button className={ui.button}>Search</button>
            </div>
          </form>
          <div className={styles.cta}>
            <Link href="/community">Join the community</Link>
            <Link href="/meals">Explore Meals</Link>
          </div>
        </div>
      </header>
      <main className={ui.page}>
        <div className={ui.headingRow}>
          <h2 className={ui.heading}>Cook one of these tonight</h2>
          <Link className={ui.link} href="/meals">
            See all {meals.length} meals
          </Link>
        </div>
        <MealsGrid meals={featured} />

        <h2 className={ui.heading}>Start with what suits you</h2>
        <ul className={styles.shortcuts}>
          {shortcuts.map(([href, label, matches]) => (
            <li key={href}>
              <Link href={href}>
                {label}
                <span>{meals.filter(matches).length} meals</span>
              </Link>
            </li>
          ))}
        </ul>

        <h2 className={ui.heading}>How it works</h2>
        <ol className={styles.steps}>
          {steps.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>

        <div className={ui.headingRow}>
          <h2 className={ui.heading}>Get better at the basics</h2>
          <Link className={ui.link} href="/guides">
            All guides
          </Link>
        </div>
        <ul className={ui.grid}>
          {guides.slice(0, 3).map((guide) => (
            <li key={guide.slug} className={ui.panel}>
              <h3>{guide.title}</h3>
              <p>{guide.summary}</p>
              <Link className={ui.link} href={`/guides/${guide.slug}`}>
                Read: {guide.title}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
