"use client";

import { useRef, useState } from "react";
import ui from "@/components/ui.module.css";
import styles from "./image-picker.module.css";

const WIDEST = 900;

/** Shrinks a photo so it fits in the browser's small storage. */
async function shrink(file) {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, WIDEST / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  const context = canvas.getContext("2d");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.8);
}

export default function ImagePicker({ image, onPick }) {
  const input = useRef(null);
  const [error, setError] = useState("");

  async function handleChange(event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    try {
      onPick(await shrink(file));
      setError("");
    } catch {
      setError("That file couldn't be read. Try a JPG or PNG photo.");
    }
  }

  return (
    <div className={ui.field}>
      <span className={ui.label}>Photo (optional)</span>
      <div className={styles.controls}>
        <div className={styles.preview}>
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element -- a local picture, nothing to optimise
            <img src={image} alt="The photo you picked" />
          ) : (
            <p>No photo yet</p>
          )}
        </div>
        <input className={styles.input} type="file" accept="image/png, image/jpeg, image/webp" aria-label="Photo" tabIndex={-1} ref={input} onChange={handleChange} />
        <div>
          <button className={`${ui.button} ${ui.quiet}`} type="button" onClick={() => input.current.click()}>
            {image ? "Change photo" : "Pick a photo"}
          </button>
          {image && (
            <p>
              <button className={ui.textButton} type="button" onClick={() => onPick(null)}>
                Remove photo
              </button>
            </p>
          )}
          <p role="alert">{error}</p>
        </div>
      </div>
    </div>
  );
}
