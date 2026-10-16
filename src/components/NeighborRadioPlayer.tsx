"use client";

import { useState } from "react";
import { Icon } from "./Icon";

/**
 * The Neighbor Radio player, embedded from neighborradio.com/embed/.
 *
 * Click to load. The hub promises no trackers and no outside calls, and the
 * radio plays clips in each creator's own player (YouTube and others). So the
 * player does not load until a visitor asks for it, and the note under it says
 * so plainly. Until then the box is ours: no request leaves the page.
 *
 * Even after it loads, nothing plays until the visitor presses Play inside it.
 * Picking another program swaps the player to that program.
 *
 * Without JavaScript, the "Turn on the radio" button is still a real link to
 * the radio page on Neighbor Radio itself.
 */

/** Change this if Neighbor Radio ever moves. NEXT_PUBLIC_ lets a preview build point elsewhere. */
export const NEIGHBOR_RADIO_URL =
  process.env.NEXT_PUBLIC_NEIGHBOR_RADIO_URL ?? "https://neighborradio.com";

/** Programs offered here. Each id must match a file in Neighbor Radio's src/content/programs/. */
const PROGRAMS = [
  {
    id: "love-your-neighbor",
    title: "Love Your Neighbor",
    line: "One old command, heard in many faiths. Who is my neighbor?",
  },
  {
    id: "what-we-believe",
    title: "What We Believe",
    line: "Faith, in the words of the people who live it.",
  },
  {
    id: "arizona-neighbors",
    title: "Arizona Neighbors",
    line: "The Native nations next door, in their own words.",
  },
  {
    id: "home-for-the-holidays",
    title: "Home for the Holidays",
    line: "What the holidays feel like next door.",
  },
  {
    id: "those-who-served",
    title: "Those Who Served",
    line: "Veterans in their own words.",
  },
] as const;

type ProgramId = (typeof PROGRAMS)[number]["id"];

export function NeighborRadioPlayer({
  headingLevel = "h2",
  id = "radio",
  stacked = false,
}: {
  /** Heading level, in case the player sits inside another section. */
  headingLevel?: "h2" | "h3";
  id?: string;
  /** Text above the player instead of beside it, for narrow pages like /tools/neighbor-radio. */
  stacked?: boolean;
}) {
  const [program, setProgram] = useState<ProgramId>(PROGRAMS[0].id);
  const [on, setOn] = useState(false);
  const current = PROGRAMS.find((p) => p.id === program) ?? PROGRAMS[0];
  const src = `${NEIGHBOR_RADIO_URL}/embed/?program=${program}`;
  const H = headingLevel;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="scroll-mt-6 overflow-hidden rounded-tile border border-hairline bg-white shadow-card"
    >
      <div className={`grid gap-6 p-5 sm:p-7 ${stacked ? "" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,640px)] lg:items-start lg:gap-8"}`}>
        {/* ── What this is, and the program picker ── */}
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-semibold text-gold-ink">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/sites/neighbor-radio/icon.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 rounded-[7px]"
            />
            Neighbor Radio 102.9
          </p>
          <H id={`${id}-h`} className="mt-2 text-2xl font-bold leading-tight text-ink sm:text-[1.75rem]">
            Hear the neighbors
          </H>
          <p className="mt-2 max-w-[48ch] text-base leading-relaxed text-ink-2">
            Short stories from real people on your street: what they believe, what they celebrate, and where they come from. In their own voices.
          </p>

          <fieldset className="mt-5">
            <legend className="mb-2 text-sm font-semibold text-ink-3">Pick a program</legend>
            <div className="flex flex-wrap gap-2">
              {PROGRAMS.map((p) => {
                const picked = p.id === program;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={picked}
                    onClick={() => setProgram(p.id)}
                    className={`inline-flex min-h-[44px] items-center rounded-full border-[1.5px] px-4 text-sm font-semibold transition-colors ${
                      picked
                        ? "border-navy bg-navy text-white"
                        : "border-edge bg-white text-navy-deep hover:border-navy hover:bg-brand-tint"
                    }`}
                  >
                    {p.title}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <p className="mt-3 text-base text-ink-2" aria-live="polite">
            <span className="font-semibold text-ink">{current.title}.</span> {current.line}
          </p>

          <a
            href="https://neighborradio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block py-[10px] text-base font-semibold leading-snug text-navy-deep underline underline-offset-2"
          >
            Read the plain answers on Neighbor Radio
            <Icon name="arrow" className="ml-1 inline h-4 w-4 align-[-2px]" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        {/* ── The player itself ── */}
        <div className="min-w-0">
          {on ? (
            <iframe
              key={src}
              src={src}
              title={`Neighbor Radio player: ${current.title}`}
              loading="lazy"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              className="block h-[720px] w-full rounded-2xl border-0 sm:h-[820px]"
            />
          ) : (
            <div className="flex min-h-[320px] flex-col items-start justify-end rounded-2xl bg-[#171A3E] bg-[radial-gradient(circle_at_85%_10%,rgba(255,111,77,0.28),transparent_45%)] p-6 text-white shadow-card sm:min-h-[380px] sm:p-8">
              <p className="font-black italic leading-none tracking-tight text-white [text-shadow:3px_3px_0_#FF6F4D] text-[3.25rem] sm:text-[4rem]">
                102.9
              </p>
              <p className="mt-2 inline-block -rotate-1 rounded-[4px] bg-[#FFCA3A] px-3 py-1 text-sm font-bold italic text-[#171A3E]">
                Neighbor Radio
              </p>
              <p className="mt-6 max-w-[36ch] text-lg leading-snug text-white">{current.line}</p>
              <a
                href={`${NEIGHBOR_RADIO_URL}/radio/`}
                onClick={(e) => {
                  e.preventDefault();
                  setOn(true);
                }}
                className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FFCA3A] px-6 text-base font-bold text-[#171A3E] shadow-[0_3px_0_#0B0D2A] hover:bg-[#FFD866] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Turn on the radio
              </a>
            </div>
          )}
          <p className="mt-3 text-sm leading-relaxed text-ink-3">
            The player loads from neighborradio.com only when you tap. Nothing plays until you press play, and each voice plays in its own show&apos;s player, such as YouTube, under that site&apos;s rules.
          </p>
        </div>
      </div>
    </section>
  );
}
