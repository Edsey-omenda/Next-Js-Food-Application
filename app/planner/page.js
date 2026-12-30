import Planner from "@/components/kitchen/planner";
import ui from "@/components/ui.module.css";

export const metadata = { title: "Meal Planner", description: "Plan a week of meals and turn it into a shopping list." };

export default function PlannerPage() {
  return (
    <main className={ui.page}>
      <header className={ui.intro}>
        <h1>
          Plan your <span className={ui.highlight}>week</span>
        </h1>
        <p>Pick meals for the days you need, then send all the ingredients to your shopping list.</p>
      </header>
      <Planner />
    </main>
  );
}
