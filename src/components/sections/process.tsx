import { Route } from "lucide-react";
import { steps } from "@/data/home";
import { SectionHeading } from "./section-heading";

export function Process() {
  return (
    <section id="process" className="section">
      <div className="shell">
        <SectionHeading icon={Route} title={<>Hand over the brief. <span className="sm:block">Hand back finished work.</span></>}>
          Four steps from your first message to your client&apos;s approval.
        </SectionHeading>
        <ol data-reveal="" className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {steps.map((s, i) => (
            <li key={s.title} style={{ "--i": i } as React.CSSProperties} className="lg:pr-8">
              <span aria-hidden className="text-6xl font-light tracking-[-0.05em] text-electric">{i + 1}</span>
              <div aria-hidden data-live="" className="relative mt-5 h-0.5 bg-line lg:-mr-8">
                <div className="grow-line h-full bg-electric" />
                <span className="absolute -top-[5px] left-0 size-3 rounded-full bg-electric"><span className="ring absolute inset-0 rounded-full bg-electric" /></span>
              </div>
              <h3 className="mt-7 text-xl font-bold tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-slate">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
