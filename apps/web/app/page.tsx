import { ConstructionGallery } from "@/components/build/ConstructionGallery";
import { ConstructionSketch } from "@/components/build/ConstructionSketch";
import { ConstructionTimeline } from "@/components/build/ConstructionTimeline";
import { DonationDock } from "@/components/donation/DonationDock";
import { HeroIntro } from "@/components/hero/HeroIntro";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ConstructionLocation } from "@/components/sections/ConstructionLocation";
import { HadithBand } from "@/components/sections/HadithBand";
import { ReportsSection } from "@/components/sections/ReportsSection";
import { RequisitesSection } from "@/components/sections/RequisitesSection";
import { SharePanel } from "@/components/share/SharePanel";
import {
  GALLERY_PLACEHOLDERS,
  getActiveGoal,
  getCampaign,
  getFeed,
  getGallery,
  getRegions,
} from "@/lib/api/showcase";
import { FALLBACK_CONTENT, getConstruction, getSiteContent, getVideos } from "@/lib/api/site-content";
import { FIXTURE_CONSTRUCTION } from "@/lib/api/showcase.fixtures";
import type { FeedPage } from "@/lib/api/types";
import { withFallback } from "@/lib/api/with-fallback";
import { CONSTRUCTION, SECTION_IDS } from "@/lib/content";

import styles from "./page.module.css";

// Лента обновляется при открытии страницы, интервалы кеширования остальных данных задаёт API-слой.
export const revalidate = 0;

const EMPTY_FEED: FeedPage = { items: [], nextCursor: null };

export default async function HomePage() {
  const [campaign, regions, construction, gallery, feed, content, videos, activeGoal] = await Promise.all([
    withFallback(getCampaign(), null, "цифры сбора"),
    withFallback(getRegions(), [], "справочник регионов"),
    withFallback(getConstruction(), FIXTURE_CONSTRUCTION, "ход стройки"),
    withFallback(getGallery(), GALLERY_PLACEHOLDERS, "галерея"),
    withFallback(getFeed(), EMPTY_FEED, "лента поступлений"),
    withFallback(getSiteContent(), FALLBACK_CONTENT, "тексты сайта"),
    withFallback(getVideos(), [], "видео"),
    withFallback(getActiveGoal(), null, "активный этап сбора"),
  ]);

  return (
    <>
      <SiteHeader landing />

      <main className={styles.page}>
        <div className={styles.heroBackdrop} aria-hidden="true" />
        <div className={styles.hero} id={SECTION_IDS.hero}>
          <div className={`${styles.wrap} ${styles.head}`}>
            <HeroIntro
              campaign={campaign}
              hero={content.hero}
              goal={activeGoal}
              video={videos[0] ?? null}
              donation={<DonationDock regions={regions} />}
            />
          </div>
        </div>

        <div className={styles.sections}>
          <div className={`${styles.ornamental} ${styles.hadith}`}>
            <div className={styles.wrap}><HadithBand /></div>
          </div>

          <div className={styles.status} id="status-rabot">
            <div className={styles.wrap}><ConstructionTimeline timeline={construction} /></div>
          </div>

          <section className={styles.construction} id={SECTION_IDS.construction} aria-labelledby="sketch-section-title">
            <div className={styles.wrap}>
              <h2 className={styles.sectionTitle} id="sketch-section-title">{CONSTRUCTION.title}</h2>
              <p className={styles.lede}>Выберите этап и посмотрите, как меняется облик будущей мечети.</p>
              <ConstructionSketch />
            </div>
          </section>

          <div className={styles.gallery} id="foto-so-stroyki">
            <div className={styles.wrap}><ConstructionGallery gallery={gallery} /></div>
          </div>
          <div className={styles.routeReports}>
            <div className={`${styles.wrap} ${styles.routeReportsGrid}`}>
              <ConstructionLocation />
              <div className={styles.reports} id={SECTION_IDS.reports}>
                <ReportsSection feed={feed} />
              </div>
            </div>
          </div>

          <div className={`${styles.ornamental} ${styles.share}`} id={SECTION_IDS.share}>
            <div className={styles.wrap}><SharePanel /></div>
          </div>

          <section className={styles.requisites} id={SECTION_IDS.requisites}>
            <div className={styles.wrap}><RequisitesSection bank={content.bank} /></div>
          </section>
        </div>
      </main>

      <SiteFooter contacts={content.contacts} className={styles.footerTheme} />
    </>
  );
}
