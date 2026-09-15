import type { Project } from "@/data/tools";

const KIND_LABEL: Record<Project["kind"], string> = {
  software: "Software",
  directory: "Directory",
};

const STAGE_LABEL: Record<Project["stage"], string> = {
  building: "In progress",
  queued: "Queued",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-tile border border-hairline bg-paper p-[18px]">
      <div className="mb-[10px] flex items-center gap-[7px]">
        <span className="rounded-chip bg-brand-tint px-[8px] py-[3px] font-mono text-[10px] font-medium uppercase tracking-[0.05em] text-brand">
          {KIND_LABEL[project.kind]}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-ink-3">
          {STAGE_LABEL[project.stage]}
        </span>
      </div>

      <h3 className="mb-[6px] text-[15px] font-semibold leading-snug text-ink">{project.name}</h3>
      <p className="text-[13.5px] leading-[1.5] text-ink-2">{project.hook}</p>

      {project.url && (
        <a
          href={`https://${project.url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-[12px] font-mono text-[11px] text-brand hover:underline"
        >
          {project.url}
        </a>
      )}
    </article>
  );
}
