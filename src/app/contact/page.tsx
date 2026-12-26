import { ArrowRight } from "lucide-react";
import { WhiteLabel } from "@/components/ui/white-label";
import Link from "next/link";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Page, PageHero, pageMetadata } from "@/components/layout/page";
import { company, fieldLabels } from "@/data/company";

const info = {
  path: "/contact/",
  crumb: "Contact",
  title: "Contact Our White-Label Agency Team",
  description: "Get in touch with Hybrid Monks about a client project, a partnership or a general question about white-label delivery for agencies.",
};
export const metadata = pageMetadata(info);

const digits = (v: string) => v.replace(/\D/g, "");
const details = [
  { key: "email", label: "Email", href: `mailto:${company.email}` },
  { key: "phone", label: "Phone", href: `tel:${company.phone.replace(/[^\d+]/g, "")}` },
  { key: "whatsapp", label: "WhatsApp", href: `https://wa.me/${digits(company.whatsapp)}` },
  { key: "hours", label: "Hours", href: "" },
] as const;
/* Missing details are flagged in development and left out in production. */
const shown = details.filter((d) => company[d.key] || process.env.NODE_ENV !== "production");

const routes = [
  { title: "Get a quote", body: "You have a project and need a price for your client.", href: "/get-a-quote/" },
  { title: "Become a partner", body: "You want a delivery team to go back to.", href: "/become-a-partner/" },
  { title: "Read the FAQs", body: "You want a quick answer on pricing, timing or privacy.", href: "/faqs/" },
];

export default function ContactPage() {
  return (
    <Page info={info} type="ContactPage">
      <PageHero
        info={info}
        top
        title={<>Talk to us about <span className="font-light"><WhiteLabel /> support for your agency</span></>}
        intro="Ask a question, check whether something is possible or tell us what is getting in the way. You don't need a finished brief."
        aside={<EnquiryForm purpose="contact" />}
      >
        {shown.length > 0 && (
          <dl className="mt-10 max-w-md border-t border-white/25">
            {shown.map((d) => (
              <div key={d.key} className="grid grid-cols-[7rem_1fr] items-center border-b border-white/25 py-3.5">
                <dt className="text-mist">{d.label}</dt>
                <dd className="font-semibold">
                  {!company[d.key] ? <span className="font-normal text-sky">[Add {fieldLabels[d.key]}]</span>
                    : d.href ? <a href={d.href} className="inline-block py-1.5 break-words underline-offset-4 hover:underline">{company[d.key]}</a>
                    : company[d.key]}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </PageHero>
      <section className="py-16 lg:py-20">
        <div className="shell">
          <h2 data-reveal="" className="title max-w-3xl">Know what you need already?</h2>
          <ul className="mt-10 border-t border-navy/15">
            {routes.map((r) => (
              <li key={r.href} className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b border-navy/15 py-6 lg:grid-cols-[1fr_1.6fr_auto]">
                <h3 className="text-2xl font-bold tracking-[-0.025em]">
                  <Link href={r.href} className="transition-colors after:absolute after:inset-0 group-hover:text-electric">{r.title}</Link>
                </h3>
                <p className="leading-relaxed text-slate max-lg:col-span-full max-lg:row-start-2">{r.body}</p>
                <ArrowRight aria-hidden className="size-6 text-electric transition-transform group-hover:translate-x-1" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Page>
  );
}
