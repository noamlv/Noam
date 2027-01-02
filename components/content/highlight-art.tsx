import type { Highlight } from "@/lib/home-highlights";

// Editorial illustrations. No geographic coordinates or data are encoded.
export function HighlightArt({ art }: { art: Highlight["art"] }) {
  const repeat = (n: number) => Array.from({ length: n }, (_, i) => i);
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 440 230" preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full">
      {art === "territory" ? <>
        <path fill="#dce6dc" d="M0 0h440v230H0z" />
        <circle cx="300" cy="93" r="56" fill="#e58e56" />
        <path fill="#93b0a1" d="M-20 70Q40 35 117 79T300 112L450 80V240H-20Z" />
        <path fill="#387365" d="M-10 177C60 170 86 84 180 87S286 158 460 50V240H-10Z" />
        <path fill="#143f3a" d="M-10 94C64 68 133 198 233 157S360 64 460 98V240H-10Z" />
        <g fill="none" stroke="#e8eee0" strokeWidth="0.9" opacity=".68">
          {repeat(21).map(i => <path key={i} transform={`translate(0 ${i * 8})`}
            d="M-10 94C64 68 133 198 233 157S360 64 460 98" />)}
        </g>
        <path d="M84 6V222M16 125H432" stroke="#fff" opacity=".55" strokeDasharray="3 6" />
        <circle cx="84" cy="125" r="11" stroke="#fff" fill="none" />
        <circle cx="84" cy="125" r="4" fill="#fff" />
      </> : art === "track" ? <>
        <path fill="#daa992" d="M0 0h440v230H0z" />
        <g transform="rotate(-29 220 115)">
          <rect x="-170" y="-23" width="576" height="287" rx="143" fill="#ac482f" />
          {repeat(8).map(i => <rect key={i} x="-170" y={-23 + i * 14} width={576 - i * 14}
            height={287 - i * 28} rx={143 - i * 14} stroke="#ffe8c9" strokeWidth="1.3" fill={i === 7 ? "#234841" : "none"} />)}
          <path d="M146 -23V75M151 -23V75" stroke="#faebd4" strokeWidth="2" />
          <circle cx="189" cy="12" r="5" fill="#ffdf71" /><circle cx="154" cy="54" r="5" fill="#fff" />
        </g>
      </> : art === "publication" ? <>
        <path fill="#d7dce6" d="M0 0h440v230H0z" />
        {repeat(6).map(i => <g key={i} transform={`rotate(${-32 + i * 10} 235 236)`}>
          <path d="M119 32H320V275H119Z" stroke="#1b3744" strokeWidth="1.6" fill={i === 5 ? "#fcf7e9" : "#829db4"} />
          <path d="M138 53H300M138 61H300M138 218H300" stroke="#1b3744" strokeWidth="1.6" />
        </g>)}
        <g transform="rotate(18 235 236)">
          <circle cx="220" cy="140" r="57" fill="#c05a3d" />
          {repeat(9).map(i => <circle key={i} cx={201 + i * 4} cy="140" r={30 + i * 4} fill="none" stroke="#1b3744" />)}
        </g>
      </> : <>
        <path fill="#f2e4c8" d="M0 0h440v230H0z" />
        <circle cx="126" cy="84" r="48" fill="#dc794a" />
        <path fill="#baa881" d="M0 168L96 116L208 146L370 58L440 92V240H0Z" />
        <path fill="#789488" d="M0 142L162 183L340 109L440 86V240H0Z" />
        {art === "investment" ? <g transform="rotate(-7 220 115)">
          <path d="M-30 90H480" stroke="#153c37" strokeWidth="12" />
          <path d="M-30 75H480" stroke="#153c37" strokeWidth="2" />
          {repeat(6).map(i => <path key={i} transform={`translate(${i * 92 - 50} 0)`} fill="#153c37"
            d="M0 75H3V90H92V203H86V147a40 40 0 0 0-80 0V203H0Z" />)}
        </g> : repeat(7).map(i => <g key={i} transform={`translate(${i * 76 - 33} ${[109, 141, 160, 110, 62, 123, 92][i]})`}>
          <path d="M0 20L44 0L76 20V175H0Z" fill="#183f3a" />
          <path d="M0 20H44V175H0Z" fill="#ecbf85" />
          <path d="M44 0V20H76Z" fill="#a75335" />
          {repeat(4).map(j => <path key={j} transform={`translate(0 ${j * 26})`} fill="#183f3a" d="M9 31h8v13H9zM26 31h8v13H26z" />)}
        </g>)}
        <path fill="#173732" d="M-10 171Q120 227 264 191T450 155V240H-10Z" />
      </>}
    </svg>
  );
}
