import { DartField } from "@/components/motion/dart-field";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import Link from "next/link";
import { getSettings } from "@/cms/content";
import type { Purpose } from "@/lib/enquiry";

/** Wording comes from Site settings unless a page passes its own. */
export async function EnquirySection({ purpose, ...own }: {
  title?: string;
  intro?: string;
  hints?: string[];
  purpose?: Purpose;
}) {
  const { enquiries } = await getSettings();
  const title = own.title ?? enquiries?.title;
  const intro = own.intro ?? enquiries?.intro;
  const hints = own.hints ?? (enquiries?.hints ?? []).map((h) => h.text);
  return (
    <section id="enquiry" className="on-dark section relative isolate overflow-hidden bg-linear-120 from-royal to-electric text-white">
      <DartField className="-z-10" />
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <h2 className="title">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed">
            {intro}
          </p>
          <h3 className="mt-10 text-lg font-bold">Helpful to include</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
            {hints.map((h) => <li key={h}>{h}</li>)}
          </ul>
          {purpose !== "contact" && (
            <p className="mt-8 leading-relaxed">
              Not ready to send a brief?{" "}
              <Link href="/contact/" className="font-semibold underline underline-offset-4 hover:no-underline">Contact our team</Link>{" "}
              with a question, or read more{" "}
              <Link href="/about/" className="font-semibold underline underline-offset-4 hover:no-underline">about Hybrid Monks</Link>.
            </p>
          )}
        </div>
        <div data-reveal=""><EnquiryForm purpose={purpose} /></div>
      </div>
    </section>
  );
}
