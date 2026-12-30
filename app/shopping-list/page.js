import ShoppingList from "@/components/kitchen/shopping-list";
import ui from "@/components/ui.module.css";

export const metadata = { title: "Shopping List", description: "One list for everything you plan to cook." };

export default function ShoppingListPage() {
  return (
    <main className={`${ui.page} ${ui.narrow}`}>
      <header className={ui.intro}>
        <h1>
          Shopping <span className={ui.highlight}>list</span>
        </h1>
        <p>Matching ingredients from different meals are added together.</p>
      </header>
      <ShoppingList />
    </main>
  );
}
