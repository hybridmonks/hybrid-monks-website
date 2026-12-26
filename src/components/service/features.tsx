import { ArrowRight, Check, Sparkles, UserRound, X, Zap } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

/* One section per service that appears on that service's page only. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;
const band = "py-16 lg:py-20";

function Intro({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div data-reveal="" className="max-w-3xl">
      <h2 className="title">{title}</h2>
      <p className="lead mt-5">{children}</p>
    </div>
  );
}

const stages = [
  { name: "Wireframe", decide: "What goes on the page, and in what order", later: "Colours, photos and final wording" },
  { name: "Page design", decide: "How the page looks, in the client's brand", later: "Animation and small interactions" },
  { name: "Prototype", decide: "How it feels to move from page to page", later: "Code, forms and integrations" },
];

function StageArt({ stage }: { stage: number }) {
  const styled = stage > 0;
  const main = styled ? "#075BFF" : "#fff";
  const line = styled ? "none" : "#64748B";
  const text = styled ? "#fff" : "#CBD5E1";
  return (
    <svg aria-hidden viewBox="0 0 320 220" className="block w-full bg-[#dbe7ff]">
      <rect x="40" y="26" width="240" height="194" fill="#fff" />
      <rect x="54" y="38" width="38" height="8" rx="2" fill={styled ? "#0A1B43" : "#CBD5E1"} />
      {[196, 222, 248].map((x) => <rect key={x} x={x} y="39" width="18" height="5" rx="2" fill="#CBD5E1" />)}
      <rect x="54" y="58" width="212" height="84" rx="4" fill={main} stroke={line} strokeWidth="1.5" />
      {!styled && <path d="M178 58 266 142M266 58 178 142M178 58V142" stroke="#CBD5E1" strokeWidth="1.5" />}
      {styled && <path d="M168 142 208 92 230 116 266 78V138a4 4 0 0 1-4 4Z" fill="#8DB4FF" />}
      <rect x="66" y="76" width="82" height="9" rx="2" fill={text} />
      <rect x="66" y="91" width="58" height="9" rx="2" fill={text} />
      <rect x="66" y="114" width="44" height="15" rx="3" fill={styled ? "#0A1B43" : "#94A3B8"} />
      {[0, 1, 2].map((i) => <rect key={i} x={54 + i * 73} y="154" width="66" height="52" rx="4" fill={styled ? "#C6D8FF" : "#fff"} stroke={line} strokeWidth="1.5" />)}
      {stage === 2 && (
        <>
          <path d="M112 122C150 118 160 150 156 164" stroke="#0A1B43" strokeWidth="2.5" fill="none" strokeDasharray="5 4" />
          <rect x="123" y="150" width="74" height="60" rx="6" fill="none" stroke="#0A1B43" strokeWidth="2.5" />
          <path d="m108 120 20 8-9 4-4 9Z" fill="#0A1B43" stroke="#fff" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}

export function DesignStages() {
  return (
    <section id="stages" className={band}>
      <div className="shell">
        <Intro title="One decision at a time">
          Client feedback goes in circles when everything is open at once. Each stage settles one question, and leaves the rest for later.
        </Intro>
        <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-5">
          {stages.map((s, i) => (
            <li key={s.name} data-reveal="" style={order(i)} className="overflow-hidden rounded-lg border border-line">
              <StageArt stage={i} />
              <div className="p-6 sm:p-7">
                <h3 className="text-2xl font-bold tracking-[-0.025em]">{s.name}</h3>
                <dl className="mt-4 space-y-4">
                  <div><dt className="font-bold text-electric">Your client decides</dt><dd className="mt-0.5 leading-relaxed">{s.decide}</dd></div>
                  <div><dt className="font-bold text-slate">Leave for later</dt><dd className="mt-0.5 leading-relaxed text-slate">{s.later}</dd></div>
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const phases = [
  { when: "First", title: "Find and fix what is blocking the site", items: ["Full site audit", "Crawling and indexing fixes", "Tracking checked", "Keyword map agreed"] },
  { when: "Every month", title: "Improve pages and publish useful ones", items: ["Existing pages improved", "New content written", "Internal links added", "Report and next steps"] },
  { when: "Every quarter", title: "Step back and choose what comes next", items: ["Results compared with the plan", "Weak pages merged or updated", "Competitors reviewed", "Priorities reset with you"] },
];

export function SeoRhythm() {
  return (
    <section id="rhythm" className={band}>
      <div className="shell">
        <Intro title="What happens after your client signs">
          A typical plan for an ongoing account. The amount of work in each part depends on the site and the budget you agree.
        </Intro>
        <ol className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-0">
          {phases.map((p, i) => (
            <li key={p.when} data-reveal="" style={order(i)} className="lg:pr-10">
              <div aria-hidden className="flex items-center max-lg:hidden">
                <span className="size-4 shrink-0 rounded-full bg-electric" />
                <span className={`grow-line h-0.5 flex-1 lg:-mr-10 ${i < phases.length - 1 ? "bg-electric" : "bg-linear-90 from-electric to-transparent"}`} />
              </div>
              <p className="font-bold text-electric lg:mt-6">{p.when}</p>
              <h3 className="mt-1 text-2xl leading-snug font-bold tracking-[-0.025em]">{p.title}</h3>
              <ul className="mt-5 space-y-3">
                {p.items.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-0.5 size-5 shrink-0 text-electric" />{x}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <div data-reveal="" className="on-dark mt-14 grid gap-4 rounded-lg bg-navy p-7 text-white sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h3 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">What to tell your client about rankings</h3>
          <p className="text-lg leading-relaxed text-mist">
            Nobody can promise a position on Google or a mention in an AI answer. Promise the work, the reporting and the
            reasons behind each decision. That is a commitment you can keep.
          </p>
        </div>
      </div>
    </section>
  );
}

const control = [
  { item: "Ad account", owner: "Your client or agency", role: "Manager access" },
  { item: "Ad spend", owner: "Billed by the platform", role: "Budgets kept to your limit" },
  { item: "Targets and offers", owner: "Agreed by you and your client", role: "Advice before launch" },
  { item: "Ads and landing pages", owner: "Approved by you", role: "Written, designed and tested" },
  { item: "Bids and search terms", owner: "Visible at any time", role: "Reviewed and adjusted" },
  { item: "Account history", owner: "Stays with the account", role: "Changes recorded" },
];

export function PpcControl() {
  return (
    <section id="control" className={band}>
      <div className="shell">
        <Intro title="You keep control of the account and the money">
          This is the arrangement we recommend. If a client needs something different, we agree it in the scope.
        </Intro>
        <div data-reveal="" className="relative mt-12 overflow-hidden rounded-lg border border-line">
          <table className="w-full text-left max-md:block">
            <thead className="bg-navy text-lg text-white max-md:sr-only">
              <tr>
                <th scope="col" className="px-7 py-5 font-bold">Part of the account</th>
                <th scope="col" className="px-7 py-5 font-bold">Your side</th>
                <th scope="col" className="bg-royal px-7 py-5 font-bold">Our side</th>
              </tr>
            </thead>
            <tbody className="max-md:block">
              {control.map((c) => (
                <tr key={c.item} className="border-t border-line first:border-0 max-md:block max-md:p-5">
                  <th scope="row" className="text-xl font-bold tracking-[-0.02em] max-md:block md:px-7 md:py-5">{c.item}</th>
                  <td className="leading-relaxed max-md:mt-2 max-md:block md:px-7 md:py-5"><span aria-hidden className="font-bold text-slate md:hidden">Your side: </span>{c.owner}</td>
                  <td className="leading-relaxed max-md:block md:bg-surface md:px-7 md:py-5"><span aria-hidden className="font-bold text-electric md:hidden">Our side: </span>{c.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const month = [
  { week: "Week 1", title: "Next month is planned", body: "You receive topics, formats and dates to check with your client." },
  { week: "Week 2", title: "Posts are made", body: "We design the graphics, write the captions and edit the videos." },
  { week: "Week 3", title: "You review them", body: "Comments come back as one list, and we make the agreed changes." },
  { week: "Week 4", title: "Everything is scheduled", body: "Approved posts are queued before the new month begins." },
];

export function SocialMonth() {
  return (
    <section id="month" className={band}>
      <div className="shell">
        <Intro title="Next month's posts, ready before this month ends">
          An example schedule for one client. We set the actual dates around your review days.
        </Intro>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {month.map((m, i) => (
            <li key={m.week} data-reveal="" style={order(i)} className="flex flex-col rounded-lg bg-surface p-6">
              <div aria-hidden className="grid grid-cols-7 gap-1">
                {Array.from({ length: 28 }, (_, d) => {
                  const row = Math.floor(d / 7);
                  const weekend = d % 7 > 4;
                  return <span key={d} className={`aspect-square rounded-[3px] ${weekend ? "bg-white" : row === i ? "bg-electric" : row < i ? "bg-sky" : "bg-[#d5dfef]"}`} />;
                })}
              </div>
              <p className="mt-6 font-bold text-electric">{m.week}</p>
              <h3 className="mt-1 text-xl leading-snug font-bold tracking-[-0.02em]">{m.title}</h3>
              <p className="mt-2 leading-relaxed text-slate">{m.body}</p>
            </li>
          ))}
        </ol>
        <p data-reveal="" className="mt-8 max-w-3xl text-lg leading-relaxed">
          <b>Something urgent?</b> News and last-minute offers do not fit a monthly plan. We agree how short-notice posts are requested, so there is room for them.
        </p>
      </div>
    </section>
  );
}

const flows = [
  { title: "Website enquiry", start: "A visitor asks for a quote", ai: "Reads the message, sorts it by service and drafts a reply", person: "Checks the draft and sends it" },
  { title: "Support question", start: "A customer opens the chat", ai: "Answers from approved help pages, or says it does not know", person: "Takes over when the bot stops" },
  { title: "Incoming documents", start: "An invoice arrives by email", ai: "Pulls out the supplier, date and amount", person: "Approves the entry before it is saved" },
];

export function AiFlows() {
  return (
    <section id="examples" className={band}>
      <div className="shell">
        <Intro title={<>AI does the sorting. <span className="sm:block">A person makes the decision.</span></>}>
          Three examples of how a workflow can be set up. They show the idea, not work for a named client.
        </Intro>
        <ul className="mt-12 space-y-4">
          {flows.map((f) => (
            <li key={f.title} data-reveal="" className="rounded-lg bg-surface p-6 sm:p-8">
              <h3 className="text-2xl font-bold tracking-[-0.025em]">{f.title}</h3>
              <ol className="mt-5 grid gap-2 lg:grid-cols-[1fr_auto_1.25fr_auto_1fr] lg:items-stretch lg:gap-3">
                {([[Zap, "Starts when", f.start], [Sparkles, "AI step", f.ai], [UserRound, "A person", f.person]] as const).map(([Icon, label, text], i) => (
                  <li key={label} className="contents">
                    {i > 0 && <ArrowRight aria-hidden className="size-5 text-electric max-lg:mx-auto max-lg:rotate-90 lg:self-center" />}
                    <div className={`flex gap-4 rounded-md p-5 ${i === 1 ? "bg-electric text-white" : "bg-white"}`}>
                      <Icon aria-hidden strokeWidth={1.75} className={`mt-0.5 size-6 shrink-0 ${i === 1 ? "" : "text-electric"}`} />
                      <div><p className="font-bold">{label}</p><p className={`mt-1 leading-relaxed ${i === 1 ? "" : "text-slate"}`}>{text}</p></div>
                    </div>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
        <div data-reveal="" className="mt-10 grid gap-8 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="text-xl font-bold tracking-[-0.02em]">Usually a good fit</h3>
            <ul className="mt-4 space-y-3">
              {["Happens often and follows clear rules", "Uses text, forms or documents", "Easy for a person to check"].map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-0.5 size-5 shrink-0 text-electric" />{x}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-[-0.02em]">Better left to people</h3>
            <ul className="mt-4 space-y-3">
              {["Medical, legal or financial decisions", "Complaints and sensitive conversations", "Rare tasks that change every time"].map((x) => <li key={x} className="flex gap-3"><X aria-hidden className="mt-0.5 size-5 shrink-0 text-slate" />{x}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
