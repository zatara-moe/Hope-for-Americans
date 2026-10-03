"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { NEEDS, getTool } from "@/data/tools";
import { Icon } from "./Icon";
import { Wordmark } from "./Wordmark";

/**
 * "Start here". For the visitor who does not know what they are looking for.
 * They pick the sentence that sounds like them; the answer appears right
 * under the choices with one site, why it fits, and the first thing to do.
 *
 * Accessibility: the choices are a radio group (arrow keys work natively),
 * the answer is a polite live region, and nothing moves on its own.
 */
export function NeedFinder() {
  const [picked, setPicked] = useState<string | null>(null);
  const answerRef = useRef<HTMLDivElement>(null);
  const need = NEEDS.find((n) => n.id === picked);

  function choose(id: string) {
    setPicked(id);
    // On a phone the answer can sit below the fold. Bring it into view gently.
    requestAnimationFrame(() => {
      const el = answerRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight - 120) {
        el.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    });
  }

  return (
    <section
      id="start"
      aria-labelledby="start-h"
      className="scroll-mt-6 rounded-tile border border-hairline bg-white p-5 shadow-card sm:p-7"
    >
      <p className="mb-1 font-mono text-xs font-medium uppercase tracking-[0.08em] text-amber-deep">
        Start here
      </p>
      <h2 id="start-h" className="text-2xl font-bold leading-tight text-ink sm:text-[1.75rem]">
        Where do you want to start?
      </h2>
      <p className="mt-1 text-base text-ink-3">
        Pick the one that&apos;s true right now.
      </p>

      <fieldset className="mt-5">
        <legend className="sr-only">What brings you here today?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {NEEDS.map((n) => {
            const on = n.id === picked;
            return (
              <label
                key={n.id}
                className={`flex min-h-[52px] cursor-pointer sm:[&:last-child:nth-child(odd)]:col-span-2 items-center gap-3 rounded-chip border-[1.5px] px-4 py-2 text-base font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy ${
                  on
                    ? "border-navy bg-navy text-white"
                    : "border-hairline bg-canvas text-ink hover:border-navy/50 hover:bg-brand-tint"
                }`}
              >
                <input
                  type="radio"
                  name="need"
                  value={n.id}
                  checked={on}
                  onChange={() => choose(n.id)}
                  className="sr-only"
                />
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] ${
                    on ? "bg-white/15 text-white" : "bg-brand-tint text-navy"
                  }`}
                >
                  <Icon name={n.icon} className="h-[18px] w-[18px]" />
                </span>
                {n.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div ref={answerRef} aria-live="polite" className="scroll-mb-6">
        {need && (
          <div className="mt-5 rounded-tile bg-amber-soft p-3 sm:p-5">
            <p className="mb-3 px-1 text-base text-ink-2 sm:px-0">{need.note}</p>
            <ul className="grid gap-3">
              {need.tools.map((slug) => {
                const tool = getTool(slug);
                if (!tool) return null;
                return (
                  <li
                    key={slug}
                    className="grid gap-3 rounded-tile border border-hairline bg-white p-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
                  >
                    <div className="min-w-0">
                      <p className="text-xl font-bold leading-tight text-ink">
                        <Wordmark tool={tool} />
                      </p>
                      <p className="mt-1 text-base leading-relaxed text-ink-2">{tool.description}</p>
                      <p className="mt-3 rounded-lg bg-amber/20 px-3 py-2 text-sm leading-snug text-ink">
                        <span className="font-bold">First step:</span>{" "}
                        {tool.firstStep}
                      </p>
                    </div>
                    <div className="grid min-w-0 gap-1">
                      <a
                        href={`https://${tool.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-navy px-5 py-2 text-center md:whitespace-nowrap text-base font-semibold text-white shadow-cta hover:bg-navy-deep"
                      >
                        Open <Wordmark tool={tool} />
                        <Icon name="arrow" className="h-4 w-4" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                      <Link
                        href={`/tools/${tool.slug}`}
                        className="inline-flex min-h-[44px] items-center justify-center text-base font-semibold text-navy-deep underline underline-offset-2"
                      >
                        Learn more first
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
