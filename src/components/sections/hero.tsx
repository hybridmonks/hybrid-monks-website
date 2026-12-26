import { DartField } from "@/components/motion/dart-field";
import { MotionToggle } from "@/components/motion/motion-toggle";
import { ButtonLink } from "@/components/ui/button";
import { getPage } from "@/cms/content";
import { HeroStage } from "./hero-stage";

export async function Hero() {
  const { hero, platforms: { items: platforms } } = await getPage("page-home");
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-abyss text-white">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_38rem_at_50%_62%,#075bff_0%,#0636a8_38%,transparent_72%)] opacity-70"
        />
        <DartField className="-z-10 [mask-image:radial-gradient(ellipse_46rem_24rem_at_50%_17rem,rgb(0_0_0/.12)_40%,#000)]" />
        <div className="shell pt-14 text-center lg:pt-20">
          <h1 className="mx-auto max-w-5xl text-[2.625rem] leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[4.75rem]">
            <span className="rise block font-light">{hero.titleLight}</span>{" "}
            <span className="rise block font-extrabold [--i:1]">{hero.title}</span>
          </h1>
          <p className="rise mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-white/85 [--i:2] sm:text-xl">
            {hero.intro}
          </p>
          <div className="rise mt-9 flex flex-col justify-center gap-3 [--i:3] sm:flex-row">
            <ButtonLink href="#enquiry">{hero.primaryButton}</ButtonLink>
            <ButtonLink href="#services" variant="secondary">{hero.secondaryButton}</ButtonLink>
          </div>
        </div>
        <HeroStage />
        <MotionToggle className="absolute right-5 bottom-3 z-10 max-sm:hidden" />
      </section>

      <div data-live="" className="overflow-hidden bg-electric py-5 text-white">
        <p className="sr-only">Platforms: {platforms.map((p) => p.name).join(", ")}</p>
        <div aria-hidden className="marquee flex w-max hover:[animation-play-state:paused]">
          {[0, 1, 2, 3].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {platforms.map((p) => (
                <span key={p.name} className="flex items-center text-2xl font-bold tracking-[-0.02em] whitespace-nowrap">
                  <span className="px-8">{p.name}</span>
                  <svg viewBox="0 0 20 20" className="size-4 fill-white/60"><path d="M20 0 13 20 10 10 0 7Z" /></svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
