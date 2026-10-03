"use client";

import { useEffect, useState } from "react";
import { VERSES, VERSE_TRANSLATION, verseForDate, type Verse } from "@/data/verses";
import { LutherSeal } from "./LutherSeal";

/**
 * "A word for today". A quiet pause between the websites and the rest of
 * the page. The verse is picked from the visitor's own date, so it changes
 * each morning without a rebuild. Until the page loads it shows the first
 * verse, so the box never jumps.
 */
export function DailyVerse() {
  const [verse, setVerse] = useState<Verse>(VERSES[0]);
  useEffect(() => setVerse(verseForDate(new Date())), []);

  return (
    <section
      aria-labelledby="verse-h"
      className="rounded-tile border border-gold/40 bg-tint-faith p-6 sm:p-8"
    >
      <div className="flex items-center gap-3">
        <LutherSeal size={28} />
        <h2 id="verse-h" className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-amber-deep">
          A word for today
        </h2>
      </div>
      <blockquote className="mt-4">
        <p className="max-w-[46ch] text-xl font-medium leading-relaxed text-ink sm:text-2xl">
          &ldquo;{verse.text}&rdquo;
        </p>
        <footer className="mt-3 text-base text-ink-3">
          <cite className="not-italic font-semibold text-ink-2">{verse.ref}</cite>
          <span> · {VERSE_TRANSLATION}</span>
        </footer>
      </blockquote>
      <p className="mt-4 text-base text-ink-2">
        Want to read more?{" "}
        <a
          href="https://freescripture.org"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-navy-deep underline underline-offset-2"
        >
          Open Free Scripture
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        . A new verse is here every morning.
      </p>
    </section>
  );
}
