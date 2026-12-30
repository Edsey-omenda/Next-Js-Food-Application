"use client";

import { useState } from "react";
import { newId, update, useStore } from "@/lib/store";
import ui from "@/components/ui.module.css";
import styles from "./posts.module.css";

/** With a thread, the visitor's replies to it. Without one, the questions they started. */
export default function Posts({ thread = null }) {
  const { posts, profile } = useStore();
  const [error, setError] = useState("");
  const mine = posts.filter((post) => post.thread === thread);

  function publish(event) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    const text = form.text.trim();
    const title = form.title?.trim() ?? "";
    if (!text || (!thread && !title)) {
      setError("Please write something first.");
      return;
    }
    const saved = update((store) => ({ posts: [...store.posts, { id: newId(), thread, title, text }] }));
    setError(saved ? "" : "Your browser couldn't save this.");
    if (saved) event.currentTarget.reset();
  }

  return (
    <>
      {mine.length > 0 && (
        <ul className={styles.posts}>
          {mine.map((post) => (
            <li key={post.id} className={styles.mine}>
              {post.title && <h3>{post.title}</h3>}
              <p className={ui.muted}>{profile?.name ?? "You"} · only visible to you</p>
              <p className={styles.text}>{post.text}</p>
              <button type="button" className={ui.textButton} onClick={() => update((store) => ({ posts: store.posts.filter((other) => other.id !== post.id) }))}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={publish} className={ui.panel}>
        <h2>{thread ? "Add your reply" : "Ask a question"}</h2>
        {!thread && (
          <div className={ui.field}>
            <label htmlFor="title">Question</label>
            <input id="title" name="title" maxLength={120} required />
          </div>
        )}
        <div className={ui.field}>
          <label htmlFor="text">{thread ? "Reply" : "Details"}</label>
          <textarea id="text" name="text" rows="4" maxLength={2000} required />
          <small>This demo saves it in your browser. Nobody else will see it.</small>
        </div>
        <button className={ui.button}>{thread ? "Add reply" : "Add question"}</button>
        <p role="alert">{error}</p>
      </form>
    </>
  );
}
