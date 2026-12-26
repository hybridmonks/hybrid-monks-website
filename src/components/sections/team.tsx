import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { disciplines, team, type TeamMember } from "@/data/team";
import { servicePaths } from "@/lib/service-paths";

const initials = (name: string) => {
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
};

function Profile({ member: m }: { member: TeamMember }) {
  return (
    <>
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-linear-160 from-surface to-[#d5e2fb]">
        {m.photo ? (
          <Image src={`/team/${m.photo}`} alt={`Portrait of ${m.name}`} fill sizes="(min-width: 64rem) 18rem, 50vw" className="object-cover" />
        ) : (
          <span aria-hidden className="absolute inset-0 grid place-items-center text-6xl font-light tracking-[-0.05em] text-royal lg:text-7xl">
            {initials(m.name)}
          </span>
        )}
      </div>
      <h3 className="mt-5 text-xl font-bold tracking-[-0.02em]">{m.name}</h3>
      <p className="mt-1 font-semibold text-electric">{m.role}</p>
      {m.bio && <p className="mt-2 leading-relaxed text-slate">{m.bio}</p>}
      {m.linkedin && (
        <a
          href={m.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${m.name} on LinkedIn (opens in a new tab)`}
          className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-electric"
        >
          LinkedIn
        </a>
      )}
    </>
  );
}

export function Team() {
  return (
    <section id="team" className="section bg-white">
      <div className="shell">
        <div data-reveal="" className="max-w-3xl">
          <h2 className="title">Meet the team behind your team</h2>
          <p className="lead mt-5">
            More than 50 people across six disciplines. You brief one partner, and the right specialists pick up the work.
          </p>
        </div>

        {team.length > 0 && (
          <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {team.map((m, i) => (
              <li key={i} data-reveal="" style={{ "--i": i % 4 } as React.CSSProperties}>
                <Profile member={m} />
              </li>
            ))}
          </ul>
        )}

        <div className={team.length > 0 ? "mt-20" : "mt-14"}>
          {team.length > 0 && <h3 className="text-3xl font-bold tracking-[-0.03em]">Who handles what</h3>}
          <ul className="mt-8 border-t border-navy/15">
            {disciplines.map((d) => (
              <li key={d.service} className="group relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b border-navy/15 py-6 lg:grid-cols-[1fr_1.6fr_auto] lg:gap-x-10">
                <p className="text-2xl leading-snug font-bold tracking-[-0.025em]">
                  <Link href={servicePaths[d.service]} className="transition-colors after:absolute after:inset-0 group-hover:text-electric">
                    {d.service}
                  </Link>
                </p>
                <p className="leading-relaxed text-slate max-lg:col-span-full max-lg:row-start-2">{d.body}</p>
                <ArrowRight aria-hidden className="size-6 text-electric transition-transform group-hover:translate-x-1" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
