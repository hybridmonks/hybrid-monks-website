import { Plus } from "lucide-react";
import Link from "next/link";

export type Question = { q: string; a: string; link?: { label: string; href: string } };

/** Expandable questions. The first one starts open unless `closed` is set. */
export function QuestionList({ questions, closed = false }: { questions: Question[]; closed?: boolean }) {
  return (
    <div className="space-y-3">
      {questions.map((f, i) => (
        <details key={f.q} open={!closed && i === 0} className="group rounded-lg border border-line bg-white transition-[border-color,box-shadow] open:border-electric open:shadow-lift hover:border-electric">
          <summary className="flex list-none items-center justify-between gap-5 rounded-lg p-5 text-lg font-bold sm:px-7 sm:py-6">
            <h3>{f.q}</h3>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-electric/10 text-electric transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-electric group-open:text-white">
              <Plus aria-hidden className="size-5" />
            </span>
          </summary>
          <div className="max-w-2xl px-5 pb-6 sm:px-7">
            <p className="leading-relaxed text-slate">{f.a}</p>
            {f.link && (
              <Link href={f.link.href} className="mt-2 inline-flex min-h-11 items-center font-semibold text-electric underline underline-offset-4 hover:text-royal">{f.link.label}</Link>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
