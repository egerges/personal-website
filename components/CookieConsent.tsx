"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheckIcon,
  ChartBarIcon,
  MegaphoneIcon,
  Cog6ToothIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

const STORAGE_KEY = "cookie-consent";
const OPEN_PREFERENCES_EVENT = "open-cookie-preferences";

type ConsentChoices = {
  necessary: true;
  analytics: boolean;
  advertising: boolean;
};

type StoredConsent = {
  choices: ConsentChoices;
  updatedAt: string;
};

const CATEGORIES: {
  key: keyof ConsentChoices;
  label: string;
  description: string;
  icon: React.ElementType;
  locked?: boolean;
}[] = [
  {
    key: "necessary",
    label: "Strictly necessary",
    description:
      "Required for the site to function — things like remembering this very consent choice. Always on.",
    icon: ShieldCheckIcon,
    locked: true,
  },
  {
    key: "analytics",
    label: "Analytics",
    description:
      "Helps me understand which pages and posts people find useful (Google Analytics). No data is sold, ever.",
    icon: ChartBarIcon,
  },
  {
    key: "advertising",
    label: "Advertising",
    description:
      "Allows Google AdSense to show more relevant ads on blog posts and measure their performance.",
    icon: MegaphoneIcon,
  },
];

function readStoredConsent(): StoredConsent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.choices) return null;
    return parsed as StoredConsent;
  } catch {
    return null;
  }
}

function applyConsent(choices: ConsentChoices) {
  const stored: StoredConsent = { choices, updatedAt: new Date().toISOString() };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  } catch {
    // Storage unavailable (private mode) — consent still applies for this page view.
  }

  // Google Consent Mode v2 update — picked up by GTM / GA / AdSense.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push([
    "consent",
    "update",
    {
      analytics_storage: choices.analytics ? "granted" : "denied",
      ad_storage: choices.advertising ? "granted" : "denied",
      ad_user_data: choices.advertising ? "granted" : "denied",
      ad_personalization: choices.advertising ? "granted" : "denied",
    },
  ]);
}

/** Re-opens the consent preferences panel from anywhere (e.g. footer link). */
export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT));
}

export const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [choices, setChoices] = useState<ConsentChoices>({
    necessary: true,
    analytics: true,
    advertising: true,
  });

  useEffect(() => {
    const stored = readStoredConsent();
    if (!stored) {
      // Small delay so the banner eases in after the page settles.
      const timer = setTimeout(() => setIsVisible(true), 900);
      return () => clearTimeout(timer);
    }
    setChoices(stored.choices);
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      const stored = readStoredConsent();
      if (stored) setChoices(stored.choices);
      setShowPreferences(true);
      setIsVisible(true);
    };
    window.addEventListener(OPEN_PREFERENCES_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, handleOpen);
  }, []);

  const close = useCallback((finalChoices: ConsentChoices) => {
    applyConsent(finalChoices);
    setChoices(finalChoices);
    setShowPreferences(false);
    setIsVisible(false);
  }, []);

  const acceptAll = () =>
    close({ necessary: true, analytics: true, advertising: true });
  const rejectAll = () =>
    close({ necessary: true, analytics: false, advertising: false });
  const savePreferences = () => close(choices);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="cookie-consent"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 32 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-[100] p-4 sm:p-6 pointer-events-none"
          role="dialog"
          aria-modal="false"
          aria-label="Cookie consent"
        >
          <div className="pointer-events-auto mx-auto max-w-2xl rounded-2xl border border-white/10 bg-ink-900/95 backdrop-blur-xl shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9)] overflow-hidden">
            {/* Accent hairline */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-primary/60 to-transparent" />

            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-primary/10 border border-blue-primary/20">
                    <ShieldCheckIcon className="h-5 w-5 text-blue-primary" />
                  </span>
                  <h2 className="font-display text-lg font-semibold text-white">
                    Your privacy, your call
                  </h2>
                </div>
                {showPreferences && (
                  <button
                    onClick={() => setShowPreferences(false)}
                    className="rounded-lg p-1.5 text-zinc-500 hover:text-white hover:bg-white/5 transition-colors"
                    aria-label="Back to summary"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                )}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {!showPreferences ? (
                  <motion.div
                    key="summary"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                      I use a few cookies to understand how this site is used and
                      to keep the blog free with ads. You decide what&apos;s
                      enabled — and you can change your mind anytime from the
                      footer. Details in the{" "}
                      <Link
                        href="/privacy"
                        className="text-blue-primary underline underline-offset-4 hover:text-blue-light"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>

                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={acceptAll}
                        className="flex-1 rounded-xl bg-gradient-to-r from-blue-primary to-pink-primary px-5 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-glow-blue"
                      >
                        Accept all
                      </button>
                      <button
                        onClick={rejectAll}
                        className="flex-1 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:bg-white/[0.08]"
                      >
                        Essential only
                      </button>
                      <button
                        onClick={() => setShowPreferences(true)}
                        className="flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                      >
                        <Cog6ToothIcon className="h-4 w-4" />
                        Customize
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="preferences"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ul className="mt-5 space-y-3">
                      {CATEGORIES.map((category) => {
                        const Icon = category.icon;
                        const enabled = choices[category.key];
                        return (
                          <li
                            key={category.key}
                            className="flex items-start gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] border border-white/10">
                              <Icon className="h-4 w-4 text-zinc-300" />
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-white">
                                {category.label}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                                {category.description}
                              </p>
                            </div>
                            <button
                              role="switch"
                              aria-checked={enabled}
                              aria-label={`Toggle ${category.label}`}
                              disabled={category.locked}
                              onClick={() =>
                                !category.locked &&
                                setChoices((prev) => ({
                                  ...prev,
                                  [category.key]: !prev[category.key],
                                }))
                              }
                              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${
                                enabled
                                  ? "bg-gradient-to-r from-blue-primary to-pink-primary"
                                  : "bg-white/10"
                              } ${category.locked ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
                            >
                              <span
                                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-300 ${
                                  enabled ? "left-[22px]" : "left-0.5"
                                }`}
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={savePreferences}
                        className="flex-1 rounded-xl bg-gradient-to-r from-blue-primary to-pink-primary px-5 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.02] active:scale-[0.98]"
                      >
                        Save my choices
                      </button>
                      <button
                        onClick={acceptAll}
                        className="flex-1 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:bg-white/[0.08]"
                      >
                        Accept all
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
