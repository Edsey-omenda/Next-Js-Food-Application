import Image from "next/image";
import DishArt from "./dish-art";
import styles from "./meal-picture.module.css";

/** A photo, the visitor's own picture, or a drawing when there is neither. */
export default function MealPicture({ meal, sizes, priority = false }) {
  if (!meal.image)
    return <DishArt title={meal.title} art={meal.art} className={styles.picture} />;
  if (meal.image.startsWith("data:"))
    // eslint-disable-next-line @next/next/no-img-element -- stored in the browser, nothing to optimise
    return <img src={meal.image} alt={meal.title} className={styles.picture} />;
  return (
    <Image src={meal.image} alt={meal.title} width={1000} height={600} sizes={sizes} priority={priority} className={styles.picture} />
  );
}
