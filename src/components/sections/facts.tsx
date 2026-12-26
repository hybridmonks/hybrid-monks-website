import { CountUp } from "@/components/motion/count-up";
import { facts } from "@/data/home";

export function Facts() {
  return (
    <section className="section relative overflow-hidden">
      <svg aria-hidden viewBox="0 0 100 100" className="float absolute -top-3 max-sm:hidden right-0 w-24 fill-electric lg:w-44">
        <path d="M100 0V100L76 52 18 22Z" />
      </svg>
      <div className="shell text-center">
        <div data-reveal="" className="mx-auto max-w-4xl">
          <h2 className="title">
            Your delivery team. Your brand. <span className="text-electric sm:block">Our expertise.</span>
          </h2>
          <p className="lead mx-auto mt-5 max-w-2xl text-balance">
            Scale your agency&apos;s delivery capacity without building every capability in-house.
          </p>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.label} data-reveal="" style={{ "--i": i } as React.CSSProperties} className="flex flex-col-reverse justify-end">
              <dt className="mt-3 font-semibold">{f.label}</dt>
              <dd className="text-7xl font-light tracking-[-0.05em] text-electric tabular-nums sm:text-8xl"><CountUp value={f.value} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
