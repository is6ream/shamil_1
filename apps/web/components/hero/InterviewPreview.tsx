"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { ArrowRightIcon, CloseIcon, PlayIcon } from "@/components/icons/Icons";

import type { PublicVideo } from "@/lib/api/site-content";
import { SECTION_IDS } from "@/lib/content";

import styles from "./InterviewPreview.module.css";

export function InterviewPreview({ video }: { readonly video: PublicVideo | null }) {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const title = video === null ? "Интервью с имамом мечети" : video.title ?? "Видео о проекте";

  return (
    <>
      <button
        ref={trigger}
        id={SECTION_IDS.interview}
        type="button"
        className={styles.preview}
        aria-haspopup="dialog"
        aria-controls="interview-announcement"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <span className={styles.thumbnail} aria-hidden="true">
          <Image src={video?.poster?.urls.md ?? "/landing/interview.webp"} alt="" fill sizes="132px" />
          <span className={`action-gold ${styles.play}`}><PlayIcon /></span>
        </span>
        <span className={styles.copy}>
          {video === null && <span className={styles.soon}>Скоро</span>}
          <strong>Видео о проекте</strong>
          <span className={styles.subtitle}>{title}</span>
        </span>
        <ArrowRightIcon />
      </button>

      <dialog
        ref={dialog}
        id="interview-announcement"
        className={styles.dialog}
        data-video={video !== null}
        aria-labelledby="interview-title"
        aria-describedby={video === null ? "interview-description" : undefined}
        onClose={() => {
          setOpen(false);
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <form method="dialog">
          <button type="submit" className={`action-gold ${styles.close}`} aria-label="Закрыть">
            <CloseIcon />
          </button>
        </form>
        {video === null && <p className={styles.soon}>Скоро</p>}
        <h2 id="interview-title">{title}</h2>
        {video === null ? (
          <p id="interview-description">Имам расскажет о проекте мечети «Шамиль» и её роли в жизни махалли.</p>
        ) : open && (
          <iframe
            className={styles.player}
            src={`${video.embedUrl}${video.embedUrl.includes("?") ? "&" : "?"}autoplay=1`}
            title={title}
            sandbox="allow-scripts allow-same-origin allow-presentation"
            allow="autoplay; fullscreen; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </dialog>
    </>
  );
}
