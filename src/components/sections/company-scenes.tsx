import type { CSSProperties, ReactNode } from "react";
import type { CompanyScene as Name } from "@/data/company-menu";

/* Previews for the Company menu, drawn to match the service scenes. */
const E = "#075BFF";
const R = "#0636A8";
const N = "#0A1B43";
const L = "#C6D8FF";
const G = "#E5EAF2";

const at = (i: number) => ({ "--i": i }) as CSSProperties;
const light = "from-[#eef4ff] to-[#b4cdff]";
const dark = "from-[#0b2f9c] to-[#06112e]";
const blue = "from-[#075bff] to-[#0636a8]";

const Tick = ({ x, y, i }: { x: number; y: number; i: number }) => (
  <>
    <circle cx={x} cy={y} r="17" fill={L} />
    <path d={`m${x - 8} ${y} 6 7 11-14`} pathLength="1" className="tick" style={at(i)} stroke={E} strokeWidth="4" fill="none" />
  </>
);

const scenes: Record<Name, { bg: string; node: ReactNode }> = {
  about: {
    bg: dark,
    node: (
      <>
        <rect x="140" y="44" width="360" height="184" rx="16" fill="#fff" filter="url(#lift)" />
        <rect x="164" y="66" width="42" height="42" rx="9" fill={E} />
        <text x="185" y="96" textAnchor="middle" fontSize="25" fontWeight="800" fill="#fff">Y</text>
        <text x="222" y="97" fontSize="28" fontWeight="800" fill={N}>Your Agency</text>
        <rect x="164" y="134" width="190" height="16" rx="6" fill={N} className="type" style={at(1)} />
        <rect x="164" y="164" width="150" height="12" rx="6" fill={G} className="type" style={at(2)} />
        <rect x="380" y="130" width="96" height="74" rx="8" fill={E} className="pop" style={at(3)} />
        <path d="M150 330V282H490V330M320 330V244" className="flow" stroke="#fff" strokeWidth="4" fill="none" />
        {["Web", "Design", "SEO"].map((t, i) => (
          <g key={t} className="float" style={at(i)}>
            <rect x={62 + i * 180} y="332" width="156" height="72" rx="12" fill={E} filter="url(#lift)" />
            <text x={140 + i * 180} y="377" textAnchor="middle" fontSize="26" fontWeight="700" fill="#fff">{t}</text>
          </g>
        ))}
      </>
    ),
  },
  partner: {
    bg: blue,
    node: (
      <g className="float">
        <rect x="150" y="70" width="372" height="350" rx="18" fill={N} />
        <rect x="124" y="48" width="372" height="350" rx="18" fill="#fff" filter="url(#lift)" />
        <text x="154" y="100" fontSize="27" fontWeight="800" fill={N}>Agreed first</text>
        {["Confidentiality", "Tools", "Revisions", "Ownership"].map((t, i) => (
          <g key={t}>
            <path d={`M154 ${124 + i * 66}H466`} stroke={G} strokeWidth="2" />
            <text x="154" y={166 + i * 66} fontSize="25" fontWeight="600" fill={N}>{t}</text>
            <Tick x={448} y={157 + i * 66} i={i + 1} />
          </g>
        ))}
      </g>
    ),
  },
  solutions: {
    bg: light,
    node: (
      <>
        <rect x="90" y="44" width="460" height="390" rx="18" fill="#fff" filter="url(#lift)" />
        {[{ t: "Project", h: [28, 56, 56, 34, 0, 0], c: E }, { t: "Ongoing", h: [34, 34, 34, 34, 34, 34], c: R }, { t: "Dedicated", h: [56, 56, 56, 56, 56, 56], c: N }].map((row, r) => (
          <g key={row.t}>
            <text x="120" y={88 + r * 122} fontSize="25" fontWeight="800" fill={N}>{row.t}</text>
            {row.h.map((h, i) => (
              <g key={i}>
                <rect x={120 + i * 68} y={102 + r * 122} width="58" height="56" rx="6" fill="#F4F7FC" />
                {h > 0 && <rect x={120 + i * 68} y={158 + r * 122 - h} width="58" height={h} rx="6" fill={row.c} className="bar" style={at(i)} />}
              </g>
            ))}
          </g>
        ))}
      </>
    ),
  },
  process: {
    bg: dark,
    node: (
      <>
        <path d="M110 372C210 372 180 268 270 268S330 172 410 172 460 88 530 88" className="flow" stroke={L} strokeWidth="5" fill="none" />
        {[["Brief", 110, 372], ["Scope", 262, 268], ["Build", 404, 172], ["Present", 530, 88]].map(([t, x, y], i) => (
          <g key={t}>
            <circle cx={x} cy={y} r="34" fill={i === 3 ? "#fff" : E} className="pop" style={at(i * 2)} />
            <text x={x} y={Number(y) + 10} textAnchor="middle" fontSize="28" fontWeight="800" fill={i === 3 ? E : "#fff"}>{i + 1}</text>
            <text x={x} y={Number(y) + 68} textAnchor="middle" fontSize="25" fontWeight="700" fill="#fff">{t}</text>
          </g>
        ))}
      </>
    ),
  },
  faqs: {
    bg: light,
    node: (
      <>
        <g className="float">
          <path d="M92 60H438a18 18 0 0 1 18 18V160a18 18 0 0 1-18 18H146l-36 32V178H92a18 18 0 0 1-18-18V78A18 18 0 0 1 92 60Z" fill="#fff" filter="url(#lift)" />
          <text x="106" y="130" fontSize="28" fontWeight="700" fill={N}>Who talks to my client?</text>
        </g>
        <g className="float" style={at(1.5)}>
          <path d="M250 254H548a18 18 0 0 1 18 18V354a18 18 0 0 1-18 18H530V404L494 372H250a18 18 0 0 1-18-18V272a18 18 0 0 1 18-18Z" fill={E} filter="url(#lift)" />
          <text x="399" y="324" textAnchor="middle" fontSize="30" fontWeight="800" fill="#fff">You do.</text>
        </g>
      </>
    ),
  },
  work: {
    bg: blue,
    node: (
      <>
        {[{ x: 66, y: 110, c: N }, { x: 246, y: 60, c: E }].map((p, i) => (
          <g key={i} className="float" style={at(i * 1.5)}>
            <rect x={p.x} y={p.y} width="328" height="300" rx="16" fill="#fff" filter="url(#lift)" />
            <rect x={p.x + 18} y={p.y + 18} width="292" height="170" rx="9" fill={L} />
            <path d={`M${p.x + 18} ${p.y + 188} ${p.x + 110} ${p.y + 82} ${p.x + 176} ${p.y + 146} ${p.x + 230} ${p.y + 100} ${p.x + 310} ${p.y + 188}Z`} fill={p.c} />
            <rect x={p.x + 18} y={p.y + 212} width="190" height="18" rx="6" fill={N} />
            <rect x={p.x + 18} y={p.y + 246} width="250" height="12" rx="6" fill={G} />
          </g>
        ))}
      </>
    ),
  },
};

export function CompanySceneArt({ scene }: { scene: Name }) {
  const { bg, node } = scenes[scene];
  return (
    <div aria-hidden data-live="" className={`bg-linear-160 ${bg}`}>
      <svg viewBox="0 0 640 480" className="block w-full">{node}</svg>
    </div>
  );
}
