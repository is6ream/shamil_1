"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";

import { ArrowRightIcon, HeartIcon } from "@/components/icons/Icons";
import type { Region } from "@/lib/api/types";
import { SECTION_IDS } from "@/lib/content";
import { REVEAL_SECTION_EVENT } from "@/lib/scroll-to-section";

import { DonationAdapter } from "./DonationAdapter";
import styles from "./DonationDock.module.css";
import { useDonationReminder } from "./useDonationReminder";

const INSET = 12;
const HANDLE = "[data-donation-drag-handle]";
const INTERACTIVE = "a, button, input, select, textarea, label, summary, [contenteditable]";

type Position = { x: number; y: number };
type Drag = { id: number; handle: HTMLElement; offsetX: number; offsetY: number };

function fit(position: Position, panel: HTMLElement): Position {
  const { clientWidth, clientHeight } = document.documentElement;
  const left = window.matchMedia("(min-width: 901px)").matches ? 56 : INSET;
  return {
    x: Math.max(left, Math.min(position.x, clientWidth - panel.offsetWidth - INSET)),
    y: Math.max(INSET, Math.min(position.y, clientHeight - panel.offsetHeight - INSET)),
  };
}

export function DonationDock({ regions }: { readonly regions: readonly Region[] }) {
  const launcher = useRef<HTMLButtonElement>(null);
  const minimize = useRef<HTMLButtonElement>(null);
  const desktopMinimize = useRef<HTMLButtonElement>(null);
  const notice = useRef<HTMLDivElement>(null);
  const noticeAction = useRef<HTMLButtonElement>(null);
  const noticeIdle = useRef(false);
  const panel = useRef<HTMLElement>(null);
  const drag = useRef<Drag | null>(null);
  const focusFrame = useRef(0);
  const [open, setOpen] = useState(false);
  const [openedOnce, setOpenedOnce] = useState(false);
  const [position, setPosition] = useState<Position | null>(null);
  const [reminding, clearReminder, moveReminderFocus] = useDonationReminder(launcher, openedOnce);
  const showNotice = reminding === "notice" && !openedOnce;

  const expand = useCallback(() => {
    if (!panel.current?.hidden) return;
    setOpenedOnce(true);
    clearReminder();
    setOpen(true);
    cancelAnimationFrame(focusFrame.current);
    focusFrame.current = requestAnimationFrame(() => {
      const close = desktopMinimize.current?.getClientRects().length ? desktopMinimize.current : minimize.current;
      close?.focus({ preventScroll: true });
    });
  }, [clearReminder]);

  function dismissNotice() {
    clearReminder();
    cancelAnimationFrame(focusFrame.current);
    focusFrame.current = requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  }

  const dismissIfIdle = useCallback(() => {
    if (noticeIdle.current && notice.current?.matches(":not(:hover, :focus-within)")) clearReminder();
  }, [clearReminder]);

  useEffect(() => {
    if (!showNotice) return;
    if (moveReminderFocus.current) noticeAction.current?.focus({ preventScroll: true });
    noticeIdle.current = false;
    const timer = window.setTimeout(() => {
      noticeIdle.current = true;
      dismissIfIdle();
    }, 10000);
    return () => window.clearTimeout(timer);
  }, [dismissIfIdle, moveReminderFocus, showNotice]);

  function finishDrag(id: number) {
    const current = drag.current;
    if (current?.id !== id) return;
    drag.current = null;
    panel.current?.removeAttribute("data-dragging");
    if (current.handle.hasPointerCapture(id)) current.handle.releasePointerCapture(id);
  }

  function collapse() {
    if (drag.current) finishDrag(drag.current.id);
    setOpen(false);
    cancelAnimationFrame(focusFrame.current);
    focusFrame.current = requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  }

  useEffect(() => {
    const dock = panel.current;
    if (!dock) return;
    const hash = `#${SECTION_IDS.donate}`;
    function reveal(event: Event) {
      event.preventDefault();
      expand();
    }
    function followHash() {
      if (window.location.hash === hash) expand();
    }
    dock.addEventListener(REVEAL_SECTION_EVENT, reveal);
    window.addEventListener("hashchange", followHash);
    followHash();
    return () => {
      dock.removeEventListener(REVEAL_SECTION_EVENT, reveal);
      window.removeEventListener("hashchange", followHash);
      cancelAnimationFrame(focusFrame.current);
    };
  }, [expand]);

  useEffect(() => {
    const dock = panel.current;
    if (!dock || !open) return;
    function resize() {
      if (!dock || dock.hidden) return;
      setPosition(current => {
        if (!current) return current;
        const next = fit(current, dock);
        return next.x === current.x && next.y === current.y ? current : next;
      });
    }
    const observer = new ResizeObserver(resize);
    observer.observe(dock);
    window.addEventListener("resize", resize);
    resize();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [open]);

  function startDrag(event: PointerEvent<HTMLElement>) {
    const dock = event.currentTarget;
    const target = event.target;
    if (event.pointerType !== "mouse" || event.button !== 0 || !event.isPrimary ||
        !(target instanceof Element) || target.closest(INTERACTIVE)) return;
    const handle = target.closest<HTMLElement>(HANDLE);
    if (!handle) return;

    const bounds = dock.getBoundingClientRect();
    event.preventDefault();
    handle.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, handle, offsetX: event.clientX - bounds.left, offsetY: event.clientY - bounds.top };
    dock.setAttribute("data-dragging", "");
  }

  function moveDrag(event: PointerEvent<HTMLElement>) {
    const current = drag.current;
    if (current?.id !== event.pointerId) return;
    setPosition(fit({ x: event.clientX - current.offsetX, y: event.clientY - current.offsetY }, event.currentTarget));
  }

  function endDrag(event: PointerEvent<HTMLElement>) {
    finishDrag(event.pointerId);
  }

  const offset = position ? { "--dock-x": `${position.x}px`, "--dock-y": `${position.y}px` } as CSSProperties : undefined;
  const minimizeGlyph = (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
      <path d="M5 10h10" />
    </svg>
  );

  return (
    <>
      <button
        ref={launcher}
        className={styles.launcher}
        type="button"
        hidden={open}
        aria-expanded={open}
        aria-controls={SECTION_IDS.donate}
        data-reminding={reminding === "nudge" && !openedOnce ? "" : undefined}
        data-notice={showNotice ? "" : undefined}
        onClick={expand}
        onAnimationEnd={clearReminder}
      >
        <span className={styles.emblem}><HeartIcon /></span>
        <span className={styles.label}><strong>Пожертвовать</strong><small>На строительство мечети</small></span>
        <svg className={styles.chevron} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="m4 12 6-6 6 6" />
        </svg>
      </button>
      <div
        ref={notice}
        className={styles.notice}
        role="group"
        aria-label="Поддержите строительство мечети"
        hidden={!showNotice}
        onPointerLeave={dismissIfIdle}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) requestAnimationFrame(dismissIfIdle);
        }}
        onKeyDown={event => {
          if (event.key === "Escape") {
            event.preventDefault();
            dismissNotice();
          }
        }}
      >
        <div className={styles.noticeHeading}>
          <span className={styles.emblem}><HeartIcon /></span>
          <strong>Поддержите строительство</strong>
          <button type="button" className={styles.noticeClose} aria-label="Закрыть напоминание" onClick={dismissNotice}>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              <path d="m5 5 10 10M15 5 5 15" />
            </svg>
          </button>
        </div>
        <button ref={noticeAction} type="button" className={styles.noticeAction}
          aria-expanded={open} aria-controls={SECTION_IDS.donate} onClick={expand}>
          Пожертвовать <ArrowRightIcon />
        </button>
      </div>
      <span className={styles.noticeAnnouncement} role="status">
        {showNotice && "Поддержите строительство мечети. Форма пожертвования доступна внизу экрана."}
      </span>
      <aside
        ref={panel}
        id={SECTION_IDS.donate}
        className={styles.panel}
        aria-label="Форма пожертвования"
        hidden={!open}
        data-moved={position ? "" : undefined}
        style={offset}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={event => {
          if (event.key === "Escape" && !event.defaultPrevented) {
            event.preventDefault();
            collapse();
          }
        }}
      >
        <button ref={desktopMinimize} className={`${styles.minimize} ${styles.desktopMinimize}`} type="button"
          aria-label="Свернуть форму" aria-expanded={open} aria-controls={SECTION_IDS.donate} onClick={collapse}>
          {minimizeGlyph}
        </button>
        <div className={styles.scroll}>
          <DonationAdapter regions={regions} headerAction={
            <button ref={minimize} className={`${styles.minimize} ${styles.mobileMinimize}`} type="button"
              aria-label="Свернуть форму" aria-expanded={open} aria-controls={SECTION_IDS.donate} onClick={collapse}>
              {minimizeGlyph}
            </button>
          } />
        </div>
      </aside>
    </>
  );
}
