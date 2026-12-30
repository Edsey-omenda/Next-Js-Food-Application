import ClearData from "@/components/kitchen/clear-data";
import ui from "@/components/ui.module.css";
import styles from "./page.module.css";

export const metadata = { title: "About", description: "What NextLevel Food is, common questions, and what happens to your data." };

const questions = [
  ["Do I need an account?", "No. Everything works straight away."],
  ["Can other people see my recipes and comments?", "No. They are saved in your own browser and are not sent anywhere."],
  ["Will I see my saved meals on another device?", "No. They stay in the browser you used. Clearing your browser's data removes them too."],
  ["Can I trust the vegetarian and vegan labels?", "They describe the ingredients listed in each recipe. Packaged products vary, so check the label, especially if you have an allergy."],
  ["Why are some meals drawn instead of photographed?", "Those recipes don't have their own photo yet."],
];

export default function AboutPage() {
  return (
    <main className={`${ui.page} ${ui.narrow}`}>
      <header className={ui.intro}>
        <h1>
          About <span className={ui.highlight}>NextLevel Food</span>
        </h1>
        <p>A place to find a recipe, plan it, shop for it and cook it without losing your place.</p>
      </header>
      <div className={styles.text}>
        <p>
          NextLevel Food began as a project for learning Next.js, and grew into a full recipe site. It is a demo built by{" "}
          <a className={ui.link} href="https://edspace-solutions.vercel.app">
            James Omenda
          </a>
          , a software engineer in Nairobi.
        </p>
        <h2 id="questions" className={ui.heading}>
          Questions
        </h2>
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
        <h2 id="privacy" className={ui.heading}>
          Your data
        </h2>
        <p>
          Your saved meals, recipes, notes, ratings, plan, shopping list and comments are kept in this browser&apos;s storage. The site has no accounts, no tracking and no database. Its fonts are loaded from Google Fonts, so Google receives your browser&apos;s request for them.
        </p>
        <ClearData />
        <h2 className={ui.heading}>Get in touch</h2>
        <p>
          Found a mistake, or want something like this built?{" "}
          <a className={ui.link} href="https://edspace-solutions.vercel.app/#contact">
            Send a message
          </a>
          .
        </p>
      </div>
    </main>
  );
}
