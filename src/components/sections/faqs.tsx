"use client";

import { ArrowRight, MessageCircleQuestion, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { faqs as homeFaqs } from "@/data/home";
import { SectionHeading } from "./section-heading";

type FaqGroup = { category: string; questions: { q: string; a: string }[] };

export function Faqs({
  groups: faqs = homeFaqs,
  title = "White-label partnership questions",
  intro = "Straight answers on how the work, the pricing and the confidentiality are handled.",
}: {
  groups?: FaqGroup[];
  title?: string;
  intro?: string;
}) {
  const [current, setCurrent] = useState(faqs[0].category);
  return (
    <section id="faqs" className="section bg-surface">
      <div className="shell">
        <SectionHeading icon={MessageCircleQuestion} title={title}>
          {intro}
        </SectionHeading>
        <div data-reveal="" className="mt-14 grid gap-8 lg:grid-cols-[19rem_1fr] lg:gap-12">
          <div className="min-w-0 lg:sticky lg:top-32 lg:self-start">
            <div role="group" aria-label="Question topics" className="flex flex-wrap gap-2 lg:flex-col">
              {faqs.map(({ category }) => {
                const active = category === current;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCurrent(category)}
                    className={`group flex min-h-12 items-center justify-between gap-3 rounded-md px-4 text-left font-semibold transition-colors lg:min-h-14 lg:px-5 lg:text-lg ${active ? "bg-electric text-white" : "bg-white hover:text-electric"}`}
                  >
                    {category}
                    <ArrowRight aria-hidden className={`size-5 transition-[transform,opacity] max-lg:hidden ${active ? "" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`} />
                  </button>
                );
              })}
            </div>
            <div className="mt-6 rounded-lg bg-abyss p-6 text-white max-lg:hidden">
              <p className="text-lg font-bold">Have a different question?</p>
              <p className="mt-2 leading-relaxed text-mist">Send it with your brief and we will answer it directly.</p>
              <a href="#enquiry" className="on-dark group mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-sky hover:text-white">
                Ask us
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
          <div>
            {faqs.map(({ category, questions }) => (
              <div key={category} hidden={category !== current}>
                <h3 className="sr-only">{category}</h3>
                <div className="space-y-3">
                  {questions.map((f, i) => (
                    <details
                      key={f.q}
                      open={i === 0}
                      name={`faq-${category}`}
                      style={{ "--i": i } as React.CSSProperties}
                      className="menu-item group rounded-lg border border-line bg-white transition-[border-color,box-shadow] open:border-electric open:shadow-lift hover:border-electric"
                    >
                      <summary className="flex list-none items-center justify-between gap-5 rounded-lg p-5 text-lg font-bold sm:px-7 sm:py-6">
                        <h4>{f.q}</h4>
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-electric/10 text-electric transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-electric group-open:text-white">
                          <Plus aria-hidden className="size-5" />
                        </span>
                      </summary>
                      <p className="max-w-2xl px-5 pb-6 leading-relaxed text-slate sm:px-7">{f.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
            <Link href="/faqs/" className="group mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-electric hover:text-royal">
              See all questions
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
