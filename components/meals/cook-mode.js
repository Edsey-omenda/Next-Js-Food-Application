"use client";

import { useEffect, useRef, useState } from "react";
import ui from "@/components/ui.module.css";
import styles from "./cook-mode.module.css";

const clock = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

function beep(audio) {
  if (!audio) return;
  for (const delay of [0, 0.4, 0.8]) {
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    volume.gain.value = 0.2;
    tone.frequency.value = 880;
    tone.connect(volume).connect(audio.destination);
    tone.start(audio.currentTime + delay);
    tone.stop(audio.currentTime + delay + 0.2);
  }
}

/** One step at a time in large text. Timers keep running while you move between steps. */
export default function CookMode({ title, steps, onClose }) {
  const dialog = useRef(null);
  const audio = useRef(null);
  const [current, setCurrent] = useState(0);
  const [timers, setTimers] = useState({}); // step: { ends, left }
  const step = steps[current];
  const running = Object.values(timers).some((timer) => timer.left > 0);

  useEffect(() => {
    dialog.current.showModal();
    // Keeps the screen on while cooking, where the browser allows it.
    let lock;
    let closed = false;
    const stayAwake = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        lock = await navigator.wakeLock?.request("screen");
        if (closed) lock?.release();
      } catch {
        // Not allowed, for example on low battery
      }
    };
    stayAwake();
    document.addEventListener("visibilitychange", stayAwake);
    return () => {
      closed = true;
      document.removeEventListener("visibilitychange", stayAwake);
      lock?.release();
      audio.current?.close();
      audio.current = null;
    };
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const tick = setInterval(() => {
      setTimers((old) =>
        Object.fromEntries(
          Object.entries(old).map(([key, timer]) => [
            key,
            { ...timer, left: Math.max(0, Math.ceil((timer.ends - Date.now()) / 1000)) },
          ])
        )
      );
    }, 250);
    return () => clearInterval(tick);
  }, [running]);

  const finished = Object.keys(timers).filter((key) => timers[key].left === 0);
  const finishedCount = finished.length;
  useEffect(() => {
    if (finishedCount > 0) beep(audio.current);
  }, [finishedCount]);

  function startTimer() {
    // Sound has to be prepared during a click, or browsers block it.
    audio.current ??= window.AudioContext ? new AudioContext() : null;
    const seconds = step.minutes * 60;
    setTimers({ ...timers, [current]: { ends: Date.now() + seconds * 1000, left: seconds } });
  }

  function stopTimer(key) {
    const next = { ...timers };
    delete next[key];
    setTimers(next);
  }

  return (
    <dialog ref={dialog} className={styles.dialog} onClose={onClose} aria-labelledby="cook-title">
      <div className={styles.top}>
        <p id="cook-title">{title}</p>
        <button type="button" className={`${ui.button} ${ui.quiet}`} onClick={() => dialog.current.close()}>
          Close
        </button>
      </div>
      <progress max={steps.length} value={current + 1} aria-label="Progress" />

      <div className={styles.step} aria-live="polite">
        <p className={styles.count}>
          Step {current + 1} of {steps.length}
        </p>
        <h2>{step.title}</h2>
        <p>{step.text}</p>
      </div>

      {step.minutes && !timers[current] && (
        <p>
          <button type="button" className={`${ui.button} ${ui.quiet}`} onClick={startTimer}>
            Start {step.minutes} min timer
          </button>
        </p>
      )}
      <ul className={styles.timers}>
        {Object.entries(timers).map(([key, timer]) => (
          <li key={key} className={timer.left === 0 ? styles.done : undefined}>
            <span>
              {steps[key].title}: <strong role="timer">{timer.left ? clock(timer.left) : "Time's up"}</strong>
            </span>
            <button type="button" className={ui.textButton} onClick={() => stopTimer(key)} aria-label={`${timer.left ? "Stop" : "Dismiss"} timer for ${steps[key].title}`}>
              {timer.left ? "Stop" : "Dismiss"}
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.announce} role="alert">
        {finished.map((key) => `${steps[key].title}: time's up. `)}
      </p>

      <div className={styles.controls}>
        <button type="button" className={`${ui.button} ${ui.quiet}`} disabled={current === 0} onClick={() => setCurrent(current - 1)}>
          Back
        </button>
        {current < steps.length - 1 ? (
          <button type="button" className={ui.button} onClick={() => setCurrent(current + 1)}>
            Next step
          </button>
        ) : (
          <button type="button" className={ui.button} onClick={() => dialog.current.close()}>
            Finish
          </button>
        )}
      </div>
    </dialog>
  );
}
