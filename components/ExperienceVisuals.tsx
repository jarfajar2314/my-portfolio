/**
 * ExperienceVisuals — one looping SVG animation per work-history entry (SMIL, no JS):
 * pipeline (SPC engineer), orbit (Bangkit mentor), server rack (Len backend),
 * signal tower (INTI intern), code editor (UPI assistant). Keyed by experience id.
 * Used by components/ExperienceStage.tsx.
 */
import React from "react";

const ACC = "text-accent";
const SUB = "text-ink-subtle";

function Svg({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={label} className="h-full w-full">
      {children}
    </svg>
  );
}

/** Data pipeline: sources → ETL core → live dashboard. */
function Pipeline() {
  return (
    <Svg label="Animated data pipeline from databases through ETL to a dashboard">
      <g className={SUB} stroke="currentColor" fill="none" strokeWidth="1.5">
        <rect x="14" y="40" width="58" height="42" rx="8" />
        <rect x="14" y="118" width="58" height="42" rx="8" />
        <path d="M72 61 C100 61 100 100 126 100" strokeDasharray="4 5">
          <animate attributeName="stroke-dashoffset" from="0" to="-18" dur="1.2s" repeatCount="indefinite" />
        </path>
        <path d="M72 139 C100 139 100 100 126 100" strokeDasharray="4 5">
          <animate attributeName="stroke-dashoffset" from="0" to="-18" dur="1.2s" repeatCount="indefinite" />
        </path>
        <path d="M182 100 L222 100" strokeDasharray="4 5">
          <animate attributeName="stroke-dashoffset" from="0" to="-18" dur="1.2s" repeatCount="indefinite" />
        </path>
      </g>
      <g className={ACC} fill="currentColor">
        <circle r="3.5">
          <animateMotion dur="2s" repeatCount="indefinite" path="M72 61 C100 61 100 100 126 100" />
        </circle>
        <circle r="3.5">
          <animateMotion dur="2s" begin="0.7s" repeatCount="indefinite" path="M72 139 C100 139 100 100 126 100" />
        </circle>
        <circle r="3.5">
          <animateMotion dur="1.2s" repeatCount="indefinite" path="M182 100 L222 100" />
        </circle>
      </g>
      <g className={SUB} fill="currentColor" fontSize="10" fontFamily="monospace" textAnchor="middle">
        <text x="43" y="65">SQL</text>
        <text x="43" y="143">XLSX</text>
      </g>
      {/* ETL core */}
      <g className={ACC} stroke="currentColor" fill="none" strokeWidth="1.8">
        <rect x="126" y="72" width="56" height="56" rx="12" />
        <rect x="140" y="86" width="28" height="28" rx="6">
          <animateTransform attributeName="transform" type="rotate" from="0 154 100" to="360 154 100" dur="6s" repeatCount="indefinite" />
        </rect>
      </g>
      {/* Dashboard */}
      <g className={SUB} stroke="currentColor" fill="none" strokeWidth="1.5">
        <rect x="222" y="40" width="84" height="120" rx="8" />
      </g>
      <g className={ACC} fill="currentColor">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={234 + i * 17} y="140" width="10" height="10" rx="2">
            <animate attributeName="height" values="12;62;28;50;12" dur={`${(2.4 + i * 0.35).toFixed(2)}s`} repeatCount="indefinite" />
            <animate attributeName="y" values="148;98;132;110;148" dur={`${(2.4 + i * 0.35).toFixed(2)}s`} repeatCount="indefinite" />
          </rect>
        ))}
      </g>
    </Svg>
  );
}

/** Mentor hub with students orbiting. */
function Orbit() {
  const nodes = [0, 60, 120, 180, 240, 300];
  return (
    <Svg label="Animated mentor hub with learners orbiting a cloud">
      <g className={SUB} stroke="currentColor" fill="none" strokeWidth="1" strokeDasharray="2 5">
        <circle cx="160" cy="100" r="62" />
        <circle cx="160" cy="100" r="86" />
      </g>
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0 160 100" to="360 160 100" dur="22s" repeatCount="indefinite" />
        {nodes.map((a) => {
          const x = (160 + 62 * Math.cos((a * Math.PI) / 180)).toFixed(2);
          const y = (100 + 62 * Math.sin((a * Math.PI) / 180)).toFixed(2);
          return (
            <g key={a}>
              <line x1="160" y1="100" x2={x} y2={y} className={SUB} stroke="currentColor" strokeWidth="1" opacity="0.5" />
              <circle cx={x} cy={y} r="6" className={ACC} fill="currentColor">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="2.4s" begin={`${a / 100}s`} repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}
      </g>
      <g className={ACC}>
        <circle cx="160" cy="100" r="26" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="160" cy="100" r="26" fill="none" stroke="currentColor" strokeWidth="1.5">
          <animate attributeName="r" values="26;48" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;0" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <text x="160" y="104" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="currentColor">GCP</text>
      </g>
    </Svg>
  );
}

/** Request flowing through server racks to a database. */
function Rack() {
  return (
    <Svg label="Animated requests flowing through server racks to a database">
      <g className={SUB} stroke="currentColor" fill="none" strokeWidth="1.5">
        <circle cx="30" cy="100" r="10" />
        <path d="M40 100 L112 100" strokeDasharray="4 5">
          <animate attributeName="stroke-dashoffset" from="0" to="-18" dur="1.1s" repeatCount="indefinite" />
        </path>
        {[44, 88, 132].map((y) => (
          <rect key={y} x="112" y={y} width="104" height="26" rx="6" />
        ))}
        <path d="M216 100 L262 100" strokeDasharray="4 5">
          <animate attributeName="stroke-dashoffset" from="0" to="-18" dur="1.1s" repeatCount="indefinite" />
        </path>
        <ellipse cx="284" cy="84" rx="22" ry="8" />
        <path d="M262 84 V122 C262 131 306 131 306 122 V84" />
      </g>
      <g className={ACC} fill="currentColor">
        {[44, 88, 132].map((y, i) => (
          <circle key={y} cx="200" cy={y + 13} r="3">
            <animate attributeName="opacity" values="1;0.15;1" dur="1.4s" begin={`${(i * 0.35).toFixed(2)}s`} repeatCount="indefinite" />
          </circle>
        ))}
        {[0, 1, 2].map((i) => (
          <circle key={i} r="3.5">
            <animateMotion dur="2.2s" begin={`${(i * 0.7).toFixed(2)}s`} repeatCount="indefinite" path="M40 100 L262 100" />
          </circle>
        ))}
        {[56, 100, 144].map((y) => (
          <rect key={y} x="124" y={y - 2} width="46" height="4" rx="2" opacity="0.35" />
        ))}
      </g>
    </Svg>
  );
}

/** Radiating signal tower. */
function Tower() {
  return (
    <Svg label="Animated signal waves radiating from a telecom tower">
      <g className={SUB} stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinejoin="round">
        <path d="M160 70 L132 176 M160 70 L188 176 M142 132 H178 M148 108 H172 M136 160 H184" />
        <path d="M20 176 H300" strokeWidth="1.2" />
      </g>
      <g className={ACC}>
        <circle cx="160" cy="62" r="6" fill="currentColor" />
        {[0, 0.9, 1.8].map((b) => (
          <circle key={b} cx="160" cy="62" r="10" fill="none" stroke="currentColor" strokeWidth="1.6">
            <animate attributeName="r" values="10;70" dur="2.7s" begin={`${b}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0" dur="2.7s" begin={`${b}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </g>
      <g className={SUB} fill="currentColor">
        {[44, 276].map((x) => (
          <rect key={x} x={x - 8} y="150" width="16" height="26" rx="3" opacity="0.6" />
        ))}
      </g>
    </Svg>
  );
}

/** Code editor typing lines. */
function Editor() {
  const widths = [150, 210, 110, 180, 90, 160];
  return (
    <Svg label="Animated code editor with lines being typed">
      <g className={SUB} stroke="currentColor" fill="none" strokeWidth="1.5">
        <rect x="30" y="24" width="260" height="152" rx="10" />
        <path d="M30 48 H290" />
      </g>
      <g className={SUB} fill="currentColor">
        <circle cx="46" cy="36" r="3" />
        <circle cx="58" cy="36" r="3" />
        <circle cx="70" cy="36" r="3" />
      </g>
      <g className={ACC} fill="currentColor">
        {widths.map((w, i) => (
          <rect key={i} x={i % 3 === 2 ? 62 : 46} y={62 + i * 18} height="6" rx="3" opacity={Number((0.85 - (i % 3) * 0.2).toFixed(2))}>
            <animate attributeName="width" values={`0;${w};${w};0`} keyTimes="0;0.45;0.85;1" dur="6s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
          </rect>
        ))}
        <rect x="46" y="62" width="2" height="8" opacity="0">
          <animate attributeName="opacity" values="1;0;1" dur="0.9s" repeatCount="indefinite" />
        </rect>
      </g>
    </Svg>
  );
}

export const experienceVisuals: Record<string, React.ReactNode> = {
  "spc-software-engineer": <Pipeline />,
  "bangkit-mentor": <Orbit />,
  "pt-len-backend": <Rack />,
  "pt-inti-intern": <Tower />,
  "upi-assistant": <Editor />,
};
