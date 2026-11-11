import type { IllustrationKind } from "@/types";

const GOLD = "#D4AF37";
const WARM = "#F2B84B";
const LIGHT = "#E7C46A";

const palettes = [
  { top: "#1b1d26", bottom: "#0b0b0d", glow: "#F2B84B" },
  { top: "#241e17", bottom: "#0b0a08", glow: "#E7C46A" },
  { top: "#1a2029", bottom: "#090a0c", glow: "#D4AF37" },
];

type SceneProps = { v: number };

function Facade({ v }: SceneProps) {
  const lit = (i: number, j: number) => (i * 7 + j * 3 + v * 5) % 4 !== 0;
  return (
    <g>
      <rect x="0" y="470" width="800" height="130" fill="#0a0a0a" />
      <path d="M0 470h800" stroke={GOLD} strokeOpacity=".6" />
      <rect x="150" y="150" width="260" height="320" fill="#26272c" stroke="#3a3b42" />
      <rect x="400" y="230" width="250" height="240" fill="#1f2025" stroke="#3a3b42" />
      <rect x="130" y="138" width="300" height="16" fill="#34353c" />
      <rect x="390" y="218" width="270" height="14" fill="#34353c" />
      {Array.from({ length: 4 }).map((_, i) =>
        Array.from({ length: 5 }).map((__, j) => (
          <rect
            key={`a${i}${j}`}
            x={170 + j * 48}
            y={175 + i * 72}
            width="34"
            height="52"
            fill={lit(i, j) ? WARM : "#12141a"}
            opacity={lit(i, j) ? 0.85 : 1}
          />
        ))
      )}
      {Array.from({ length: 3 }).map((_, i) =>
        Array.from({ length: 4 }).map((__, j) => (
          <rect key={`b${i}${j}`} x={420 + j * 56} y={255 + i * 66} width="40" height="46" fill={lit(j, i + 2) ? LIGHT : "#12141a"} opacity=".8" />
        ))
      )}
      <rect x="90" y="300" width="60" height="170" fill="#1c1d22" />
      <path d="M60 470h560" stroke={WARM} strokeOpacity=".5" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={90 + i * 150} cy="500" r="3" fill={WARM} />
      ))}
    </g>
  );
}

function Interior({ v }: SceneProps) {
  return (
    <g>
      <rect x="0" y="0" width="800" height="420" fill="#17171b" />
      <path d="M0 420L120 340h560l120 80z" fill="#1d1d22" opacity=".9" />
      <rect x="0" y="420" width="800" height="180" fill="#101012" />
      <rect x="120" y="110" width="300" height="230" fill="#0e1118" stroke={GOLD} strokeOpacity=".5" />
      <path d="M120 230h300M270 110v230" stroke={GOLD} strokeOpacity=".4" />
      <path d="M130 330l60-70 40 40 50-60 70 80z" fill="#1a2231" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <line x1={520 + i * 70} y1="0" x2={520 + i * 70} y2={90 + i * 15 + v * 8} stroke={GOLD} strokeOpacity=".7" />
          <path d={`M${500 + i * 70} ${110 + i * 15 + v * 8}h40l-6-20h-28z`} fill={WARM} opacity=".9" />
          <ellipse cx={520 + i * 70} cy={120 + i * 15 + v * 8} rx="40" ry="26" fill={WARM} opacity=".08" />
        </g>
      ))}
      <rect x="470" y="330" width="260" height="70" rx="10" fill={v % 2 ? "#3a2f1d" : "#2a2b31"} />
      <rect x="455" y="320" width="40" height="95" rx="10" fill={v % 2 ? "#4a3b22" : "#33343b"} />
      <rect x="705" y="320" width="40" height="95" rx="10" fill={v % 2 ? "#4a3b22" : "#33343b"} />
      <rect x="500" y="300" width="80" height="45" rx="8" fill="#3b3c44" />
      <rect x="620" y="300" width="80" height="45" rx="8" fill="#3b3c44" />
      <ellipse cx="520" cy="500" rx="260" ry="46" fill="#1a1a1e" stroke={GOLD} strokeOpacity=".35" />
      <rect x="60" y="360" width="10" height="130" fill={GOLD} opacity=".8" />
      <circle cx="65" cy="350" r="22" fill={WARM} opacity=".85" />
    </g>
  );
}

function Landscape({ v }: SceneProps) {
  const trees = [90, 210, 640, 730, 330 + v * 40];
  return (
    <g>
      <circle cx={v ? 620 : 180} cy="150" r="46" fill={WARM} opacity=".28" />
      <path d="M0 330C140 270 300 300 430 320s250-50 370-20v300H0z" fill="#10151a" />
      <path d="M0 400C160 350 320 390 470 380s230-20 330 10v210H0z" fill="#0f1713" />
      <path d="M0 470C200 440 340 480 520 462s210 10 280 0v140H0z" fill="#0c120e" />
      <path d="M300 600C340 520 420 500 480 470s150-40 230-70" stroke={LIGHT} strokeWidth="26" strokeOpacity=".35" fill="none" strokeLinecap="round" />
      <path d="M300 600C340 520 420 500 480 470s150-40 230-70" stroke={GOLD} strokeWidth="1.5" fill="none" strokeDasharray="6 8" />
      {trees.map((x, i) => (
        <g key={i}>
          <rect x={x - 4} y={360 + (i % 2) * 40} width="8" height={70} fill="#2a2118" />
          <circle cx={x} cy={340 + (i % 2) * 40} r={44 - (i % 3) * 6} fill="#17331f" />
          <circle cx={x - 14} cy={350 + (i % 2) * 40} r="28" fill="#1d4228" opacity=".8" />
        </g>
      ))}
      {[250, 480, 560].map((x, i) => (
        <g key={x}>
          <line x1={x} y1="440" x2={x} y2="500" stroke={GOLD} />
          <circle cx={x} cy="436" r="7" fill={WARM} />
          <circle cx={x} cy="436" r="22" fill={WARM} opacity=".12" />
          <circle cx={x + i} cy="520" r="0" />
        </g>
      ))}
      <rect x="560" y="260" width="150" height="10" fill="#2e2e33" />
      {[570, 640, 700].map((x) => (
        <rect key={x} x={x} y="270" width="6" height="70" fill="#2e2e33" />
      ))}
    </g>
  );
}

function Construction({ v }: SceneProps) {
  return (
    <g>
      <rect x="0" y="500" width="800" height="100" fill="#0b0b0b" />
      <path d="M0 500h800" stroke={GOLD} strokeOpacity=".5" />
      {[0, 1, 2, 3, 4].map((f) => (
        <g key={f}>
          <rect x="190" y={440 - f * 70} width="330" height="10" fill="#35363d" />
          {[0, 1, 2, 3].map((c) => (
            <rect key={c} x={190 + c * 106} y={380 - f * 70} width="10" height="60" fill="#44454d" />
          ))}
        </g>
      ))}
      {Array.from({ length: 5 - v }).map((_, i) => (
        <path key={i} d={`M190 ${440 - i * 70}l106 -70M296 ${440 - i * 70}l106 -70`} stroke={GOLD} strokeOpacity=".35" />
      ))}
      <g stroke={WARM} strokeWidth="3" fill="none">
        <path d="M640 500V70M640 70h-220M640 70h110M640 70l-60 -40h-80z" />
        <path d="M640 110l-40 -40M640 110l40 -40" strokeWidth="1.5" />
        <path d="M440 70v90" strokeWidth="1.2" />
      </g>
      <rect x="425" y="160" width="30" height="24" fill={LIGHT} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path key={i} d={`M${640 - 8} ${130 + i * 62}h16M${640 - 8} ${130 + i * 62}l16 31M${640 + 8} ${130 + i * 62}l-16 31`} stroke={WARM} strokeWidth="1.2" />
      ))}
      <rect x="560" y="470" width="70" height="30" fill="#33343b" />
      <circle cx="575" cy="502" r="7" fill="#111" stroke={GOLD} />
      <circle cx="615" cy="502" r="7" fill="#111" stroke={GOLD} />
    </g>
  );
}

function Mechanical({ v }: SceneProps) {
  return (
    <g>
      <g stroke={GOLD} strokeOpacity=".08">
        {Array.from({ length: 17 }).map((_, i) => (
          <path key={i} d={`M${i * 50} 0V600M0 ${i * 40}H800`} />
        ))}
      </g>
      <g fill="none" stroke={WARM} strokeWidth="2">
        <rect x="60" y="120" width="500" height="46" />
        <rect x="320" y="166" width="46" height="260" />
        <rect x="150" y="380" width={v ? 420 : 340} height="46" />
        <rect x="560" y="120" width="170" height="30" />
      </g>
      <g stroke={LIGHT} strokeOpacity=".5">
        {[110, 190, 270, 440].map((x) => (
          <path key={x} d={`M${x} 120v46M${x + 10} 120v46`} />
        ))}
      </g>
      {[150, 300, 480, 640].map((x, i) => (
        <g key={x}>
          <rect x={x - 18} y={i % 2 ? 94 : 168} width="36" height="26" fill="none" stroke={GOLD} />
          <path d={`M${x - 18} ${i % 2 ? 94 : 168}l36 26M${x + 18} ${i % 2 ? 94 : 168}l-36 26`} stroke={GOLD} strokeOpacity=".6" />
        </g>
      ))}
      <g transform="translate(600 440)">
        <circle r="62" fill="none" stroke={WARM} strokeWidth="2" />
        <circle r="10" fill={WARM} />
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} d="M0 0c20-10 40-30 30-52c-24 6-34 26-30 52z" fill={GOLD} opacity=".55" transform={`rotate(${a})`} />
        ))}
      </g>
      <g stroke={LIGHT} strokeWidth="1.2" fill="none">
        <path d="M60 500h500M60 490v20M560 490v20" />
        <path d="M90 560h120l12 -12" />
      </g>
      <text x="270" y="528" fill={LIGHT} fontSize="16" fontFamily="monospace" textAnchor="middle">
        SUPPLY DUCT 450 x 250
      </text>
    </g>
  );
}

function Drawing({ v }: SceneProps) {
  return (
    <g>
      <g stroke={GOLD} strokeOpacity=".07">
        {Array.from({ length: 17 }).map((_, i) => (
          <path key={i} d={`M${i * 50} 0V600M0 ${i * 40}H800`} />
        ))}
      </g>
      <g fill="none" stroke="#f5f5f2" strokeWidth="5" strokeLinejoin="round">
        <path d={`M120 110h${v === 1 ? 560 : 520}v360H120z`} />
        <path d="M120 290h260M380 110v260M380 370h300M560 290v180" strokeWidth="3.5" />
      </g>
      <g fill="none" stroke={WARM} strokeWidth="1.6">
        <path d="M200 290a50 50 0 0 1 50 -50" />
        <path d="M250 240v50M200 290h50" strokeOpacity=".4" />
        <path d="M440 370a50 50 0 0 0 50 50" />
        <path d="M440 420h50" strokeOpacity=".4" />
      </g>
      <g stroke={WARM} strokeWidth="6">
        <path d="M290 110h60M470 470h70M120 190v50" />
      </g>
      <g stroke={LIGHT} strokeWidth="1.2" fill="none">
        <path d="M120 80h520M120 70v20M640 70v20" />
        <path d="M90 110v360M80 110h20M80 470h20" />
        <path d="M120 520h260M120 510v20M380 510v20" />
      </g>
      <g fill={LIGHT} fontSize="14" fontFamily="monospace" textAnchor="middle">
        <text x="380" y="68">{v === 1 ? "12 400" : "11 200"}</text>
        <text x="250" y="545">4 800</text>
        <text x="256" y="205">LIVING</text>
        <text x="520" y="215">KITCHEN</text>
        <text x="256" y="420">BEDROOM</text>
        <text x="620" y="400">BATH</text>
      </g>
      <g fill="none" stroke={GOLD} strokeOpacity=".6">
        <rect x="560" y="500" width="160" height="60" />
        <path d="M560 530h160" />
      </g>
    </g>
  );
}

function Render({ v }: SceneProps) {
  const h = v ? 220 : 280;
  return (
    <g>
      <g stroke={GOLD} strokeOpacity=".08">
        {Array.from({ length: 17 }).map((_, i) => (
          <path key={i} d={`M${i * 50} 0V600M0 ${i * 40}H800`} />
        ))}
      </g>
      <g fill="none" stroke={WARM} strokeWidth="2" strokeLinejoin="round">
        <path d={`M250 430l150 -80l150 80l-150 80z`} />
        <path d={`M250 430v-${h}l150 -80v${h}`} />
        <path d={`M550 430v-${h}l-150 -80`} />
        <path d={`M250 ${430 - h}l150 80l150 -80`} />
        <path d={`M400 510v-${h}`} />
        <path d={`M400 350v-${h}`} strokeOpacity=".35" strokeDasharray="5 6" />
      </g>
      <g stroke={LIGHT} strokeOpacity=".55" fill="none">
        {Array.from({ length: Math.floor(h / 44) }).map((_, i) => (
          <path key={i} d={`M250 ${430 - (i + 1) * 44}l150 80l150 -80`} />
        ))}
      </g>
      <path d={`M400 510v-${h}l150 -80v${h}z`} fill={WARM} opacity=".08" />
      <path d={`M250 430v-${h}l150 80v${h}z`} fill={GOLD} opacity=".12" />
      <ellipse cx="400" cy="520" rx="260" ry="44" fill="none" stroke={GOLD} strokeOpacity=".3" strokeDasharray="4 8" />
    </g>
  );
}

const scenes: Record<IllustrationKind, (p: SceneProps) => React.ReactNode> = {
  facade: Facade,
  interior: Interior,
  landscape: Landscape,
  construction: Construction,
  mechanical: Mechanical,
  drawing: Drawing,
  render: Render,
};

export function Illustration({ kind, variant = 0, alt, className }: { kind: IllustrationKind; variant?: number; alt: string; className?: string }) {
  const p = palettes[variant % palettes.length];
  const id = `ill-${kind}-${variant}`;
  const Scene = scenes[kind];
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} className={className}>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.top} />
          <stop offset="1" stopColor={p.bottom} />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx=".75" cy=".25" r=".7">
          <stop offset="0" stopColor={p.glow} stopOpacity=".28" />
          <stop offset="1" stopColor={p.glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${id}-bg)`} />
      <rect width="800" height="600" fill={`url(#${id}-glow)`} />
      <Scene v={variant} />
    </svg>
  );
}
