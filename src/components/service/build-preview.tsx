import type { CSSProperties } from "react";

const at = (i: number) => ({ "--i": i }) as CSSProperties;
const checks = ["Forms", "Phone layout", "Page speed", "Redirects"];

/** A sample staging site on desktop and phone, going through its pre-launch checks. No real client is shown. */
export function BuildPreview() {
  return (
    <svg aria-hidden data-live="" viewBox="0 0 660 540" className="block w-full">
      <g filter="url(#lift)">
        <rect x="10" y="20" width="560" height="410" rx="14" fill="#fff" />
      </g>
      <path d="M10 62H570" stroke="#E5EAF2" />
      <rect x="26" y="32" width="20" height="20" rx="5" fill="#075BFF" />
      <text x="36" y="47" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">Y</text>
      <rect x="58" y="31" width="236" height="22" rx="6" fill="#F4F7FC" />
      <text x="70" y="46" fontSize="12.5" fontWeight="600" fill="#475569">staging.youragency.com</text>
      <circle cx="496" cy="42" r="4.5" fill="#075BFF" className="blink" />
      <text x="508" y="46.5" fontSize="12.5" fontWeight="700" fill="#0A1B43">In review</text>

      <text x="38" y="94" fontSize="16" fontWeight="800" fill="#0A1B43">Mill Lane Bakery</text>
      {[330, 390, 450].map((x) => <rect key={x} x={x} y="85" width="42" height="7" rx="3.5" fill="#C9D4E8" />)}
      <rect x="506" y="78" width="46" height="21" rx="5" fill="#0A1B43" />

      <rect x="26" y="112" width="528" height="190" rx="8" fill="#0636A8" />
      <circle cx="446" cy="207" r="74" fill="#075BFF" />
      <path d="M356 262c0-62 38-100 90-100s90 38 90 100c0 9-7 14-16 14H372c-9 0-16-5-16-14z" fill="#C6D8FF" />
      <path d="M396 206c10 6 16 16 17 30M436 192c10 8 16 22 16 40M478 198c8 9 12 22 11 36" fill="none" stroke="#0636A8" strokeWidth="7" strokeLinecap="round" />
      <text x="50" y="172" fontSize="34" fontWeight="800" letterSpacing="-1.2" fill="#fff">
        Bread worth<tspan x="50" dy="37">waking up for</tspan>
      </text>
      <rect x="50" y="232" width="116" height="34" rx="6" fill="#fff" />
      <text x="108" y="254" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0636A8">Order today</text>

      {[0, 1, 2].map((i) => (
        <g key={i} className="pop" style={at(i + 1)}>
          <rect x={26 + i * 180} y="316" width="168" height="98" rx="8" fill="#EDF3FF" />
          <rect x={40 + i * 180} y="330" width="40" height="40" rx="8" fill={["#075BFF", "#0A1B43", "#8DB4FF"][i]} />
          <rect x={40 + i * 180} y="382" width="104" height="8" rx="4" fill="#0A1B43" />
          <rect x={40 + i * 180} y="396" width="76" height="6" rx="3" fill="#C9D4E8" />
        </g>
      ))}

      <g className="float" style={at(1)}>
        <rect x="26" y="376" width="204" height="142" rx="12" fill="#06112E" stroke="#fff" strokeOpacity=".22" filter="url(#lift)" />
        <text x="44" y="402" fontSize="14" fontWeight="700" fill="#fff">Before launch</text>
        {checks.map((c, i) => (
          <g key={c}>
            <circle cx="53" cy={424 + i * 23} r="8" fill="#075BFF" />
            <path d={`m49 ${424 + i * 23} 3 3.5 5-6.5`} pathLength="1" className="tick" style={at(i + 1)} fill="none" stroke="#fff" strokeWidth="2" />
            <text x="70" y={428.5 + i * 23} fontSize="13" fontWeight="500" fill="#DCE6FA">{c}</text>
          </g>
        ))}
      </g>

      <g className="float">
        <rect x="498" y="170" width="152" height="308" rx="24" fill="#06112E" stroke="#fff" strokeOpacity=".22" filter="url(#lift)" />
        <rect x="506" y="178" width="136" height="292" rx="17" fill="#fff" />
        <text x="518" y="204" fontSize="10.5" fontWeight="800" fill="#0A1B43">Mill Lane Bakery</text>
        <path d="M618 197h12M618 202h12" stroke="#0A1B43" strokeWidth="2" />
        <rect x="514" y="216" width="120" height="150" rx="8" fill="#0636A8" />
        <path d="M536 366c0-34 16-52 38-52s38 18 38 52z" fill="#C6D8FF" />
        <path d="M560 332c5 5 7 12 7 20M580 330c5 5 8 13 8 22" fill="none" stroke="#0636A8" strokeWidth="4" strokeLinecap="round" />
        <text x="526" y="242" fontSize="16" fontWeight="800" letterSpacing="-.5" fill="#fff">
          Bread worth<tspan x="526" dy="18">waking up for</tspan>
        </text>
        <rect x="526" y="272" width="62" height="20" rx="4" fill="#fff" />
        <text x="557" y="286" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0636A8">Order today</text>
        {[0, 1].map((i) => (
          <g key={i}>
            <rect x="514" y={376 + i * 42} width="120" height="34" rx="6" fill="#EDF3FF" />
            <rect x="521" y={383 + i * 42} width="20" height="20" rx="5" fill={i ? "#0A1B43" : "#075BFF"} />
            <rect x="549" y={388 + i * 42} width="62" height="6" rx="3" fill="#0A1B43" />
            <rect x="549" y={398 + i * 42} width="42" height="4" rx="2" fill="#C9D4E8" />
          </g>
        ))}
      </g>
    </svg>
  );
}
