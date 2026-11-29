import Link from "next/link";

import { FOOTER, PAGES, SECTION_IDS } from "@/lib/content";
import type { ContactsContent } from "@/lib/api/site-content";
import { ORGANIZATION, organizationDisplayName, toTelHref } from "@/lib/organization";

import { BrandMark } from "./BrandMark";
import styles from "./SiteFooter.module.css";

const INFO_LINKS = [PAGES.privacy, PAGES.offer, PAGES.cookie, PAGES.reports, { href: "/donate/recurring-terms", title: "Условия регулярных пожертвований" }] as const;

/**
 * Футер макета v2: логотип и юрлицо, контакты, информация.
 *
 * Неизвестные значения (телефон, адрес, Telegram) — `null` в
 * lib/organization.ts с TODO(заказчик): строка с `null` не выводится,
 * плейсхолдеры макета в квадратных скобках на сайт не попадают.
 */
export function SiteFooter({
  contacts = ORGANIZATION,
  className,
}: { readonly contacts?: ContactsContent; readonly className?: string } = {}) {
  const { phone, mosqueAddress, telegramChannel } = contacts;

  return (
    <footer className={[styles.footer, className].filter(Boolean).join(" ")} id={SECTION_IDS.contacts}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div className={styles.brand}>
            <BrandMark size="lg" />
            <p className={styles.legal}>
              {organizationDisplayName()} · ИНН {ORGANIZATION.inn}
            </p>
          </div>

          <div>
            <p className={styles.eyebrow}>{FOOTER.contacts}</p>
            {phone === null ? null : (
              <a className={styles.phone} href={toTelHref(phone)}>
                {phone}
              </a>
            )}
            <ul className={styles.lines}>
              <li>{mosqueAddress === null ? "г. Уфа" : `г. Уфа, ${mosqueAddress}`}</li>
              {telegramChannel === null ? null : (
                <li>
                  {FOOTER.telegramPrefix}{" "}
                  <a href={`https://t.me/${telegramChannel}`} target="_blank" rel="noopener noreferrer">
                    @{telegramChannel}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className={styles.info}>
            <p className={styles.eyebrow}>{FOOTER.info}</p>
            <ul className={styles.links}>
              {INFO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.title}</Link>
                </li>
              ))}
              <li>
                <Link className={styles.adminLink} href="/admin/login">
                  Вход для администратора
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className={styles.copyright}>{FOOTER.copyright}</p>
      </div>
    </footer>
  );
}
