import type { PostSection } from "./posts";

const text = (value: string) => ({ type: "text", version: 1, text: value, format: 0, detail: 0, mode: "normal", style: "" });
const block = (type: string, children: unknown[], extra = {}) => ({ type, version: 1, format: "" as const, indent: 0, direction: "ltr" as const, children, ...extra });

/** Turns the original article sections into the editor's format. */
export const toRichText = (sections: PostSection[]) => ({
  root: block("root", sections.flatMap((s) => [
    block("heading", [text(s.heading)], { tag: "h2" }),
    ...(s.paragraphs ?? []).map((p) => block("paragraph", [text(p)], { textFormat: 0, textStyle: "" })),
    ...(s.list ? [block("list", s.list.map((x, i) => block("listitem", [text(x)], { value: i + 1 })), { listType: "bullet", tag: "ul", start: 1 })] : []),
  ])) as never,
});
