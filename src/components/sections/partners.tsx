import Image from "next/image";
import { getPage, getPartners } from "@/cms/content";

const SLOT = 232; // px each logo takes up: 168 wide plus 32 either side
const SPEED = 45; // px per second

export async function Partners() {
  const [partners, { partners: copy }] = await Promise.all([getPartners(), getPage("page-home")]);
  if (partners.length === 0) return null;

  // The track slides by half its length, so each half must be wider than any likely screen.
  const setsPerHalf = Math.ceil(2800 / (partners.length * SLOT));
  const slides = Array.from({ length: setsPerHalf * 2 }, () => partners).flat();
  const loop = Math.round((setsPerHalf * partners.length * SLOT) / SPEED);

  return (
    <section aria-labelledby="partners-title" className="border-b border-line py-12 lg:py-14">
      <h2 id="partners-title" className="shell text-center text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
        {copy.title}
      </h2>
      <ul className="sr-only">
        {partners.map((p) => <li key={p.name}>{p.name}</li>)}
      </ul>
      <div
        aria-hidden
        data-live=""
        className="mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
      >
        <div
          className="logo-track flex w-max hover:[animation-play-state:paused]"
          style={{ "--loop": `${loop}s` } as React.CSSProperties}
        >
          {slides.map((p, i) => (
            <div key={i} data-copy={i < partners.length ? undefined : ""} className="shrink-0 px-8">
              <Image
                src={p.logo.src}
                alt=""
                width={168}
                height={42}
                loading="eager"
                className="h-[42px] w-[168px] object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
