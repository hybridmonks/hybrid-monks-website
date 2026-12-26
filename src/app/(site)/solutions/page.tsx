import { Check } from "lucide-react";
import { Heading } from "@/components/ui/white-label";
import Link from "next/link";
import { Page, PageHero, pageMetadata } from "@/components/layout/page";
import { EnquirySection } from "@/components/sections/enquiry";
import { ButtonLink } from "@/components/ui/button";
import { getPage, infoOf } from "@/cms/content";

export const generateMetadata = async () => pageMetadata(infoOf("page-solutions", await getPage("page-solutions")));

/** How the three arrangements feel over time. The bars are illustrative, not measured hours. */
const rhythms: Record<string, number[]> = { project: [1, 3, 3, 3, 2, 0, 0, 0], ongoing: [2, 2, 2, 2, 2, 2, 2, 2], dedicated: [3, 3, 3, 3, 3, 3, 3, 3] };
const compare = ["scope", "price", "change", "start"] as const;

function Rhythm({ names }: { names: { anchor: string; name: string }[] }) {
  return (
    <div aria-hidden data-live="" className="mx-auto max-w-lg rounded-xl bg-white p-6 text-navy shadow-lift sm:p-8">
      {names.map((s, row) => (
        <div key={s.anchor} className="border-b border-line py-5 first:pt-0">
          <p className="text-lg font-bold">{s.name}</p>
          <svg viewBox="0 0 400 66" className="mt-3 w-full">
            {(rhythms[s.anchor] ?? rhythms.ongoing).map((h, i) => (
              <g key={i}>
                <rect x={i * 51} y="0" width="43" height="66" rx="5" fill="#F4F7FC" />
                {h > 0 && <rect x={i * 51} y={66 - h * 22} width="43" height={h * 22} rx="5" fill={["#075BFF", "#0636A8", "#0A1B43"][row % 3]} className="bar" style={{ "--i": i } as React.CSSProperties} />}
              </g>
            ))}
          </svg>
        </div>
      ))}
      <p className="flex justify-between pt-4 text-slate"><span>First week</span><span>Later</span></p>
    </div>
  );
}

export default async function SolutionsPage() {
  const c = await getPage("page-solutions");
  const info = infoOf("page-solutions", c);
  return (
    <Page info={info}>
      <PageHero
        info={info}
        title={<><Heading>{c.hero.title}</Heading> <span className="font-light"><Heading>{c.hero.titleLight}</Heading></span></>}
        intro={c.hero.intro}
        aside={<Rhythm names={c.ways} />}
      >
        <div className="rise mt-8 flex flex-col gap-3 [--i:2] sm:flex-row">
          <ButtonLink href="#enquiry">Discuss Your Project</ButtonLink>
          <ButtonLink href="#compare" variant="secondary">Compare the Options</ButtonLink>
        </div>
      </PageHero>

      <div>
        {c.ways.map((s, i) => (
          <section key={s.anchor} id={s.anchor} className={`py-16 lg:py-20 ${i % 2 ? "bg-surface" : ""}`}>
            <div className="shell grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
              <div data-reveal="">
                <h2 className="title">{s.heading}</h2>
                <p className="mt-4 text-xl font-semibold text-electric">{s.fit}</p>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate">{s.body}</p>
              </div>
              <div data-reveal="" className="border-t-2 border-electric pt-6 lg:mt-3">
                <h3 className="text-xl font-bold">Often used for</h3>
                <ul className="mt-4 space-y-3.5 text-lg">
                  {s.examples.map((x) => <li key={x} className="flex gap-3"><Check aria-hidden className="mt-1 size-5 shrink-0 text-electric" />{x}</li>)}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section id="compare" className="on-dark section bg-navy text-white">
        <div className="shell">
          <h2 data-reveal="" className="title">{c.compare.title}</h2>
          <table className="mt-12 w-full text-left max-md:block">
            <thead className="max-md:sr-only">
              <tr className="border-b border-white/40">
                <th scope="col" className="w-1/5 pb-5"><span className="sr-only">What to compare</span></th>
                {c.ways.map((s) => <th key={s.anchor} scope="col" className="pr-6 pb-5 text-2xl font-bold tracking-[-0.025em]">{s.name}</th>)}
              </tr>
            </thead>
            <tbody className="max-md:block">
              {compare.map((k) => (
                <tr key={k} className="border-b border-white/20 align-top max-md:block max-md:py-6">
                  <th scope="row" className="py-6 pr-6 text-lg font-bold text-sky max-md:block max-md:py-0">{c.compare[k]}</th>
                  {c.ways.map((s) => (
                    <td key={s.anchor} className="py-6 pr-6 text-lg leading-snug max-md:block max-md:py-0 max-md:pt-4">
                      <span aria-hidden className="block text-base text-mist md:hidden">{s.name}</span>
                      {s[k]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 data-reveal="" className="title max-w-3xl">{c.signs.title}</h2>
          <ul className="mt-12 border-t border-navy/15">
            {c.signs.items.map((s) => (
              <li key={s.says} className="grid gap-2 border-b border-navy/15 py-6 lg:grid-cols-[1.2fr_1.2fr_11rem] lg:items-center lg:gap-10">
                <h3 className="text-2xl leading-snug font-bold tracking-[-0.025em]">&ldquo;{s.says}&rdquo;</h3>
                <p className="leading-relaxed text-slate">{s.why}</p>
                <a href={`#${s.anchor}`} className="inline-flex min-h-11 items-center font-semibold text-electric underline underline-offset-4 hover:text-royal lg:justify-self-end">
                  {c.ways.find((x) => x.anchor === s.anchor)?.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-lg text-slate">
            Planning to work together long term?{" "}
            <Link href="/become-a-partner/" className="font-semibold text-electric underline underline-offset-4 hover:text-royal">See how a partnership starts</Link>.
          </p>
        </div>
      </section>

      <EnquirySection />
    </Page>
  );
}
