import Link from "next/link";
import { SITE_NAME } from "@/data/site";
import { TOWN, STATE } from "@/data/tools";

export function Footer() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto max-w-5xl px-[22px] py-8">
        <p className="mb-1 text-base font-semibold text-white">Built for people, by people.</p>
        <p className="mb-4 text-sm text-[#B9C6C9]">
          Made with <span className="text-moe-red" aria-label="love">&#9829;</span> in {TOWN}
        </p>
        <ul className="mb-4 flex flex-wrap gap-x-2">
          <li>
            <Link href="/how-we-work" className="inline-flex min-h-[44px] items-center px-1 text-sm text-[#DCE6E8] underline-offset-2 hover:underline">
              How we work
            </Link>
          </li>
          <li>
            <Link href="/support" className="inline-flex min-h-[44px] items-center px-1 text-sm text-[#DCE6E8] underline-offset-2 hover:underline">
              Support
            </Link>
          </li>
        </ul>
        <div className="mb-4 h-px bg-[#2A3E44]" />
        <p className="text-sm text-[#B9C6C9]">
          {SITE_NAME} · Free digital resources for Americans · {TOWN}, {STATE}
        </p>
        <p className="mt-2 text-sm text-[#9FB0B4]">Sherwood Digital is one of our projects.</p>
      </div>
    </footer>
  );
}
