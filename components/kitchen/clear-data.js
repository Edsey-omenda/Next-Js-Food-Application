"use client";

import { useState } from "react";
import { clearAll } from "@/lib/store";
import ui from "@/components/ui.module.css";

export default function ClearData() {
  const [message, setMessage] = useState("");
  function clear() {
    if (!window.confirm("Delete your saved meals, recipes, notes, plan, list and comments? This can't be undone.")) return;
    setMessage(clearAll() ? "Everything you saved has been deleted." : "Your browser didn't allow this.");
  }
  return (
    <>
      <button type="button" className={`${ui.button} ${ui.quiet}`} onClick={clear}>
        Delete my data
      </button>
      <p role="status">{message}</p>
    </>
  );
}
