import { Check } from "lucide-react";

const name = "Your Agency";

/** The white-label idea in one picture: every sample deliverable carries the agency's name. */
export function HeroStage() {
  const mark = (size: string) => (
    <span className={`grid shrink-0 place-items-center rounded-md bg-electric font-bold text-white ${size}`}>
      {name[0]}
    </span>
  );
  const card = "float absolute rounded-xl bg-white p-4 text-left text-navy shadow-[0_30px_70px_-20px_rgb(0_0_0/0.65)] sm:p-5";

  return (
    <div className="shell mt-14">
      <div aria-hidden data-live="" className="rise relative mx-auto max-w-6xl [--i:4]">
        <div className="stage mx-auto w-full sm:w-[78%] lg:w-[70%]">
          <div className="overflow-hidden rounded-t-xl bg-white text-left text-navy shadow-[0_0_90px_rgb(7_91_255/0.55)]">
            <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
              {mark("size-7 text-sm")}
              <span className="min-w-0 truncate text-sm">Website by <b>{name}</b></span>
              <span className="shrink-0 border-l border-line pl-2.5 text-xs text-slate max-sm:hidden">Sample client site</span>
            </div>
            <div className="relative h-72 overflow-hidden bg-linear-120 from-[#dfe9ff] to-white sm:h-96">
              <div className="relative z-10 p-6 sm:p-10">
                <p className="max-w-[16rem] text-3xl leading-[1.05] font-extrabold tracking-[-0.04em] sm:max-w-xs sm:text-5xl">
                  Homes built for the coast
                </p>
                <div className="mt-5 h-2 w-44 rounded bg-navy/15" />
                <div className="mt-2 h-2 w-32 rounded bg-navy/15" />
                <div className="mt-6 grid h-10 w-32 place-items-center rounded bg-electric text-sm font-bold text-white">View homes</div>
              </div>
              <svg viewBox="0 0 400 300" preserveAspectRatio="xMaxYMax slice" className="absolute right-0 bottom-0 h-full w-full sm:w-[62%]">
                <circle cx="290" cy="92" r="42" fill="#fff" />
                <path d="M60 300 170 158 238 222 320 120 400 206V300Z" fill="#9DBEFF" />
                <path d="M190 300V196L276 150 362 196V300Z" fill="#0636A8" />
                <path d="M176 202 276 144 376 202" fill="none" stroke="#0A1B43" strokeWidth="9" />
                <path d="M214 218h46v44h-46zM290 218h46v82h-46z" fill="#DCE8FF" />
                <path d="M0 300C90 252 180 296 400 262V300Z" fill="#075BFF" />
              </svg>
            </div>
          </div>
        </div>

        <div className={`${card} bottom-5 left-0 w-60 max-lg:hidden`}>
          <div className="flex min-w-0 items-center gap-2.5">
            {mark("size-9")}
            <div className="min-w-0">
              <p className="truncate font-bold">{name}</p>
              <p className="text-xs text-slate">Monthly SEO report</p>
            </div>
          </div>
          <svg viewBox="0 0 200 70" className="mt-4 w-full">
            {[22, 34, 28, 44, 40, 58, 68].map((h, i) => (
              <rect key={i} x={i * 29} y={70 - h} width="20" height={h} rx="3" fill={i === 6 ? "#075BFF" : "#C6D8FF"} className="bar" style={{ "--i": i } as React.CSSProperties} />
            ))}
          </svg>
        </div>

        <div className={`${card} right-0 bottom-6 w-[62%] [--i:1.8] sm:w-64 lg:bottom-52`}>
          <div className="flex min-w-0 items-center gap-2.5">
            {mark("size-9")}
            <div className="min-w-0">
              <p className="truncate font-bold">{name}</p>
              <p className="text-xs text-slate">Ready for your approval</p>
            </div>
          </div>
          <ul className="mt-3 space-y-1.5 text-sm">
            {["Landing page", "Ad creative", "Social calendar"].map((x) => (
              <li key={x} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-electric text-white"><Check className="size-3" strokeWidth={3} /></span>
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
