"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";

import { HeartIcon } from "@/components/icons/Icons";
import type { Region } from "@/lib/api/types";
import { DONATION_DESKTOP_QUERY } from "@/lib/donation-request";
import { SECTION_IDS } from "@/lib/content";
import { useSectionVisible } from "@/lib/hooks/useSectionVisible";
import { REVEAL_SECTION_EVENT } from "@/lib/scroll-to-section";

import { DonationAdapter } from "./DonationAdapter";
import styles from "./DonationDock.module.css";
import { useDonationReminder } from "./useDonationReminder";

const INLINE_QUERY = "(width < 768px)";
const INSET = 12;
const HANDLE = "[data-donation-drag-handle]";
const INTERACTIVE = "a, button, input, select, textarea, label, summary, [contenteditable]";

type Position = { x: number; y: number };
type Drag = { id: number; handle: HTMLElement; offsetX: number; offsetY: number };

function fit(position: Position, panel: HTMLElement): Position {
  const { clientWidth, clientHeight } = document.documentElement;
  return {
    x: Math.max(INSET, Math.min(position.x, clientWidth - panel.offsetWidth - INSET)),
    y: Math.max(INSET, Math.min(position.y, clientHeight - panel.offsetHeight - INSET)),
  };
}

export function DonationDock({ regions }: { readonly regions: readonly Region[] }) {
  const launcher = useRef<HTMLButtonElement>(null);
  const minimize = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const drag = useRef<Drag | null>(null);
  const focusFrame = useRef(0);
  const [open, setOpen] = useState(false);
  const [openedOnce, setOpenedOnce] = useState(false);
  const [position, setPosition] = useState<Position | null>(null);
  const stageAmountsVisible = useSectionVisible(SECTION_IDS.stageAmounts, 0);
  const interviewVisible = useSectionVisible(SECTION_IDS.interview, 0);
  const [reminding, clearReminder] = useDonationReminder(launcher, openedOnce);

  const expand = useCallback((source?: HTMLElement) => {
    const dock = panel.current;
    if (!dock || dock.dataset.open === "true" || window.matchMedia(INLINE_QUERY).matches) return;
    returnFocus.current = source ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setOpenedOnce(true);
    clearReminder();
    setOpen(true);
    cancelAnimationFrame(focusFrame.current);
    focusFrame.current = requestAnimationFrame(() => {
      if (window.matchMedia(DONATION_DESKTOP_QUERY).matches) scroll.current?.scrollTo(0, 0);
      minimize.current?.focus({ preventScroll: true });
    });
  }, [clearReminder]);

  const finishDrag = useCallback((id: number) => {
    const current = drag.current;
    if (current?.id !== id) return;
    drag.current = null;
    panel.current?.removeAttribute("data-dragging");
    if (current.handle.hasPointerCapture(id)) current.handle.releasePointerCapture(id);
  }, []);

  const collapse = useCallback(() => {
    if (drag.current) finishDrag(drag.current.id);
    setOpen(false);
    cancelAnimationFrame(focusFrame.current);
    focusFrame.current = requestAnimationFrame(() => {
      const target = returnFocus.current;
      if (target?.isConnected) target.focus({ preventScroll: true });
      if (!target || document.activeElement !== target || target === document.body) {
        launcher.current?.focus({ preventScroll: true });
      }
    });
  }, [finishDrag]);

  useEffect(() => {
    if (!open) return;
    function onEscape(event: KeyboardEvent) {
      if (!window.matchMedia(DONATION_DESKTOP_QUERY).matches) return;
      if (event.key !== "Escape" || event.defaultPrevented || document.querySelector("dialog[open]")) return;
      const active = document.activeElement;
      if (active !== document.body && !panel.current?.contains(active)) return;
      event.preventDefault();
      collapse();
    }
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [collapse, open]);

  useEffect(() => {
    const dock = panel.current;
    if (!dock) return;
    const hash = `#${SECTION_IDS.donate}`;
    function reveal(event: Event) {
      if (window.matchMedia(INLINE_QUERY).matches) return;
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
      if (!dock || window.matchMedia(INLINE_QUERY).matches) return;
      setPosition(current => {
        if (!current) return current;
        const next = fit(current, dock);
        return next.x === current.x && next.y === current.y ? current : next;
      });
    }
    const viewport = window.visualViewport;
    function syncViewport() {
      if (!dock) return;
      const keyboardInset = window.matchMedia(DONATION_DESKTOP_QUERY).matches && viewport?.scale === 1
        ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
        : 0;
      dock.style.setProperty("--dock-keyboard", `${keyboardInset}px`);
      if (keyboardInset > 0) setPosition(null);
      else resize();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(dock);
    window.addEventListener("resize", resize);
    viewport?.addEventListener("resize", syncViewport);
    viewport?.addEventListener("scroll", syncViewport);
    syncViewport();
    return () => {
      viewport?.removeEventListener("resize", syncViewport);
      viewport?.removeEventListener("scroll", syncViewport);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [open]);

  function startDrag(event: PointerEvent<HTMLElement>) {
    const dock = event.currentTarget;
    const target = event.target;
    if (window.matchMedia(INLINE_QUERY).matches || event.pointerType !== "mouse" || event.button !== 0 || !event.isPrimary ||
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
        data-visited={openedOnce}
        data-hero-controls-visible={stageAmountsVisible || interviewVisible ? "" : undefined}
        data-reminding={reminding && !openedOnce ? "" : undefined}
        onAnimationEnd={clearReminder}
        onClick={(event) => expand(event.currentTarget)}
      >
        <span className={styles.emblem}><HeartIcon /></span>
        <span className={styles.label}><strong>Пожертвовать</strong><small>На строительство мечети</small></span>
        <svg className={styles.chevron} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="m4 12 6-6 6 6" />
        </svg>
      </button>
      <aside
        ref={panel}
        id={SECTION_IDS.donate}
        className={styles.panel}
        aria-label="Форма пожертвования"
        data-open={open}
        data-moved={position ? "" : undefined}
        style={offset}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={(event) => {
          if (!window.matchMedia(INLINE_QUERY).matches && !window.matchMedia(DONATION_DESKTOP_QUERY).matches && event.key === "Escape" && !event.defaultPrevented) {
            event.preventDefault();
            collapse();
          }
        }}
      >
        <div ref={scroll} className={styles.scroll}>
          <DonationAdapter regions={regions} headerAction={
            <button ref={minimize} className={styles.minimize} type="button"
              aria-label="Свернуть форму" aria-expanded={open} aria-controls={SECTION_IDS.donate} onClick={collapse}>
              {minimizeGlyph}
            </button>
          } />
        </div>
      </aside>
    </>
  );
}
