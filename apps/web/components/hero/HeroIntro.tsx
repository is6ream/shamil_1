import type { ReactNode } from "react";

import { StageCard } from "@/components/goal/StageCard";
import type { HeroContent, PublicVideo } from "@/lib/api/site-content";
import type { Campaign } from "@/lib/api/types";
import type { ActiveGoal } from "@/lib/goal-progress";
import { HERO } from "@/lib/content";

import { CollectedSummary } from "./CollectedSummary";
import { HeroDescription } from "./HeroDescription";
import { InterviewPreview } from "./InterviewPreview";
import styles from "./HeroIntro.module.css";

interface Props {
  readonly donation: ReactNode;
  readonly campaign: Campaign | null;
  readonly hero?: HeroContent;
  readonly goal?: ActiveGoal | null;
  readonly video: PublicVideo | null;
}

export function HeroIntro({ campaign, hero = HERO, goal = null, video, donation }: Props) {
  const title = hero.title.split("«Шамиль»");

  return (
    <div className={styles.hero}>
      <div className={`${styles.scene} on-dark`}>
        <p className={styles.badge}>
          <span className={styles.dot} aria-hidden="true" />
          {hero.badge}
        </p>

        <h1 className={styles.title}>
          {title.length === 2 ? <>{title[0]}<em>«Шамиль»</em>{title[1]}</> : hero.title}
        </h1>

        <p className={styles.lede}>{hero.lede}</p>
        <HeroDescription text={hero.lede} />
      </div>

      <div className={styles.theme + " on-dark"}>
        <InterviewPreview video={video} />
      </div>
      {donation}
      <div className={styles.theme + " on-dark"}>
        <CollectedSummary campaign={campaign} />
        {goal === null ? null : <StageCard goal={goal} className={styles.goal} landing />}
      </div>
    </div>
  );
}
