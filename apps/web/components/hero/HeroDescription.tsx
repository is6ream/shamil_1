"use client";

import { useId, useState } from "react";

import styles from "./HeroIntro.module.css";

export function HeroDescription({ text }: { readonly text: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className={styles.description}>
      <button
        className={styles.descriptionTrigger}
        type="button"
        aria-label="О проекте мечети"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            event.preventDefault();
            setOpen(false);
          }
        }}
      >
        <span aria-hidden="true">i</span>
      </button>
      <p id={panelId} className={styles.descriptionPanel} hidden={!open}>{text}</p>
    </div>
  );
}
