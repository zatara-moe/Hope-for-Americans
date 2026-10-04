import type { Project } from "@/data/tools";

const KIND_LABEL: Record<Project["kind"], string> = {
  software: "Software",
  directory: "Directory",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="flex flex-col gap-[6px] rounded-tile border border-dashed border-hairline bg-white p-4 shadow-card">
      <span className="w-max rounded-chip bg-stone px-2 py-[3px] font-mono text-xs font-medium uppercase tracking-[0.05em] text-ink-3">
        In progress · {KIND_LABEL[project.kind]}
      </span>
      <h3 className="text-lg font-bold leading-tight text-ink">{project.name}</h3>
      <p className="text-base leading-relaxed text-ink-2">{project.hook}</p>
    </li>
  );
}
