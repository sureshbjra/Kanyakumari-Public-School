import type { GalleryItem } from "@/data/school";

/** Original illustrated placeholders for the gallery until real photos are added. */
const palettes: Record<GalleryItem["scene"], [string, string, string]> = {
  stage: ["#3b1d5e", "#f9841a", "#ffd166"],
  track: ["#1f7a4d", "#f3c27d", "#e0650f"],
  lab: ["#0f2c5c", "#4d93f2", "#7ee0c3"],
  building: ["#84b9fb", "#ffffff", "#f9841a"],
  sea: ["#1758c2", "#ffc268", "#ff8a2a"],
  books: ["#fff1dc", "#13459b", "#e0650f"],
  flag: ["#d9eaff", "#ff9933", "#138808"],
  trophy: ["#0f2c5c", "#f6c544", "#ffffff"],
  art: ["#ffe9f1", "#e0457b", "#4d93f2"],
  bus: ["#b6d6ff", "#f6c544", "#133b7c"],
};

export function GalleryArt({ scene, className }: { scene: GalleryItem["scene"]; className?: string }) {
  const [a, b, c] = palettes[scene];
  return (
    <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <rect width="300" height="300" fill={a} />
      {scene === "stage" && (
        <>
          <path d="M0 0h300v40H0z" fill="#7c1d3f" />
          <path d="M0 0c30 60 40 160 20 300H0zM300 0c-30 60-40 160-20 300h20z" fill="#9d2449" />
          <path d="M80 40l-50 260h240L220 40z" fill={b} opacity=".18" />
          <rect y="230" width="300" height="70" fill="#4a2a10" />
          {[110, 150, 190].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={160 - i * 4} r="10" fill="#7a4a2a" />
              <path d={`M${x - 14} ${230}l6-58h16l6 58z`} fill={i === 1 ? c : b} />
            </g>
          ))}
        </>
      )}
      {scene === "track" && (
        <>
          <rect y="150" width="300" height="150" fill={b} />
          {[170, 200, 230, 260].map((y) => (
            <path key={y} d={`M0 ${y}h300`} stroke="#fff" strokeWidth="3" opacity=".8" />
          ))}
          {[70, 140, 210].map((x, i) => (
            <g key={x} transform={`translate(${x} ${120 + i * 30})`}>
              <circle r="9" fill="#7a4a2a" />
              <path d="M-6 10h12l4 28h-20z" fill={i === 1 ? c : "#1758c2"} />
              <path d="M-4 38l-10 18M4 38l12 14" stroke="#26324a" strokeWidth="5" strokeLinecap="round" />
            </g>
          ))}
          <circle cx="250" cy="60" r="26" fill="#ffd166" />
        </>
      )}
      {scene === "lab" && (
        <>
          <rect y="210" width="300" height="90" fill="#13459b" />
          <path d="M120 80h30v50l40 80h-110l40-80z" fill={c} opacity=".85" />
          <path d="M115 80h40" stroke="#fff" strokeWidth="6" />
          <circle cx="140" cy="180" r="8" fill="#fff" opacity=".7" />
          <circle cx="155" cy="160" r="5" fill="#fff" opacity=".6" />
          <rect x="210" y="120" width="14" height="90" rx="7" fill={b} />
          <rect x="235" y="140" width="14" height="70" rx="7" fill="#ffd166" />
          <circle cx="60" cy="150" r="30" fill="none" stroke={b} strokeWidth="4" />
          <circle cx="60" cy="150" r="8" fill={b} />
        </>
      )}
      {scene === "building" && (
        <>
          <rect y="230" width="300" height="70" fill="#9bd28a" />
          <rect x="40" y="110" width="220" height="120" fill={b} />
          <rect x="40" y="110" width="220" height="14" fill="#133b7c" />
          <path d="M115 110l35-34 35 34z" fill="#13459b" />
          <rect x="130" y="124" width="40" height="106" fill={c} />
          {[55, 90, 195, 230].map((x) => [140, 180].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="22" height="22" rx="3" fill="#84b9fb" />))}
        </>
      )}
      {scene === "sea" && (
        <>
          <rect width="300" height="160" fill="#f7a35a" />
          <circle cx="150" cy="160" r="46" fill={b} />
          <rect y="160" width="300" height="140" fill={a} />
          {[180, 210, 240, 270].map((y) => (
            <path key={y} d={`M0 ${y}c25-8 50-8 75 0s50 8 75 0 50-8 75 0 50 8 75 0`} stroke="#b6d6ff" strokeWidth="2" fill="none" opacity=".6" />
          ))}
          <path d="M200 160c6-8 30-10 44-4l10 4z" fill="#3b2a4a" />
          <rect x="214" y="138" width="20" height="16" fill="#3b2a4a" />
        </>
      )}
      {scene === "books" && (
        <>
          {[0, 1, 2].map((row) => (
            <g key={row} transform={`translate(30 ${50 + row * 80})`}>
              <rect y="62" width="240" height="8" fill="#6b4a2b" />
              {Array.from({ length: 11 }).map((_, i) => (
                <rect key={i} x={i * 22} y={8 + ((i * 7) % 14)} width="18" height={54 - ((i * 7) % 14)} rx="2" fill={[b, c, "#1f7a4d", "#f6c544"][(i + row) % 4]} />
              ))}
            </g>
          ))}
        </>
      )}
      {scene === "flag" && (
        <>
          <path d="M150 50v230" stroke="#5b6b85" strokeWidth="5" />
          <rect x="152" y="55" width="90" height="20" fill={b} />
          <rect x="152" y="75" width="90" height="20" fill="#fff" />
          <rect x="152" y="95" width="90" height="20" fill={c} />
          <circle cx="197" cy="85" r="7" fill="none" stroke="#13459b" strokeWidth="2" />
          <rect y="260" width="300" height="40" fill="#9bd28a" />
          {[40, 75, 225, 260].map((x) => (
            <g key={x}>
              <circle cx={x} cy="218" r="8" fill="#7a4a2a" />
              <rect x={x - 7} y="227" width="14" height="33" rx="5" fill="#fff" />
            </g>
          ))}
        </>
      )}
      {scene === "trophy" && (
        <>
          <circle cx="150" cy="140" r="100" fill="#13459b" />
          <path d="M110 80h80v40a40 40 0 0 1-80 0z" fill={b} />
          <path d="M110 90H85a25 25 0 0 0 25 35M190 90h25a25 25 0 0 1-25 35" stroke={b} strokeWidth="8" fill="none" />
          <rect x="140" y="158" width="20" height="30" fill={b} />
          <rect x="115" y="188" width="70" height="18" rx="4" fill="#e9ac1d" />
          {[60, 240, 80, 220].map((x, i) => (
            <path key={i} d={`M${x} ${60 + i * 20}l4 10 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z`} fill={c} />
          ))}
        </>
      )}
      {scene === "art" && (
        <>
          <rect x="60" y="50" width="180" height="140" fill="#fff" stroke="#6b4a2b" strokeWidth="6" />
          <circle cx="120" cy="110" r="24" fill={b} />
          <path d="M80 180l50-50 40 40 30-30 40 40z" fill={c} opacity=".8" />
          <path d="M150 190l-40 90M150 190l40 90M150 190v90" stroke="#6b4a2b" strokeWidth="6" />
          {[b, c, "#f6c544", "#1f7a4d"].map((col, i) => (
            <circle key={i} cx={50 + i * 22} cy="250" r="9" fill={col} />
          ))}
        </>
      )}
      {scene === "bus" && (
        <>
          <rect y="220" width="300" height="80" fill="#5b6b85" />
          <path d="M0 255h300" stroke="#fff" strokeWidth="4" strokeDasharray="20 16" />
          <rect x="40" y="120" width="220" height="90" rx="14" fill={b} />
          {[60, 105, 150, 195].map((x) => (
            <rect key={x} x={x} y="135" width="35" height="30" rx="4" fill="#d9eaff" />
          ))}
          <rect x="40" y="178" width="220" height="8" fill={c} />
          <circle cx="90" cy="214" r="16" fill="#26324a" />
          <circle cx="210" cy="214" r="16" fill="#26324a" />
          <text x="150" y="200" textAnchor="middle" fontSize="13" fontWeight="700" fill={c} fontFamily="sans-serif">SCHOOL BUS</text>
        </>
      )}
    </svg>
  );
}
