import { ToolCard } from "@/components/ToolCard";
import { VoteCard } from "@/components/VoteCard";
import { TOOLS, NEXT_PROJECTS, TOWN, STATE } from "@/data/tools";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] font-bold uppercase tracking-[0.13em] text-ink-3">
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <div className="mx-auto min-h-screen max-w-[440px] bg-sand">
      {/* nav */}
      <nav className="sticky top-0 z-10 flex h-[62px] items-center justify-between border-b border-line bg-sand/90 px-5 backdrop-blur-md">
        <div className="flex items-center gap-[9px]">
          <span className="flex h-7 w-7 items-center justify-center rounded-[9px] bg-brand shadow-cta">
            <i className="ti ti-heart text-[15px] text-white" aria-hidden="true" />
          </span>
          <span className="text-[15px] font-extrabold tracking-tightest text-ink">
            Hope for Americans
          </span>
        </div>
        <a
          href="#support"
          className="flex h-10 items-center rounded-full bg-brand px-[18px] text-[14px] font-semibold text-white shadow-cta transition-[transform,box-shadow] duration-150 hover:-translate-y-[1px] hover:shadow-cta-hover"
        >
          Support
        </a>
      </nav>

      {/* hero */}
      <header className="px-[22px] pb-7 pt-10">
        <h1 className="mb-[14px] text-[36px] font-extrabold leading-[1.06] tracking-tightest text-ink">
          We do the digging so you don&apos;t have to.
        </h1>
        <p className="text-[15px] leading-[1.55] text-ink-2">
          Free resources from {TOWN}. Funded by the community, never by ads.
        </p>
      </header>

      {/* live shelf */}
      <section className="px-[22px]" aria-labelledby="open-now">
        <div className="pb-[14px]">
          <SectionLabel>
            <span id="open-now">Open now</span>
          </SectionLabel>
        </div>
        <div className="flex flex-col gap-[14px] pb-[30px]">
          {TOOLS.map((tool) => (
            <ToolCard key={tool.url} tool={tool} />
          ))}
        </div>
      </section>

      {/* vote */}
      <section className="px-[22px]" aria-labelledby="build-next">
        <div className="pb-[14px]">
          <SectionLabel>
            <span id="build-next">What we build next</span>
          </SectionLabel>
          <p className="mt-[5px] text-[13px] text-ink-3">
            The community picks the order.
          </p>
        </div>
        <div className="flex flex-col gap-[14px] pb-[30px]">
          {NEXT_PROJECTS.map((project) => (
            <VoteCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      {/* trust */}
      <section id="support" className="px-[22px]">
        <div className="rounded-tile bg-paper p-[22px] shadow-card">
          <p className="text-[14px] font-semibold leading-[1.5] text-ink">
            Every one is free, and free of ads and tracking.
          </p>
          <p className="mt-[6px] text-[14px] leading-[1.5] text-ink-2">
            We&apos;re funded by the community we build for.
          </p>
        </div>
      </section>

      {/* footer */}
      <footer className="mt-[30px] bg-ink px-[22px] py-[30px]">
        <p className="mb-[6px] text-[14px] font-semibold text-white">
          Built for people, by people.
        </p>
        <p className="mb-[16px] text-[13px] text-[#cfc8bd]">
          Made with <span className="text-moe-red">&#9829;</span> in {TOWN}
        </p>
        <div className="mb-[16px] h-px bg-[#3a3530]" />
        <span className="text-[12px] text-[#cfc8bd]">
          Hope for Americans · {TOWN}, {STATE}
        </span>
      </footer>
    </div>
  );
}
