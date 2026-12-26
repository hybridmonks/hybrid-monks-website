import type { CSSProperties, ReactNode } from "react";
import type { ServiceOption } from "@/lib/enquiry";

/* Animated illustrations of the type of work. They show no real clients, figures or results. */
const E = "#075BFF";
const R = "#0636A8";
const N = "#0A1B43";
const A = "#06112E";
const L = "#C6D8FF";
const G = "#E5EAF2";
const S = "#475569";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

function Tile({ x, y, w, i, children }: { x: number; y: number; w: number; i: number; children: string }) {
  return (
    <g className="float" style={at(i)}>
      <rect x={x} y={y} width={w} height="46" rx="10" fill="#fff" filter="url(#lift)" />
      <text x={x + w / 2} y={y + 29} textAnchor="middle" fontSize="16" fontWeight="700" fill={N}>{children}</text>
    </g>
  );
}

const Tick = ({ x, y, i }: { x: number; y: number; i: number }) => (
  <>
    <circle cx={x} cy={y} r="13" fill={L} />
    <path d={`m${x - 6} ${y} 4.5 5 8-10`} pathLength="1" className="tick" style={at(i)} stroke={E} strokeWidth="3" fill="none" />
  </>
);

const scenes: Record<ServiceOption, { bg: string; node: ReactNode }> = {
  "Web development": {
    bg: "from-[#dbe7ff] to-[#8fb4ff]",
    node: (
      <>
        <rect x="120" y="56" width="400" height="262" rx="16" fill={A} filter="url(#lift)" />
        <rect x="134" y="70" width="372" height="234" rx="5" fill={N} />
        <path d="M74 318H566L548 338H92Z" fill="#F4F7FC" filter="url(#lift)" />
        <g fill={L}>
          {[[0, 70, E], [1, 104, L], [2, 84, L], [3, 118, "#fff"], [4, 62, E], [5, 96, L], [6, 78, "#fff"]].map(([i, w, c]) => (
            <rect key={i} x={152 + (Number(i) % 3) * 10} y={92 + Number(i) * 27} width={w} height="8" rx="4" fill={String(c)} className="type" style={at(Number(i))} />
          ))}
        </g>
        <rect x="304" y="84" width="188" height="206" rx="6" fill="#fff" />
        <rect x="304" y="84" width="188" height="92" rx="6" fill={E} className="pop" style={at(1)} />
        <rect x="320" y="104" width="96" height="10" rx="3" fill="#fff" className="type" style={at(2)} />
        <rect x="320" y="122" width="66" height="10" rx="3" fill="#fff" className="type" style={at(3)} />
        <rect x="320" y="146" width="48" height="16" rx="4" fill={N} className="pop" style={at(4)} />
        {[0, 1, 2].map((i) => <rect key={i} x={316 + i * 57} y="192" width="50" height="78" rx="5" fill={L} className="pop" style={at(5 + i)} />)}
        <Tile x={42} y={96} w={122} i={0}>WordPress</Tile>
        <Tile x={470} y={50} w={94} i={1}>Shopify</Tile>
        <Tile x={494} y={186} w={104} i={2}>Webflow</Tile>
        <Tile x={30} y={222} w={94} i={3}>Next.js</Tile>
      </>
    ),
  },
  Design: {
    bg: "from-[#0b2f9c] to-[#06112e]",
    node: (
      <>
        <path d="M0 80H640M0 160H640M0 240H640M0 320H640M80 0V480M160 0V480M240 0V480M320 0V480M400 0V480M480 0V480M560 0V480" stroke="#fff" strokeOpacity=".09" />
        <g className="float">
          <rect x="70" y="60" width="212" height="250" rx="8" fill="none" stroke={L} strokeWidth="2" strokeDasharray="8 7" />
          <path d="M92 84H260V176H92ZM92 84 260 176M260 84 92 176M92 206H216M92 228H260M92 250H180" stroke={L} strokeOpacity=".7" strokeWidth="2" fill="none" />
        </g>
        <path d="M296 186H342" className="flow" stroke="#fff" strokeWidth="3" />
        <rect x="356" y="46" width="222" height="272" rx="8" fill="#fff" filter="url(#lift)" />
        <rect x="372" y="62" width="190" height="112" rx="5" fill={E} className="pop" />
        <path d="M372 174 432 108 476 144 562 76V169a5 5 0 0 1-5 5Z" fill={L} className="pop" style={at(1)} />
        <rect x="372" y="194" width="140" height="15" rx="4" fill={N} className="type" style={at(2)} />
        <rect x="372" y="220" width="190" height="8" rx="4" fill={G} className="type" style={at(3)} />
        <rect x="372" y="236" width="150" height="8" rx="4" fill={G} className="type" style={at(4)} />
        <rect x="372" y="262" width="84" height="32" rx="5" fill={E} className="pop" style={at(5)} />
        <path d="M356 46H578V318H356Z" fill="none" stroke={E} strokeWidth="2.5" />
        {[[356, 46], [578, 46], [356, 318], [578, 318]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 5} y={y - 5} width="10" height="10" fill="#fff" stroke={E} strokeWidth="2.5" />)}
        {[E, R, L, "#fff"].map((c, i) => <circle key={c} cx={216 + i * 40} cy="336" r="20" fill={c} stroke="#fff" strokeWidth="3" className="pop" style={at(i + 2)} />)}
        <g className="cursor">
          <path d="m528 262 28 11-12 5-5 12Z" fill={N} stroke="#fff" strokeWidth="2" />
          <rect x="552" y="286" width="76" height="27" rx="6" fill={N} /><text x="590" y="304" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">Designer</text>
        </g>
      </>
    ),
  },
  SEO: {
    bg: "from-[#075bff] to-[#0636a8]",
    node: (
      <>
        <g className="float">
          <rect x="58" y="44" width="524" height="62" rx="31" fill="#fff" filter="url(#lift)" />
          <circle cx="94" cy="73" r="10" fill="none" stroke={E} strokeWidth="4" /><path d="m101 81 9 9" stroke={E} strokeWidth="4" />
          <text x="126" y="82" fontSize="21" fontWeight="600" fill={N}>white-label seo for agencies</text>
          <rect x="414" y="60" width="2.5" height="30" fill={E} className="blink" />
        </g>
        <rect x="58" y="130" width="250" height="210" rx="12" fill="#fff" filter="url(#lift)" />
        {["Page titles", "Headings", "Page speed", "Internal links"].map((t, i) => (
          <g key={t}><Tick x={88} y={162 + i * 44} i={i} /><text x="116" y={168 + i * 44} fontSize="17" fontWeight="600" fill={N}>{t}</text></g>
        ))}
        <rect x="330" y="130" width="252" height="210" rx="12" fill={A} filter="url(#lift)" />
        <path d="M352 178H560M352 222H560M352 266H560" stroke="#fff" strokeOpacity=".14" />
        <path d="M352 276C382 262 396 270 424 244S470 240 494 206 536 190 558 158" pathLength="1" className="tick" style={at(1)} stroke={L} strokeWidth="5" fill="none" />
        <circle cx="558" cy="158" r="8" fill="#fff" className="pop" style={at(3)} />
      </>
    ),
  },
  "Paid advertising": {
    bg: "from-[#eef4ff] to-[#b4cdff]",
    node: (
      <>
        <g className="float">
          <rect x="222" y="26" width="196" height="372" rx="28" fill={A} filter="url(#lift)" />
          <rect x="232" y="36" width="176" height="352" rx="20" fill="#fff" />
          <rect x="246" y="58" width="90" height="9" rx="4" fill={G} />
          <rect x="246" y="80" width="148" height="138" rx="8" fill={E} />
          <path d="M246 218 296 152 336 186 394 120V210a8 8 0 0 1-8 8Z" fill={L} /><circle cx="286" cy="116" r="15" fill="#fff" />
          <rect x="246" y="234" width="126" height="12" rx="4" fill={N} className="type" style={at(1)} /><rect x="246" y="256" width="148" height="8" rx="4" fill={G} className="type" style={at(2)} />
          <rect x="246" y="280" width="148" height="36" rx="6" fill={E} className="pop" style={at(3)} /><text x="320" y="303" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">Book now</text>
        </g>
        <g className="float" style={at(1.5)}>
          <rect x="36" y="86" width="164" height="152" rx="12" fill="#fff" filter="url(#lift)" /><text x="56" y="116" fontSize="15" fontWeight="700" fill={N}>Campaigns</text>
          {[34, 56, 44, 78].map((h, i) => <rect key={i} x={56 + i * 33} y={218 - h} width="23" height={h} rx="4" fill={i === 3 ? E : L} className="bar" style={at(i)} />)}
        </g>
        <g className="float" style={at(2.5)}>
          <rect x="436" y="136" width="172" height="66" rx="12" fill="#fff" filter="url(#lift)" /><Tick x={464} y={169} i={4} />
          <text x="486" y="165" fontSize="15" fontWeight="700" fill={N}>Conversion</text><text x="486" y="184" fontSize="14" fill={S}>tracked</text>
        </g>
      </>
    ),
  },
  "Social media": {
    bg: "from-[#0a1b43] to-[#0636a8]",
    node: (
      <>
        <rect x="52" y="40" width="376" height="292" rx="14" fill="#fff" filter="url(#lift)" />
        <text x="76" y="76" fontSize="18" fontWeight="700" fill={N}>Content calendar</text>
        {Array.from({ length: 20 }, (_, i) => {
          const x = 76 + (i % 5) * 67;
          const y = 94 + Math.floor(i / 5) * 56;
          const post = [1, 3, 5, 9, 12, 14, 16, 18].indexOf(i);
          return (
            <g key={i}>
              <rect x={x} y={y} width="59" height="48" rx="6" fill="#F4F7FC" />
              {post >= 0 && <rect x={x} y={y} width="59" height="48" rx="6" fill={[E, N, L][post % 3]} className="pop" style={at(post)} />}
            </g>
          );
        })}
        <g className="float" style={at(1)}>
          <rect x="402" y="96" width="186" height="232" rx="14" fill="#fff" filter="url(#lift)" />
          <circle cx="428" cy="124" r="13" fill={E} /><rect x="450" y="112" width="76" height="8" rx="4" fill={N} /><rect x="450" y="127" width="48" height="7" rx="3" fill={G} />
          <rect x="416" y="148" width="158" height="112" rx="8" fill={E} /><path d="M416 260 466 198 504 230 574 168V252a8 8 0 0 1-8 8Z" fill={N} />
          <path d="M436 300c-22-14-14-28-5-24l5 5 5-5c9-4 17 10-5 24Z" fill={E} className="pop" style={at(4)} />
          <rect x="464" y="280" width="92" height="8" rx="4" fill={G} /><rect x="464" y="295" width="60" height="8" rx="4" fill={G} />
        </g>
      </>
    ),
  },
  "AI solutions": {
    bg: "from-[#c9dbff] to-[#eef4ff]",
    node: (
      <>
        <path d="M262 190H338M406 190H440V96H478M440 190H478M440 190V284H478" className="flow" stroke={E} strokeWidth="3" fill="none" />
        <rect x="40" y="44" width="232" height="292" rx="16" fill="#fff" filter="url(#lift)" />
        <rect x="40" y="44" width="232" height="46" rx="16" fill={N} /><path d="M40 74H272V90H40Z" fill={N} /><text x="60" y="73" fontSize="16" fontWeight="700" fill="#fff">Website assistant</text>
        <g className="pop"><rect x="56" y="106" width="158" height="40" rx="12" fill="#EAF1FF" /><text x="70" y="131" fontSize="14" fontWeight="600" fill={N}>How can I help?</text></g>
        <g className="pop" style={at(2)}><rect x="98" y="158" width="158" height="40" rx="12" fill={E} /><text x="112" y="183" fontSize="14" fontWeight="600" fill="#fff">I need a quote</text></g>
        <g className="pop" style={at(4)}><rect x="56" y="210" width="186" height="60" rx="12" fill="#EAF1FF" /><text x="70" y="234" fontSize="14" fontWeight="600" fill={N}>Happy to help. What<tspan x="70" dy="20">are you planning?</tspan></text></g>
        <rect x="56" y="288" width="200" height="32" rx="16" fill="#F4F7FC" stroke={G} />
        <g className="float"><path d="m372 146 44 44-44 44-44-44Z" fill={E} filter="url(#lift)" /><path d="M372 170 377 185 392 190 377 195 372 210 367 195 352 190 367 185Z" fill="#fff" /></g>
        {["Qualify lead", "Update CRM", "Notify team"].map((t, i) => (
          <g key={t} className="float" style={at(i + 1)}><rect x="478" y={70 + i * 94} width="132" height="52" rx="10" fill={i === 1 ? N : "#fff"} filter="url(#lift)" /><text x="544" y={102 + i * 94} textAnchor="middle" fontSize="16" fontWeight="700" fill={i === 1 ? "#fff" : N}>{t}</text></g>
        ))}
      </>
    ),
  },
};

export function SceneFilters() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <filter id="lift" x="-30%" y="-30%" width="160%" height="180%">
        <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor={A} floodOpacity=".28" />
      </filter>
    </svg>
  );
}

/** `cropped` removes the space at the bottom that the homepage cards use for their caption. */
export function ServiceScene({ service, cropped = false }: { service: ServiceOption; cropped?: boolean }) {
  const { bg, node } = scenes[service];
  return (
    <div aria-hidden data-live="" className={`bg-linear-160 ${bg}`}>
      <svg viewBox={cropped ? "0 0 640 376" : "0 0 640 480"} className="block w-full transition-transform duration-700 group-hover:scale-[1.04]">{node}</svg>
    </div>
  );
}
