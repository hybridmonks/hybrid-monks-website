import { ArrowRight } from "lucide-react";
import { Heading } from "@/components/ui/white-label";
import Link from "next/link";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Page, PageHero, pageMetadata } from "@/components/layout/page";
import { getPage, getSettings, infoOf } from "@/cms/content";

export const generateMetadata = async () => pageMetadata(infoOf("page-contact", await getPage("page-contact")));

export default async function ContactPage() {
  const c = await getPage("page-contact");
  const info = infoOf("page-contact", c);
  const { contact } = await getSettings();
  const shown = [
    { label: "Email", value: contact?.email, href: `mailto:${contact?.email}` },
    { label: "Phone", value: contact?.phone, href: `tel:${contact?.phone?.replace(/[^\d+]/g, "")}` },
    { label: "WhatsApp", value: contact?.whatsapp, href: `https://wa.me/${contact?.whatsapp?.replace(/\D/g, "")}` },
    { label: "Hours", value: contact?.hours, href: "" },
  ].filter((d) => d.value);
  return (
    <Page info={info} type="ContactPage">
      <PageHero
        info={info}
        top
        title={<><Heading>{c.hero.title}</Heading> <span className="font-light"><Heading>{c.hero.titleLight}</Heading></span></>}
        intro={c.hero.intro}
        aside={<EnquiryForm purpose="contact" />}
      >
        {shown.length > 0 && (
          <dl className="mt-10 max-w-md border-t border-white/25">
            {shown.map((d) => (
              <div key={d.label} className="grid grid-cols-[7rem_1fr] items-center border-b border-white/25 py-3.5">
                <dt className="text-mist">{d.label}</dt>
                <dd className="font-semibold">
                  {d.href ? <a href={d.href} className="inline-block py-1.5 break-words underline-offset-4 hover:underline">{d.value}</a> : d.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </PageHero>
      <section className="py-16 lg:py-20">
        <div className="shell">
          <h2 data-reveal="" className="title max-w-3xl">{c.routes.title}</h2>
          <ul className="mt-10 border-t border-navy/15">
            {c.routes.items.map((r) => (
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
