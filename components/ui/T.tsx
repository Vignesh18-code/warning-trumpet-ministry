import type { L } from "@/content/site";
import { splitAccent } from "@/lib/utils";

/**
 * Renders both languages; CSS shows the selected one (html[data-lang]).
 * Works in Server Components and without JavaScript.
 */
export function T({ v }: { v: L }) {
  return (
    <>
      <span data-l="en">{v.en}</span>
      <span data-l="ta" lang="ta">
        {v.ta}
      </span>
    </>
  );
}

/** Same as <T>, with *accent* words in red italic serif */
export function Accent({ v, className }: { v: L; className?: string }) {
  const render = (text: string) =>
    splitAccent(text).map((p, i) =>
      p.accent ? (
        <em key={i} className={className ?? "font-display italic font-normal text-brand"}>
          {p.text}
        </em>
      ) : (
        <span key={i}>{p.text}</span>
      )
    );
  return (
    <>
      <span data-l="en">{render(v.en)}</span>
      <span data-l="ta" lang="ta">
        {render(v.ta)}
      </span>
    </>
  );
}
