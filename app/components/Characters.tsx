// Vector characters share the same 100 × 100 canvas on the monitor and cards.
export function PixelCat() {
  return (
    <g stroke="#191925" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <path fill="#ff9457" d="M14 46 10 10 38 27Q50 24 62 27L90 10 86 46C112 103-12 103 14 46Z" />
      <path fill="#ffced0" stroke="none" d="M17 22 30 32 19 38ZM83 22 70 32 81 38Z" />
      <path fill="#fff3d9" stroke="none" d="M23 72Q50 36 77 72Q50 87 23 72Z" />
      <path d="M44 29v6m12-6v6M32 49v6m36-6v6" strokeWidth="5" />
      <path fill="none" d="M43 63q4 6 7-1 4 7 8 1M48 59h4M5 60l13 2m-11 9 11-4m77-7-13 2m11 9-11-4" strokeWidth="3" />
    </g>
  );
}

export function Rover() {
  return (
    <g stroke="#191925" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 14v18" />
      <circle cx="50" cy="13" r="8" fill="#ff8056" />
      <rect x="3" y="44" width="94" height="26" rx="9" fill="#829aff" />
      <rect x="12" y="27" width="76" height="61" rx="22" fill="#fffbee" />
      <rect x="21" y="38" width="58" height="34" rx="15" fill="#293a94" />
      <path d="M38 51v8m24-8v8" stroke="#8affcd" strokeWidth="6" />
      <path d="M44 80h12" strokeWidth="3" />
    </g>
  );
}
