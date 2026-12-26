import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { DartField } from "@/components/motion/dart-field";
import { MotionController } from "@/components/motion/motion-controller";
import { Header } from "@/components/navigation/header";
import { site } from "@/lib/site";
import { Footer } from "./footer";

export type PageInfo = { path: string; title: string; description: string; crumb: string; parent?: { name: string; path: string } };

export const pageMetadata = ({ path, title, description }: PageInfo): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", siteName: site.name, title, description, url: path, images: [{ url: "/og/hybrid-monks.png", width: 1200, height: 630, alt: site.name }] },
});

const trail = (p: PageInfo) => [{ name: "Home", path: "/" }, ...(p.parent ? [p.parent] : []), { name: p.crumb, path: p.path }];

/** Header, footer and structured data shared by the company pages. */
export function Page({ info, type = "WebPage", children }: { info: PageInfo; type?: "WebPage" | "ContactPage" | "CollectionPage"; children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": type, name: info.title, description: info.description, url: `${site.url}${info.path}`, publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, url: `${site.url}/` } },
      {
        "@type": "BreadcrumbList",
        itemListElement: trail(info).map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.path}` })),
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
      <MotionController />
    </>
  );
}

/** Dark page opener. `aside` sits beside the text on large screens. */
export function PageHero({ info, title, intro, children, aside, top = false }: { info: PageInfo; title: ReactNode; intro: ReactNode; children?: ReactNode; aside?: ReactNode; top?: boolean }) {
  const crumbs = trail(info);
  return (
    <section className="on-dark relative isolate overflow-hidden bg-abyss text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(48rem_36rem_at_82%_55%,#075bff_0%,#0636a8_42%,transparent_75%)] opacity-70" />
      <DartField strength={0.9} className="-z-10 [mask-image:linear-gradient(90deg,transparent_35%,#000)]" />
      <div className="shell pt-6 pb-14 lg:pb-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-x-2 text-sm text-mist">
            {crumbs.map((c, i) => i < crumbs.length - 1 ? (
              <li key={c.path} className="flex gap-2">
                <Link href={c.path} className="inline-block py-2 hover:text-white">{c.name}</Link>
                <span aria-hidden className="py-2">/</span>
              </li>
            ) : <li key={c.path} aria-current="page" className="py-2">{c.name}</li>)}
          </ol>
        </nav>
        <div className={`mt-6 grid gap-12 lg:gap-16 ${aside ? "lg:grid-cols-[1fr_1.1fr]" : ""} ${top ? "items-start" : "items-center"}`}>
          <div>
            <h1 className="rise max-w-4xl text-[2.625rem] leading-[1.04] font-extrabold tracking-[-0.045em] sm:text-6xl lg:text-[3.5rem]">{title}</h1>
            <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-white/85 [--i:1]">{intro}</p>
            {children}
          </div>
          {aside && <div className="rise [--i:2]">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
