import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { pageMeta } from "@/data/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy and how this site treats you",
  description:
    "Hope for Americans keeps nothing about you. No account, no ads, no trackers, no analytics. What the hub stores in your browser and why.",
  path: "/privacy",
});

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-[10px] mt-[36px] text-[1.294rem] font-bold tracking-[-0.02em] text-ink">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-[14px] max-w-[62ch] text-base leading-[1.75] text-ink-2 sm:text-lg">{children}</p>
  );
}

/**
 * The hub promises on every page that nothing about a visitor is sold or
 * shared. This page says, in plain words, what that promise means in practice.
 * No legal voice. If a sentence here would not make sense read aloud to a
 * neighbor, rewrite it.
 */
export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-sand">
      <SiteNav />

      <main id="main" tabIndex={-1} className="focus:outline-none mx-auto max-w-3xl px-[22px] pb-24 pt-10 sm:pt-14">
        <p className="mb-[10px] text-sm font-semibold text-label">Privacy</p>
        <h1 className="mb-[20px] max-w-[20ch] text-[1.882rem] font-bold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[2.353rem]">
          We keep nothing about you.
        </h1>

        <P>
          That is the short version, and it is the whole version. This hub has no accounts, no ads, no trackers, and no analytics. We do not know who you are, and we do not want to.
        </P>

        <H2>What this site stores in your browser</H2>
        <P>
          Two small settings, and only if you change them: the text size you picked, and whether easy reading is on. They are saved in your own browser so the page looks the same next time you open it. They never leave your device, and you can clear them any time by clearing your browser data.
        </P>

        <H2>What this site does not do</H2>
        <ul className="mb-[14px] grid max-w-[62ch] gap-2 text-base leading-[1.75] text-ink-2 sm:text-lg">
          <li>It does not ask you to sign up or sign in.</li>
          <li>It does not show ads or run ad networks.</li>
          <li>It does not use analytics or tracking pixels.</li>
          <li>It does not set cookies.</li>
          <li>It does not sell, share, or keep anything about you, because there is nothing to sell, share, or keep.</li>
        </ul>

        <H2>The websites this hub points to</H2>
        <P>
          Every website here is built by the same small team and keeps the same promise: free, no ads, no account. Each one has its own privacy page that says what, if anything, it stores on your device. Shepherd Flagstaff, Mama Shepherd, and MOEx link out to outside organizations for help. Once you follow one of those links, you are on their site under their rules.
        </P>

        <H2>The Neighbor Radio player</H2>
        <P>
          The home page has a player from Neighbor Radio, another of our websites. It stays switched off until you tap &ldquo;Turn on the radio.&rdquo; Until then, nothing loads from anywhere else. Once you tap, the player loads from neighborradio.com, and each neighbor&apos;s voice plays in its own show&apos;s player, such as YouTube. Those players follow their own rules, so if you would rather not load them, leave the radio off.
        </P>

        <H2>Fonts and hosting</H2>
        <P>
          The fonts are bundled with the site, so your browser never calls an outside font service. The site is hosted on Vercel, which, like any web host, sees the basic connection details your browser sends to every website. We do not add anything to that.
        </P>

        <H2>If something here is wrong</H2>
        <P>
          We are a small volunteer team with no support desk, so there is no form to fill out. If you find a promise on this page that the site does not keep, the fastest fix is to tell someone who knows us. We would rather hear it than not.
        </P>

        <p className="mt-10 text-[0.765rem] text-ink-3">
          <Link href="/" className="font-semibold text-ink-2 hover:text-ink">
            Back to all websites
          </Link>
        </p>
      </main>

      <Footer />
    </div>
  );
}
