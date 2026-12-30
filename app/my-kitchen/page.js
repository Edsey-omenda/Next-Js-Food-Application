import MyKitchen from "@/components/kitchen/my-kitchen";
import ui from "@/components/ui.module.css";

export const metadata = { title: "My Kitchen", description: "Your saved meals and your own recipes." };

export default function MyKitchenPage() {
  return (
    <main className={ui.page}>
      <header className={ui.intro}>
        <h1>
          My <span className={ui.highlight}>kitchen</span>
        </h1>
        <p>The meals you saved and the recipes you wrote, kept in this browser.</p>
      </header>
      <MyKitchen />
    </main>
  );
}
