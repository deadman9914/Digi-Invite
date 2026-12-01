// Faint celebration pattern (invitations, rings, diyas, balloons, cake...) behind every page.
const ICONS = {
  envelope: <><rect x="6" y="14" width="52" height="36" rx="4" /><path d="M6 18l26 20 26-20" /></>,
  rings: <><circle cx="24" cy="38" r="15" /><circle cx="40" cy="38" r="15" /><path d="M24 12l6 8-6 6-6-6z" /></>,
  diya: <><path d="M8 38c0 10 10 18 24 18s24-8 24-18z" /><path d="M32 36c-8-6-6-14 0-22 6 8 8 16 0 22z" /><path d="M14 38h36" /></>,
  champagne: <><path d="M12 10h14l-2 20a5 5 0 0 1-10 0z" /><path d="M19 34v18M12 54h14" /><path d="M38 10h14l-2 20a5 5 0 0 1-10 0z" /><path d="M45 34v18M38 54h14" /></>,
  music: <><path d="M24 46V12l26-6v34" /><circle cx="16" cy="46" r="8" /><circle cx="42" cy="40" r="8" /></>,
  flower: <>{[...Array(8)].map((_, i) => <circle key={i} cx={32 + Math.cos(i * Math.PI / 4) * 15} cy={32 + Math.sin(i * Math.PI / 4) * 15} r="8" />)}<circle cx="32" cy="32" r="7" /></>,
  cake: <><rect x="10" y="32" width="44" height="22" rx="4" /><path d="M10 42c6 6 10-4 16 0s10-4 16 0 10-4 12 0" /><path d="M32 32V22M32 12c-3 3-3 6 0 8 3-2 3-5 0-8z" /></>,
  balloon: <><path d="M32 4c-14 0-20 10-20 20 0 12 12 20 20 24 8-4 20-12 20-24C52 14 46 4 32 4z" /><path d="M32 48l-4 6h8z" /><path d="M32 54c-4 4 4 6 0 10" /></>,
  cocktail: <><path d="M8 10h48L32 34z" /><path d="M32 34v20M20 56h24" /><circle cx="46" cy="14" r="6" /></>,
}
// [icon, script word, tilt]
const CELLS = [['envelope', 'Save the Date', -5], ['rings', 'Shubh Vivah', 4], ['diya', 'Blessings', -3], ['champagne', 'Cheers!', 5], ['music', 'Sangeet', -4], ['flower', 'Haldi', 3], ['cake', 'Happy Birthday', -5], ['balloon', 'Celebrate', 4], ['cocktail', 'Welcome', -3]]
const CW = 230, CH = 190

export default function Watermark() {
  return (
    <svg className="watermark no-print" aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern id="wm" width={CW * 3} height={CH * 3} patternUnits="userSpaceOnUse" patternTransform="rotate(-6)">
          <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            {CELLS.map(([ic, , r], i) => <g key={i} transform={`translate(${(i % 3) * CW + CW / 2 - 35} ${Math.floor(i / 3) * CH + 8}) rotate(${r} 32 32) scale(1.1)`}>{ICONS[ic]}</g>)}
          </g>
          <g fill="currentColor" fontFamily="'Great Vibes', cursive" fontSize="36" textAnchor="middle">
            {CELLS.map(([, w, r], i) => { const x = (i % 3) * CW + CW / 2, y = Math.floor(i / 3) * CH + 142; return <text key={i} x={x} y={y} transform={`rotate(${r} ${x} ${y})`}>{w}</text> })}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#wm)" />
    </svg>
  )
}
