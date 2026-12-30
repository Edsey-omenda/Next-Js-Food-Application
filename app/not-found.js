import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Not found</h1>
      <p>We couldn&apos;t find that page.</p>
      <p>
        <Link href="/meals">Browse all meals</Link>
      </p>
    </main>
  );
}
