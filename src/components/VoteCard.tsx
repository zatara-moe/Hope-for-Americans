import type { NextProject } from "@/data/tools";

export function VoteCard({ project }: { project: NextProject }) {
  const leading = project.status === "leading";

  return (
    <div
      className={`relative overflow-hidden rounded-tile bg-paper pl-[26px] pr-[22px] pb-5 pt-5 ${
        leading ? "shadow-lead" : "shadow-card"
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[5px]"
        style={{ background: project.accent }}
      />

      <div className="mb-[6px] flex items-center justify-between gap-[10px]">
        <h3 className="text-[19px] font-extrabold leading-[1.1] tracking-tightest text-ink">
          {project.name}
        </h3>
        {leading && (
          <span className="shrink-0 rounded-full bg-brand-tint px-[11px] py-[3px] text-[11px] font-semibold text-brand">
            leading
          </span>
        )}
      </div>

      <p
        className="text-[14px] leading-[1.5]"
        style={{ color: project.pending ? "#b0aca4" : "#6b6459" }}
      >
        {project.pending ? "Coming soon" : project.hook}
      </p>

      <div
        className="mt-[11px] h-[7px] overflow-hidden rounded-[4px] bg-[#efe9df]"
        role="img"
        aria-label={`${project.share} percent of community votes`}
      >
        <div
          className="h-full rounded-[4px]"
          style={{ width: `${project.share}%`, background: project.accent }}
        />
      </div>
    </div>
  );
}
