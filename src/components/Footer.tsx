import Link from "next/link";
import { SITE_NAME } from "@/data/site";
import { TOWN, STATE } from "@/data/tools";

export function Footer() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto max-w-5xl px-[22px] py-8">
        <p className="mb-1 text-base font-semibold text-white">Built for people, by people.</p>
        <p className="mb-4 text-sm text-[#B9C6C9]">
          Made with <span className="text-moe-red" aria-label="love">&#9829;</span> in {TOWN}, {STATE} · Built for Americans everywhere
        </p>
        <div className="mb-4 grid gap-y-1">
          <div className="flex flex-wrap items-center gap-x-4">
            <Link href="/how-we-work" className="inline-flex min-h-[44px] items-center text-sm text-[#DCE6E8] underline-offset-2 hover:underline">
              How we work
            </Link>
            <Link href="/support" className="inline-flex min-h-[44px] items-center text-sm text-[#DCE6E8] underline-offset-2 hover:underline">
              Support
            </Link>
          </div>
          <p className="text-sm text-[#DCE6E8]">
            Like what you see?{" "}
            <Link href="/support" className="font-semibold text-white underline-offset-2 hover:underline">
              Support keeps it free
            </Link>
          </p>
        </div>
        <div className="mb-4 h-px bg-[#2A3E44]" />
        <p className="text-sm text-[#B9C6C9]">
          {SITE_NAME} · Free digital resources for Americans
        </p>
        <p className="mt-2 text-sm text-[#9FB0B4]">Sherwood Digital is one of our projects.</p>
      </div>
    </footer>
  );
}
