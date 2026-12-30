import Link from "next/link";

export default function MealNotFound() {
  return (
    <main className="not-found">
      <h1>Meal not found</h1>
      <p>We couldn&apos;t find that recipe.</p>
      <p>
        <Link href="/meals">Browse all meals</Link>
      </p>
    </main>
  );
}
