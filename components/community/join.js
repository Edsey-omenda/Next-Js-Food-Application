"use client";

import { useState } from "react";
import Link from "next/link";
import { update, useReady, useStore } from "@/lib/store";
import ui from "@/components/ui.module.css";

export default function Join() {
  const { profile } = useStore();
  const ready = useReady();
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  function join(event) {
    event.preventDefault();
    const { name, favorite } = Object.fromEntries(new FormData(event.currentTarget));
    if (!name.trim()) return;
    const saved = update(() => ({ profile: { name: name.trim(), favorite: favorite.trim() } }));
    setError(saved ? "" : "Your browser couldn't save this.");
    if (saved) setEditing(false);
  }

  if (ready && profile && !editing)
    return (
      <section id="join" className={ui.panel}>
        <h2>Welcome, {profile.name}!</h2>
        <p>{profile.favorite ? `Favorite food: ${profile.favorite}.` : "Your name will appear on the recipes and comments you write."}</p>
        <div className={ui.row}>
          <Link className={ui.button} href="/community/discussions">
            Join a discussion
          </Link>
          <button type="button" className={ui.textButton} onClick={() => setEditing(true)}>
            Edit profile
          </button>
          <button type="button" className={ui.textButton} onClick={() => update(() => ({ profile: null }))}>
            Leave
          </button>
        </div>
      </section>
    );

  return (
    <section id="join" className={ui.panel}>
      <h2>Join the community</h2>
      <p>No email or password. Just tell us what to call you.</p>
      <form onSubmit={join} key={String(ready)}>
        <div className={ui.fields}>
          <div className={ui.field}>
            <label htmlFor="join-name">Your name</label>
            <input id="join-name" name="name" maxLength={60} autoComplete="given-name" required defaultValue={profile?.name} />
          </div>
          <div className={ui.field}>
            <label htmlFor="join-favorite">Favorite food (optional)</label>
            <input id="join-favorite" name="favorite" maxLength={60} defaultValue={profile?.favorite} />
          </div>
        </div>
        <button className={ui.button}>{editing ? "Save" : "Join"}</button>
        <p role="alert">{error}</p>
      </form>
    </section>
  );
}
