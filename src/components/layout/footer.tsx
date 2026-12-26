import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { DartField } from "@/components/motion/dart-field";
import { MotionToggle } from "@/components/motion/motion-toggle";
import { ServiceNavLink } from "@/components/navigation/service-nav-link";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { menus, type Menu } from "@/data/menu";
import { socialLinks } from "@/data/social";
import { servicePaths } from "@/lib/service-paths";
import { ENQUIRY, legalLinks, navLinks } from "@/lib/site";

const link = "inline-block py-1.5 leading-snug text-mist transition-[color,transform] duration-300 hover:translate-x-1 hover:text-white";
const heading = "text-lg font-bold tracking-[-0.02em] text-white";
const list = "mt-3 text-[0.9375rem]";
const social =
  "grid size-11 place-items-center rounded-full border border-white/20 text-mist transition-colors hover:border-electric hover:bg-electric hover:text-white";

function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-[1.125rem]">
      {children}
    </svg>
  );
}

function ServiceColumn({ menu, href }: { menu: Menu; href?: string }) {
  return (
    <nav aria-label={`${menu.label} (footer)`}>
      <p className={heading}>
        {href ? <Link href={href} className="transition-colors hover:text-sky">{menu.label}</Link> : menu.label}
      </p>
      <ul className={list}>
        {menu.columns.flat().map((g) => (
          <li key={g.title}><ServiceNavLink service={g.option} topic={g.title} className={link}>{g.title}</ServiceNavLink></li>
        ))}
      </ul>
    </nav>
  );
}

/** Columns follow the header menus, then the page closes on the tagline. */
export function Footer() {
  const [web, marketing, ai] = menus;
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-abyss text-white">
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[34rem] bg-[radial-gradient(75%_100%_at_50%_100%,#075bff_0%,#0636a8_40%,transparent_100%)] opacity-85" />
      <DartField strength={1.1} className="-z-10 [mask-image:linear-gradient(transparent_45%,#000)]" />

      <div className="shell pt-16 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:gap-x-10">
          <div className="col-span-full lg:col-span-1">
            {/* The logo file has clear space above and below; the margins line the artwork up with the headings. */}
            <Link href="/" aria-label="Hybrid Monks home" className="-my-5 inline-block"><Logo /></Link>
            <p className="mt-5 max-w-xs text-lg leading-relaxed text-mist">
              White-label web, design, marketing and AI delivery for agencies.
            </p>
            <ButtonLink href={ENQUIRY} className="mt-7">Discuss Your Project</ButtonLink>
            {socialLinks.length > 0 && (
              <ul aria-label="Social profiles" className="mt-8 flex gap-2.5">
                {socialLinks.map((s) => (
                  <li key={s.name}>
                    {s.url ? (
                      <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (opens in a new tab)`} className={social}>
                        <SocialIcon>{s.icon}</SocialIcon>
                      </a>
                    ) : (
                      <span title={`${s.name}: add the link in src/data/social.tsx`} className={social}>
                        <SocialIcon>{s.icon}</SocialIcon>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <ServiceColumn menu={web} href={servicePaths["Web development"]} />
          <div className="space-y-10">
            <ServiceColumn menu={marketing} />
            <ServiceColumn menu={ai} href={servicePaths["AI solutions"]} />
          </div>
          <nav aria-label="Company (footer)" className="max-md:col-span-full">
            <p className={heading}>Company</p>
            <ul className={`${list} max-md:grid max-md:grid-cols-2 max-md:gap-x-6`}>
              {navLinks.map((l) => (
                <li key={l.href}><a href={l.href} className={link}>{l.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>

        <p data-reveal="" className="pt-20 pb-14 text-center text-[clamp(2.375rem,6.1vw,5rem)] leading-[1.04] font-light tracking-[-0.045em] lg:pt-28 lg:pb-20">
          <span className="block">Your delivery team. Your brand.</span>{" "}
          <span className="block font-extrabold">Our expertise.</span>
        </p>

        <div className="flex flex-wrap items-center justify-between gap-x-8 border-t border-white/30 py-3 text-sm text-white">
          <p className="py-2">© {new Date().getFullYear()} Hybrid Monks. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-7">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">{l.label}</Link>
            ))}
            <MotionToggle className="!text-white underline-offset-4 hover:underline" />
            <a href="#main" className="group inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline">
              Back to top
              <ArrowUp aria-hidden className="size-4 transition-transform group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
