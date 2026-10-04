import type { Tool } from "@/data/tools";

/** The tool name, with the small superscript x for MOEx. */
export function Wordmark({
  tool,
  onDark = false,
}: {
  tool: Pick<Tool, "name" | "wordmarkX">;
  /** On navy buttons the red x drops to 1.6:1 contrast, so it takes the text color. */
  onDark?: boolean;
}) {
  return (
    <>
      {tool.name}
      {tool.wordmarkX && (
        <sup className={`ml-[1px] align-super text-[0.6em] font-bold ${onDark ? "" : "text-flag"}`}>x</sup>
      )}
    </>
  );
}
