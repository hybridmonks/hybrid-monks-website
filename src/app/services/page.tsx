import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { DartField } from "@/components/motion/dart-field";
import { MotionController } from "@/components/motion/motion-controller";
import { Header } from "@/components/navigation/header";
import { Engagement } from "@/components/sections/engagement";
import { EnquirySection } from "@/components/sections/enquiry";
import { ServiceScene } from "@/components/sections/service-scenes";
import { Split } from "@/components/sections/split";
import { TrackRecord } from "@/components/sections/track-record";
import { ButtonLink } from "@/components/ui/button";
import { services } from "@/data/home";
import { overview, requests } from "@/data/services/overview";
import { servicePaths } from "@/lib/service-paths";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: overview.title,
  description: overview.description,
  alternates: { canonical: overview.path },
  openGraph: { type: "website", siteName: site.name, title: overview.title, description: overview.description, url: overview.path, images: ["/og/hybrid-monks.png"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: overview.title,
      description: overview.description,
      url: `${site.url}${overview.path}`,
      publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${site.url}${servicePaths[s.option]}` })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}${overview.path}` },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="on-dark relative isolate overflow-hidden bg-abyss text-white">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(48rem_36rem_at_82%_55%,#075bff_0%,#0636a8_42%,transparent_75%)] opacity-70" />
          <DartField strength={0.9} className="-z-10 [mask-image:linear-gradient(90deg,transparent_30%,#000)]" />
          <div className="shell pt-6 pb-16 lg:pb-24">
            <nav aria-label="Breadcrumb">
              <ol className="flex gap-2 text-sm text-mist">
                <li><Link href="/" className="inline-block py-2 hover:text-white">Home</Link></li>
                <li aria-hidden className="py-2">/</li>
                <li aria-current="page" className="py-2">Services</li>
              </ol>
            </nav>
            <h1 className="rise mt-6 max-w-4xl text-[2.625rem] leading-[1.04] font-extrabold tracking-[-0.045em] sm:text-6xl">
              White-label digital marketing and web services <span className="font-light">for agencies</span>
            </h1>
            <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-white/85 [--i:1]">
              Six services, one partner to brief. Use us for the one skill you are missing, or for a full project
              that needs several at once.
            </p>
            <div className="rise mt-8 flex flex-col gap-3 [--i:2] sm:flex-row">
              <ButtonLink href="#enquiry">Discuss Your Project</ButtonLink>
              <ButtonLink href="#requests" variant="secondary">Find a Starting Point</ButtonLink>
            </div>
          </div>
        </section>

        <TrackRecord />

        <section id="all" className="py-16 lg:py-20">
          <div className="shell">
            <h2 data-reveal="" className="title max-w-3xl">Choose a white-label service to see what is included</h2>
            <ul className="mt-12 grid gap-x-5 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <li key={s.option} data-reveal="" style={{ "--i": i % 3 } as React.CSSProperties}>
                  <div className="group relative">
                    <div className="overflow-hidden rounded-lg"><ServiceScene service={s.option} cropped /></div>
                    <h3 className="mt-5 text-2xl font-bold tracking-[-0.025em]">
                      <Link href={s.href} className="transition-colors after:absolute after:inset-0 after:rounded-lg group-hover:text-electric">{s.title}</Link>
                    </h3>
                    <p className="mt-2 leading-relaxed text-slate">{s.summary}</p>
                    <p className="mt-3 text-sm font-semibold">{s.items.join(", ")}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="requests" className="bg-surface py-16 lg:py-20">
          <div className="shell">
            <div data-reveal="" className="max-w-3xl">
              <h2 className="title">Start with what your client said</h2>
              <p className="lead mt-5">Clients describe a problem, not a service. Here is where we would usually begin.</p>
            </div>
            <ul className="mt-10 border-t border-navy/15">
              {requests.map((r) => (
                <li key={r.service} className="group relative grid gap-2 border-b border-navy/15 py-6 lg:grid-cols-[1.1fr_1.3fr_13rem] lg:items-center lg:gap-10">
                  <h3 className="text-2xl leading-snug font-bold tracking-[-0.025em]">&ldquo;{r.says}&rdquo;</h3>
                  <p className="leading-relaxed text-slate">{r.start}</p>
                  <Link href={servicePaths[r.service]} className="inline-flex min-h-11 items-center gap-2 font-semibold text-electric after:absolute after:inset-0 group-hover:text-royal lg:justify-self-end">
                    {r.service}
                    <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Split />
        <Engagement />
        <EnquirySection />
      </main>
      <Footer />
      <MotionController />
    </>
  );
}
