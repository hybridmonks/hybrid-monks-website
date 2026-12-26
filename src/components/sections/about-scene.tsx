import { Bot, Code, Megaphone, MessagesSquare, PenTool, Search } from "lucide-react";
import type { CSSProperties } from "react";

const E = "#075BFF";
const R = "#0636A8";
const N = "#0A1B43";
const L = "#C6D8FF";
const G = "#E5EAF2";
const S = "#475569";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

const teams = [
  { label: "Web", Icon: Code },
  { label: "Design", Icon: PenTool },
  { label: "SEO", Icon: Search },
  { label: "Paid ads", Icon: Megaphone },
  { label: "Social", Icon: MessagesSquare },
  { label: "AI", Icon: Bot },
];

/** The About headline as a picture: the client sees the agency's name, and six teams work underneath. */
export function AboutScene({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden data-live="" className={className}>
      <svg viewBox="0 0 600 560" className="block h-auto w-full overflow-visible">
        {/* What the client sees */}
        <rect x="70" y="14" width="460" height="270" rx="16" fill="#fff" filter="url(#lift)" />
        <rect x="90" y="32" width="38" height="38" rx="8" fill={E} />
        <text x="109" y="59" textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">Y</text>
        <text x="142" y="59" fontSize="23" fontWeight="800" fill={N}>Your Agency</text>
        <path d="M70 86H530" stroke={G} strokeWidth="2" />
        <rect x="90" y="106" width="196" height="16" rx="5" fill={N} className="type" style={at(1)} />
        <rect x="90" y="132" width="140" height="16" rx="5" fill={N} className="type" style={at(2)} />
        <rect x="90" y="168" width="180" height="9" rx="4" fill={G} className="type" style={at(3)} />
        <rect x="90" y="186" width="150" height="9" rx="4" fill={G} className="type" style={at(4)} />
        <rect x="90" y="220" width="104" height="36" rx="7" fill={E} className="pop" style={at(5)} />
        <svg x="310" y="104" width="202" height="160" viewBox="0 0 202 160">
          <clipPath id="about-picture"><rect width="202" height="160" rx="10" /></clipPath>
          <g clipPath="url(#about-picture)">
            <rect width="202" height="160" fill={L} />
            <circle cx="150" cy="42" r="19" fill="#fff" />
            <path d="M0 160 66 66 108 114 146 78 202 136V160Z" fill={E} />
            <path d="M0 160C54 118 120 154 202 130V160Z" fill={R} />
          </g>
        </svg>

        {/* Work moving up from the teams */}
        <g fill="none" stroke="#fff" strokeWidth="3">
          <path d="M120 362C120 318 170 338 170 292" className="flow" />
          <path d="M300 362C300 330 260 326 260 292" className="flow" />
          <path d="M480 362C480 312 350 342 350 292" className="flow" />
        </g>
        <g fill="#fff"><path d="m170 284 8 15h-16ZM260 284l8 15h-16ZM350 284l8 15h-16Z" /></g>

        {/* Who does the work */}
        <rect x="10" y="362" width="580" height="190" rx="16" fill={N} stroke="#fff" strokeOpacity=".28" strokeWidth="1.5" />
        {teams.map(({ label, Icon }, i) => {
          const x = 28 + (i % 3) * 184;
          const y = 380 + Math.floor(i / 3) * 82;
          return (
            <g key={label}>
              <rect x={x} y={y} width="176" height="72" rx="10" fill={R} />
              <Icon x={x + 18} y={y + 21} width={30} height={30} color="#fff" strokeWidth={1.75} />
              <text x={x + 62} y={y + 44} fontSize="22" fontWeight="700" fill="#fff">{label}</text>
            </g>
          );
        })}

        <g className="float" style={at(1.5)}>
          <rect x="396" y="236" width="196" height="66" rx="12" fill="#fff" filter="url(#lift)" />
          <circle cx="428" cy="269" r="17" fill={L} />
          <path d="m420 269 6 7 11-14" pathLength="1" className="tick" style={at(5)} stroke={E} strokeWidth="3.5" fill="none" />
          <text x="456" y="265" fontSize="19" fontWeight="800" fill={N}>Approved</text>
          <text x="456" y="286" fontSize="17" fill={S}>by you</text>
        </g>
      </svg>
    </div>
  );
}
