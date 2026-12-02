"use client";

import { useCallback, useEffect, useState, type RefObject } from "react";

type AudioWindow = Window & { webkitAudioContext?: typeof AudioContext };

function playChime(sound: AudioContext) {
  const start = sound.currentTime + 0.015;
  for (const [frequency, offset, volume] of [[740, 0, 0.09], [988, 0.115, 0.065]]) {
    const at = start + offset;
    const note = sound.createOscillator();
    const level = sound.createGain();
    note.frequency.value = frequency;
    level.gain.setValueAtTime(0.001, at);
    level.gain.exponentialRampToValueAtTime(volume, at + 0.02);
    level.gain.exponentialRampToValueAtTime(0.001, at + 0.21);
    note.connect(level).connect(sound.destination);
    note.start(at);
    note.stop(at + 0.22);
    note.onended = () => { note.disconnect(); level.disconnect(); };
  }
}

export function useDonationReminder(launcher: RefObject<HTMLButtonElement | null>, openedOnce: boolean) {
  const [reminding, setReminding] = useState(false);

  useEffect(() => {
    if (openedOnce) return;
    const Audio = window.AudioContext ?? (window as AudioWindow).webkitAudioContext;
    const launcherReminderViewport = window.matchMedia("(768px <= width < 901px)");
    let sound: AudioContext | undefined;
    let elapsed = false;
    let closeTimer: number | undefined;

    function prepareSound(event: Event) {
      if (!launcherReminderViewport.matches || !event.isTrusted || (event.target instanceof Node && launcher.current?.contains(event.target)) || !Audio) return;
      try {
        sound ??= new Audio();
        if (sound.state === "suspended") void sound.resume().catch(() => {});
      } catch {
        // The visual reminder also works when the browser denies audio.
      }
    }

    function stopListening() {
      document.removeEventListener("pointerup", prepareSound);
      document.removeEventListener("keydown", prepareSound);
      document.removeEventListener("visibilitychange", remind);
      launcherReminderViewport.removeEventListener("change", remind);
    }

    function closeSound() {
      if (sound && sound.state !== "closed") void sound.close().catch(() => {});
    }

    function remind() {
      if (!launcherReminderViewport.matches || !elapsed || document.visibilityState !== "visible") return;
      stopListening();
      clearTimeout(mobileTimer);
      if (launcher.current?.hidden) return;
      setReminding(true);
      if (sound?.state === "running") {
        playChime(sound);
        closeTimer = window.setTimeout(closeSound, 400);
      } else {
        closeSound();
      }
    }

    document.addEventListener("pointerup", prepareSound);
    document.addEventListener("keydown", prepareSound);
    document.addEventListener("visibilitychange", remind);
    launcherReminderViewport.addEventListener("change", remind);
    const mobileTimer = window.setTimeout(() => {
      elapsed = true;
      remind();
    }, 12000);

    return () => {
      clearTimeout(mobileTimer);
      clearTimeout(closeTimer);
      stopListening();
      closeSound();
    };
  }, [launcher, openedOnce]);

  const clearReminder = useCallback(() => setReminding(false), []);
  return [reminding, clearReminder] as const;
}
