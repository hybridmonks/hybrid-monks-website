import { ArrowRight, Check, Handshake } from "lucide-react";
import { DartField } from "@/components/motion/dart-field";
import { split } from "@/data/home";
import { SectionHeading } from "./section-heading";

function Column({ title, items, className }: { title: string; items: string[]; className: string }) {
  return (
    <div className={`p-8 sm:p-12 ${className}`}>
      <h3 className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">{title}</h3>
      <ul className="mt-7 space-y-4 text-lg">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Check aria-hidden className="mt-1 size-5 shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Split() {
  return (
    <section className="on-dark section relative isolate overflow-hidden bg-electric text-white">
      <DartField strength={1.3} className="-z-10" />
      <div className="shell">
        <div className="[&_p]:text-white">
          <SectionHeading dark icon={Handshake} title={<>You keep the client. <span className="sm:block">We take on the workload.</span></>}>
            White-label work only helps if everyone knows who does what. This is how we divide it.
          </SectionHeading>
        </div>
        <div data-reveal="" data-live="" className="relative mt-14 grid overflow-hidden rounded-lg shadow-lift md:grid-cols-2">
          <Column title="Stays with your agency" items={split.you} className="bg-white text-navy" />
          <Column title="Handled by Hybrid Monks" items={split.us} className="bg-abyss md:pl-16" />
          <div aria-hidden className="absolute top-1/2 left-1/2 size-16 -translate-1/2 max-md:hidden">
            <span className="ring absolute inset-0 rounded-full bg-electric" />
            <span className="absolute inset-0 grid place-items-center rounded-full bg-electric">
              <ArrowRight className="size-7" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
