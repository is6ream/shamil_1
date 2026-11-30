"use client";

import { useEffect, useRef } from "react";

import type { ConstructionTimeline as Timeline } from "@/lib/api/types";
import { CONSTRUCTION } from "@/lib/content";
import { formatDayMonth } from "@/lib/format";
import { kopecksToRubDisplay } from "@/lib/money";

import styles from "./ConstructionTimeline.module.css";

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

type Stage = Timeline["stages"][number];

function WorkList({ stages, status }: { readonly stages: readonly Stage[]; readonly status: "done" | "upcoming" }) {
  return (
    <ul className={styles.workList} data-work={status} role="list">
      {stages.map(stage => (
        <li key={stage.id}>
          <WorkIcon status={status} />
          <strong>{stage.title}</strong>
          {stage.amountKopecks !== null && <span className={styles.workAmount}>{kopecksToRubDisplay(stage.amountKopecks)}</span>}
        </li>
      ))}
    </ul>
  );
}

export function ConstructionTimeline({ timeline }: { readonly timeline: Timeline }) {
  const work = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = work.current;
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
  const completedStages = timeline.stages.filter(stage => stage.status === "done");
  const upcomingStages = timeline.stages.filter(stage => stage.status === "upcoming");

  return (
    <div ref={work} className={styles.workGrid}>
      <section aria-labelledby="construction-status-title">
        <div className={styles.workHeading}>
          <h2 id="construction-status-title">Статус работ</h2>
          <p>Обновлено <time dateTime={timeline.updatedAt}>{formatDayMonth(timeline.updatedAt)}</time></p>
        </div>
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
        {completedStages.length > 0 && (
          <>
            <h3 className={styles.completedHeading}>{CONSTRUCTION.status.done}</h3>
            <WorkList stages={completedStages} status="done" />
          </>
        )}
      </section>

      <section aria-labelledby="construction-upcoming-title">
        <div className={styles.workHeading}>
          <h2 id="construction-upcoming-title">Предстоящие работы</h2>
          <p>План следующих этапов</p>
        </div>
        {upcomingStages.length > 0
          ? <WorkList stages={upcomingStages} status="upcoming" />
          : <p className={styles.workEmpty}>Предстоящие этапы пока не опубликованы.</p>}
      </section>
    </div>
  );
}
