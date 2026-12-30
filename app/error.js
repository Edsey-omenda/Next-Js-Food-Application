"use client";

import ui from "@/components/ui.module.css";

export default function ErrorPage({ reset }) {
  return (
    <main className="error">
      <h1>An error occurred!</h1>
      <p>Something went wrong on this page.</p>
      <button type="button" className={ui.button} onClick={reset}>
        Try again
      </button>
    </main>
  );
}
