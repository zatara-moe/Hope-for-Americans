import type { Tool } from "@/data/tools";

/** The tool name, with the small superscript x for MOEx. */
export function Wordmark({ tool }: { tool: Pick<Tool, "name" | "wordmarkX"> }) {
  return (
    <>
      {tool.name}
      {tool.wordmarkX && (
        <sup className="ml-[1px] align-super text-[0.6em] font-bold text-flag">x</sup>
      )}
    </>
  );
}
