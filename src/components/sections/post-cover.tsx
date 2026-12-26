import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import type { Post } from "@/cms/types";

const E = "#075BFF";
const R = "#0636A8";
const N = "#0A1B43";
const L = "#C6D8FF";
const G = "#E5EAF2";
const at = (i: number) => ({ "--i": i }) as CSSProperties;

const covers: Record<Post["cover"], { bg: string; node: ReactNode }> = {
  choose: {
    bg: "from-electric to-royal",
    node: (
      <>
        <path d="M320 72V132M320 132H130V190M320 132V190M320 132H510V190" className="flow" stroke="#fff" strokeWidth="3" fill="none" />
        <circle cx="320" cy="62" r="26" fill="#fff" /><path d="M312 54c0-12 17-12 17-1 0 7-9 7-9 15M320 75v1" stroke={E} strokeWidth="4" strokeLinecap="round" fill="none" />
        {["In-house", "Partner", "Freelancer"].map((t, i) => (
          <g key={t} className="float" style={at(i)}>
            <rect x={50 + i * 190} y="190" width="160" height="150" rx="14" fill={i === 1 ? N : "#fff"} filter="url(#lift)" />
            {(i === 0 ? [130] : i === 1 ? [290, 320, 350] : [510]).map((x) => (
              <g key={x} fill={i === 1 ? L : E}><circle cx={x} cy="234" r="11" /><path d={`M${x - 18} 272a18 18 0 0 1 36 0Z`} /></g>
            ))}
            <text x={130 + i * 190} y="312" textAnchor="middle" fontSize="20" fontWeight="700" fill={i === 1 ? "#fff" : N}>{t}</text>
          </g>
        ))}
      </>
    ),
  },
  brief: {
    bg: "from-[#dbe7ff] to-[#9dbeff]",
    node: (
      <>
        <rect x="196" y="44" width="260" height="330" rx="12" fill={R} transform="rotate(6 326 209)" />
        <rect x="180" y="40" width="260" height="330" rx="12" fill="#fff" filter="url(#lift)" />
        <text x="208" y="86" fontSize="24" fontWeight="800" fill={N}>Project brief</text>
        {["Goal", "Scope", "Content", "Deadline"].map((t, i) => (
          <g key={t}>
            <text x="208" y={128 + i * 58} fontSize="15" fontWeight="700" fill={E}>{t}</text>
            <rect x="208" y={138 + i * 58} width={[200, 160, 184, 110][i]} height="9" rx="4" fill={G} className="type" style={at(i)} />
            <rect x="208" y={153 + i * 58} width={[140, 190, 120, 160][i]} height="9" rx="4" fill={G} className="type" style={at(i + 0.5)} />
          </g>
        ))}
        <g className="float" style={at(1)}><path d="m478 232 62-62 30 30-62 62-42 12Z" fill={N} filter="url(#lift)" /><path d="m528 182 30 30 12-12-30-30Z" fill={E} /></g>
      </>
    ),
  },
  launch: {
    bg: "from-navy to-royal",
    node: (
      <>
        <rect x="110" y="60" width="420" height="300" rx="14" fill="#fff" filter="url(#lift)" />
        <path d="M110 100H530" stroke={G} strokeWidth="2" /><circle cx="134" cy="80" r="6" fill={L} /><circle cx="154" cy="80" r="6" fill={L} /><circle cx="174" cy="80" r="6" fill={L} />
        {["Forms tested", "Redirects ready", "Tracking live", "Backup taken"].map((t, i) => (
          <g key={t}>
            <rect x="142" y={124 + i * 56} width="32" height="32" rx="8" fill={E} />
            <path d={`m149 ${140 + i * 56} 7 7 12-14`} pathLength="1" className="tick" style={at(i)} stroke="#fff" strokeWidth="4" fill="none" />
            <text x="192" y={147 + i * 56} fontSize="20" fontWeight="600" fill={N}>{t}</text>
          </g>
        ))}
        <g className="float"><rect x="404" y="188" width="172" height="74" rx="14" fill={E} filter="url(#lift)" /><text x="490" y="234" textAnchor="middle" fontSize="25" fontWeight="800" fill="#fff">Go live</text></g>
      </>
    ),
  },
  platform: {
    bg: "from-[#eef4ff] to-[#b4cdff]",
    node: (
      <>
        {["WordPress", "Shopify", "Webflow"].map((t, i) => (
          <g key={t} className="float" style={at(i * 1.3)}>
            <rect x={44 + i * 190} y={78 + (i % 2) * 34} width="172" height="216" rx="14" fill={["#fff", N, "#fff"][i]} filter="url(#lift)" />
            <rect x={60 + i * 190} y={94 + (i % 2) * 34} width="140" height="84" rx="8" fill={[L, E, R][i]} />
            <rect x={60 + i * 190} y={192 + (i % 2) * 34} width="64" height="38" rx="6" fill={i === 1 ? R : G} /><rect x={136 + i * 190} y={192 + (i % 2) * 34} width="64" height="38" rx="6" fill={i === 1 ? R : G} />
            <text x={130 + i * 190} y={268 + (i % 2) * 34} textAnchor="middle" fontSize="21" fontWeight="700" fill={i === 1 ? "#fff" : N}>{t}</text>
          </g>
        ))}
      </>
    ),
  },
};

/** The uploaded cover image, or the chosen drawing when there is none. */
export function PostCover({ post, className = "" }: { post: Post; className?: string }) {
  if (post.image) {
    return (
      <div className={`relative overflow-hidden bg-surface ${className}`}>
        <Image src={post.image.src} alt={post.image.alt} fill sizes="(min-width: 64rem) 56rem, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      </div>
    );
  }
  const { bg, node } = covers[post.cover];
  return (
    <div aria-hidden data-live="" className={`overflow-hidden bg-linear-160 ${bg} ${className}`}>
      <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" className="block size-full transition-transform duration-700 group-hover:scale-[1.04]">{node}</svg>
    </div>
  );
}
