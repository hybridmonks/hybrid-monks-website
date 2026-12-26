import { BadgeCheck, Check, ClipboardList, Inbox, LockKeyhole, Rocket, Users, Wallet, type LucideIcon } from "lucide-react";
import { quality, reasons } from "@/data/home";
import { SectionHeading } from "./section-heading";

const icons: Record<(typeof reasons)[number]["icon"], LucideIcon> = {
  briefs: Inbox,
  costs: Wallet,
  partner: Users,
  brand: BadgeCheck,
  scope: ClipboardList,
  privacy: LockKeyhole,
};

export function Why() {
  return (
    <section id="why" className="on-dark bg-linear-to-b from-navy from-[calc(100%-16rem)] to-white to-[calc(100%-16rem)] pt-20 text-white lg:pt-28">
      <div className="shell">
        <SectionHeading dark icon={Rocket} title="Room to grow, without the growing pains">
          Extra hands when you need them, set up so your agency stays in charge.
        </SectionHeading>
        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => {
            const Icon = icons[r.icon];
            return (
              <div key={r.title} data-reveal="" style={{ "--i": i % 3 } as React.CSSProperties} className="group">
                <span className="grid size-16 place-items-center rounded-lg bg-abyss text-sky transition-[background-color,color,transform] duration-300 group-hover:-translate-y-1 group-hover:bg-electric group-hover:text-white">
                  <Icon aria-hidden strokeWidth={1.5} className="draw size-8" />
                </span>
                <h3 className="mt-6 text-xl font-bold tracking-[-0.02em]">{r.title}</h3>
                <p className="mt-2.5 leading-relaxed text-mist">{r.body}</p>
              </div>
            );
          })}
        </div>

        <div id="quality" data-reveal="" className="mt-20 overflow-hidden rounded-lg bg-abyss p-7 shadow-lift sm:p-12 lg:p-16">
          <h2 className="text-3xl font-bold tracking-[-0.03em] sm:text-[2.5rem]">Checked before it reaches you</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">
            Your name goes on the work, so it needs to be right. We review each delivery against the
            agreed scope, and tell you early if something could affect the timeline.
          </p>
          <div className="mt-10 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3">
            {quality.map((q) => (
              <div key={q.title}>
                <h3 className="text-xl font-bold">{q.title}</h3>
                <ul className="mt-4 space-y-3.5">
                  {q.checks.map((c) => (
                    <li key={c} className="flex gap-3">
                      <Check aria-hidden className="draw mt-0.5 size-5 shrink-0 text-sky" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
