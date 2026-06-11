import type { NextProject } from "@/data/tools";

export function VoteCard({ project }: { project: NextProject }) {
  const leading = project.status === "leading";

  return (
    <div
      className={`overflow-hidden rounded-[16px] bg-white p-[20px_22px] shadow-[0_1px_3px_rgba(31,28,23,0.04)] ${
        leading ? "border-[1.5px] border-brand" : "border border-[#e7e1d4]"
      }`}
    >
      <div className="mb-[6px] flex items-center justify-between gap-[10px]">
        <h3 className="text-[18px] font-extrabold leading-[1.1] tracking-tightest text-ink">
          {project.name}
        </h3>
        {leading && (
          <span className="shrink-0 rounded-full bg-brand-tint px-[11px] py-[3px] text-[11px] font-bold text-brand">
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
        className="mt-[12px] h-[7px] overflow-hidden rounded-[4px] bg-[#ece5d8]"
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
