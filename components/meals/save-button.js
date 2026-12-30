"use client";

import { toggle, update, useStore } from "@/lib/store";
import styles from "./save-button.module.css";

export default function SaveButton({ slug, title }) {
  const saved = useStore().saved.includes(slug);
  return (
    <button
      type="button"
      className={saved ? `${styles.save} ${styles.on}` : styles.save}
      aria-pressed={saved}
      aria-label={`Save ${title}`}
      onClick={() => update((store) => ({ saved: toggle(store.saved, slug) }))}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20.5S3.5 15.4 3.5 9.2A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.5 2.8c0 6.2-8.5 11.3-8.5 11.3Z" />
      </svg>
    </button>
  );
}
