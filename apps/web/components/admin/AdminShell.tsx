"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";

import { CloseIcon, UserIcon } from "@/components/icons/Icons";
import type { AdminUser } from "@/lib/admin/endpoints";
import { ADMIN_ACCOUNT, findSection, menuGroups, mobileTabs } from "@/lib/admin/navigation";
import type { AdminSection, MenuGroup } from "@/lib/admin/navigation";
import { ROLE_LABELS } from "@/lib/admin/roles";
import { useAdminSession } from "@/lib/admin/session";

import { AdminBrand, PublicSiteLink } from "./AdminBrand";
import styles from "./AdminShell.module.css";
import { ChevronDownIcon, KeyIcon, LogoutIcon, MoreIcon, SECTION_ICONS } from "./ui/AdminIcons";

interface Props {
  readonly user: AdminUser;
  readonly children: ReactNode;
}

function SectionLink({ section, current, onNavigate, isTab = false }: {
  readonly section: AdminSection;
  readonly current?: AdminSection;
  readonly onNavigate?: () => void;
  readonly isTab?: boolean;
}) {
  const Icon = SECTION_ICONS[section.icon];

  return (
    <Link
      href={section.href}
      className={isTab ? styles.tab : styles.navLink}
      aria-current={current?.href === section.href ? "page" : undefined}
      onClick={onNavigate}
    >
      <Icon />
      <span>{isTab ? section.shortLabel : section.label}</span>
    </Link>
  );
}

function GroupLinks({ groups, current, onNavigate }: {
  readonly groups: readonly MenuGroup[];
  readonly current?: AdminSection;
  readonly onNavigate?: () => void;
}) {
  return groups.map(({ title, sections }) => (
    <div key={sections[0].href} className={styles.group}>
      {title ? <p>{title}</p> : null}
      <ul>
        {sections.map((section) => (
          <li key={section.href}><SectionLink section={section} current={current} onNavigate={onNavigate} /></li>
        ))}
      </ul>
    </div>
  ));
}

function AccountLink({ isCurrent, onNavigate }: {
  readonly isCurrent: boolean;
  readonly onNavigate: () => void;
}) {
  return (
    <Link href={ADMIN_ACCOUNT} className={styles.navLink} onClick={onNavigate}
      aria-current={isCurrent ? "page" : undefined}>
      <KeyIcon /> Сменить пароль
    </Link>
  );
}

export function AdminShell({ user, children }: Props) {
  const pathname = usePathname();
  const { can, logout } = useAdminSession();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const profile = useRef<HTMLDivElement>(null);
  const profileId = useId();
  const current = findSection(pathname);
  const groups = menuGroups(can);
  const tabs = mobileTabs(can);
  const showMoreAsCurrent = current && !tabs.some((tab) => tab.href === current.href);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1041px)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) drawer.current?.close();
    }

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  async function handleLogout() {
    setIsLoggingOut(true);
    await logout();
  }

  function closeDrawer() {
    drawer.current?.close();
    setIsDrawerOpen(false);
  }

  function openDrawer() {
    drawer.current?.showModal();
    setIsDrawerOpen(true);
  }

  const logoutButton = (
    <button className={styles.logout} type="button" disabled={isLoggingOut} onClick={handleLogout}>
      <LogoutIcon /> Выйти
    </button>
  );

  return (
    <div className={styles.shell}>
      <a href="#admin-main" className={styles.skip}>Перейти к содержимому</a>
      <header className={styles.header}>
        <AdminBrand />
        <div className={styles.current}><span>{current?.label ?? "Админка"}</span></div>
        <div className={styles.topActions}>
          <PublicSiteLink />
          <div className={styles.profile}>
            <button type="button" popoverTarget={profileId} className={styles.profileButton}
              aria-label={`Профиль: ${user.displayName ?? user.email}, ${ROLE_LABELS[user.role]}`}>
              <span className={styles.avatar}><UserIcon /></span>
              <span className={styles.who}>
                <strong>{user.displayName ?? user.email}</strong>
                <small>{ROLE_LABELS[user.role]}</small>
              </span>
              <ChevronDownIcon width={16} height={16} />
            </button>
            <div className={styles.profileMenu} ref={profile} id={profileId} popover="auto">
              <AccountLink isCurrent={pathname === ADMIN_ACCOUNT} onNavigate={() => profile.current?.hidePopover()} />
              {logoutButton}
            </div>
          </div>
        </div>
      </header>

      <aside className={styles.sidebar}>
        <nav className={styles.nav} aria-label="Разделы админки">
          <GroupLinks groups={groups} current={current} />
        </nav>
        <div className={styles.sidebarFooter}>{logoutButton}</div>
      </aside>

      <main id="admin-main" tabIndex={-1} className={styles.main}>{children}</main>

      <nav className={styles.tabs} aria-label="Основные разделы"
        style={{ gridTemplateColumns: `repeat(${tabs.length + 1}, minmax(0, 1fr))` }}>
        {tabs.map((section) => <SectionLink key={section.href} section={section} current={current} isTab />)}
        <button ref={more} type="button" className={styles.tab} aria-expanded={isDrawerOpen}
          aria-controls="admin-drawer" aria-current={showMoreAsCurrent ? "page" : undefined} onClick={openDrawer}>
          <MoreIcon /> <span>Ещё</span>
        </button>
      </nav>

      <dialog ref={drawer} id="admin-drawer" className={styles.drawer} aria-labelledby="admin-drawer-title"
        onClose={() => {
          setIsDrawerOpen(false);
          more.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDrawer();
        }}>
        <div className={styles.drawerInner}>
          <header className={styles.drawerHead}>
            <h2 id="admin-drawer-title">Разделы админки</h2>
            <button type="button" aria-label="Закрыть меню" onClick={closeDrawer}><CloseIcon /></button>
          </header>
          <nav className={styles.nav} aria-label="Все разделы">
            <GroupLinks groups={groups} current={current} onNavigate={closeDrawer} />
            <AccountLink isCurrent={pathname === ADMIN_ACCOUNT} onNavigate={closeDrawer} />
          </nav>
          <div className={styles.drawerFooter}>
            <PublicSiteLink />
            {logoutButton}
          </div>
        </div>
      </dialog>
    </div>
  );
}
