import MealItem from "./meal-item";
import ui from "@/components/ui.module.css";

export default function MealsGrid({ meals }) {
  return (
    <ul className={ui.meals}>
      {meals.map((meal, index) => (
        <li key={meal.slug}>
          <MealItem meal={meal} priority={index < 2} />
        </li>
      ))}
    </ul>
  );
}
