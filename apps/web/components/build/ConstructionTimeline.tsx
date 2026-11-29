"use client";

import { useEffect, useRef } from "react";

import type { ConstructionTimeline as Timeline } from "@/lib/api/types";
import { CONSTRUCTION } from "@/lib/content";
import { formatDayMonth } from "@/lib/format";
import { kopecksToRubDisplay } from "@/lib/money";

import styles from "./ConstructionTimeline.module.css";

const STATUS_ICONS = {
  done: <><circle cx="10" cy="10" r="7.2" /><path d="m6.6 10 2.2 2.15 4.65-4.7" /></>,
  current: <path d="M13.2 3.58A7.15 7.15 0 1 0 17.1 10.9M10 6.45v3.7l2.55 1.55M15.05 4.88h2.1v2.1m0-2.1-2.6 2.6" />,
  upcoming: <><rect x="3.4" y="4.8" width="13.2" height="12.15" rx="2" /><path d="M6.7 3.15v3.25m6.6-3.25v3.25M3.45 8.3h13.1m-8.8 4.15h4.5" /></>,
};

const WORK_ICONS = {
  done: <><circle cx="12" cy="12" r="8.5" /><path d="m8 12 2.5 2.5 5.5-5.5" /></>,
  current: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" /></>,
  upcoming: <circle cx="12" cy="12" r="8.5" />,
};

function WorkIcon({ status }: { readonly status: keyof typeof WORK_ICONS }) {
  return (
    <svg className={styles.workIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {WORK_ICONS[status]}
    </svg>
  );
}

export function ConstructionTimeline({ timeline }: { readonly timeline: Timeline }) {
  const desktop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = desktop.current;
    if (!target || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRect.height < 24) return;
      target.dataset.iconIntro = "";
      observer.disconnect();
    }, { threshold: [0, .05, .35] });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const currentStages = timeline.stages.filter(stage => stage.status === "current");
  const groups = [
    { status: "done", label: CONSTRUCTION.status.done },
    { status: "upcoming", label: "Предстоящие работы" },
  ] as const;

  return (
    <section aria-labelledby="construction-status-title">
      <div className={`${styles.sectionHeading} ${styles.statusHeading}`}>
        <h2 id="construction-status-title">Текущий статус работ</h2>
        <p>Обновлено <time dateTime={timeline.updatedAt}>{formatDayMonth(timeline.updatedAt)}</time></p>
      </div>
      <div ref={desktop} className={styles.desktopWork}>
        {currentStages.map(stage => (
          <article key={stage.id} className={styles.activeWork} aria-current="step">
            <WorkIcon status="current" />
            <div>
              <h3>{stage.title}</h3>
              {stage.amountKopecks !== null && <p className={styles.workAmount}>{kopecksToRubDisplay(stage.amountKopecks)}</p>}
              <p className={styles.activeStatus}>{CONSTRUCTION.status.current}</p>
            </div>
          </article>
        ))}
        {timeline.stages.some(stage => stage.status !== "current") && (
          <div className={styles.workTimeline}>
            {groups.map(({ status, label }) => {
              const stages = timeline.stages.filter(stage => stage.status === status);
              if (!stages.length) return null;
              return (
                <section key={status} className={styles.workGroup} data-work={status}>
                  <h3>{label}</h3>
                  <ul role="list">
                    {stages.map(stage => (
                      <li key={stage.id}>
                        <WorkIcon status={status} />
                        <strong>{stage.title}</strong>
                        {stage.amountKopecks !== null && <span className={styles.workAmount}>{kopecksToRubDisplay(stage.amountKopecks)}</span>}
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        )}
      </div>
      <ol className={styles.progress}>
        {timeline.stages.map((stage) => (
          <li key={stage.id} data-status={stage.status} aria-current={stage.status === "current" ? "step" : undefined}>
            <strong>{stage.title}</strong>
            <span className={styles.status}>
              <span className={styles.statusIcon} aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
                  {STATUS_ICONS[stage.status]}
                </svg>
              </span>
              {CONSTRUCTION.status[stage.status]}
            </span>
            {stage.amountKopecks === null ? null : (
              <span className={styles.amount}>{kopecksToRubDisplay(stage.amountKopecks)}</span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
