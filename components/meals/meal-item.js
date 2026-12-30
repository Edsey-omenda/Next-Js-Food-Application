import Link from "next/link";
import { formatMinutes } from "@/lib/amounts";
import MealPicture from "./meal-picture";
import SaveButton from "./save-button";
import styles from "./meal-item.module.css";

export default function MealItem({
  meal,
  href = `/meals/${meal.slug}`,
  priority = false,
}) {
  return (
    <article className={styles.meal}>
      <div className={styles.picture}>
        <MealPicture meal={meal} priority={priority} sizes="(max-width: 700px) 90vw, 25rem" />
        {!meal.mine && (
          <div className={styles.save}>
            <SaveButton slug={meal.slug} title={meal.title} />
          </div>
        )}
      </div>
      <div className={styles.headerText}>
        <h3>{meal.title}</h3>
        <p>by {meal.creator}</p>
      </div>
      <p className={styles.summary}>{meal.summary}</p>
      <div className={styles.actions}>
        <span>
          {formatMinutes(meal.minutes)} · {meal.difficulty}
        </span>
        <Link href={href} aria-label={`View ${meal.title}`}>
          View Details
        </Link>
      </div>
    </article>
  );
}
