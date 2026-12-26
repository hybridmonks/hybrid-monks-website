import { DartField } from "@/components/motion/dart-field";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import Link from "next/link";
import type { Purpose } from "@/lib/enquiry";

const projectIntro =
  "Share a live brief, a client request you are unsure about, or the service you would like to start offering.";
const projectHints = ["What the client is trying to achieve", "The platform or tools involved", "Any deadline you are working to"];

export function EnquirySection({
  title = "Tell us what your agency needs delivered",
  intro = projectIntro,
  hints = projectHints,
  purpose,
}: {
  title?: string;
  intro?: string;
  hints?: string[];
  purpose?: Purpose;
}) {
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
