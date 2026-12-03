import { useId } from "react";
import { TrendingUp } from "lucide-react";

// Illustrative figures for the hero graphic, labelled as a sample on screen.
const kpis = [
  { label: "Leads", value: "312", change: "+48%" },
  { label: "Calls", value: "186", change: "+37%" },
  { label: "Conversions", value: "94", change: "+52%" },
  { label: "Traffic", value: "8.4k", change: "+61%" },
];

// Weekly leads over 12 weeks, scaled into a 300x90 box.
const points = [18, 22, 20, 27, 31, 29, 36, 41, 39, 47, 53, 58];
const max = 60;
const path = points
  .map((v, i) => `${i === 0 ? "M" : "L"}${(i * 300) / (points.length - 1)},${90 - (v / max) * 90}`)
  .join(" ");

export function HeroDashboard({ hidden = false }: { hidden?: boolean }) {
  const gradientId = useId(); // unique per copy: a display:none copy would otherwise own the shared id
  return (
    <div
      aria-hidden={hidden || undefined}
      className={`w-full max-w-md mx-auto rounded-3xl border border-indigo-200/70 bg-white/85 backdrop-blur-md shadow-2xl shadow-indigo-500/15 p-5 md:p-6 text-left ${hidden ? "invisible" : ""}`}
    >
      <div className="mb-5">
        <div>
          <p className="text-gray-900 text-sm" style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}>
            CLIENT GROWTH DASHBOARD
          </p>
          <p className="text-gray-500 text-xs">Last 90 days</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl border border-gray-100 bg-white p-3">
            <p className="text-gray-500 text-xs mb-1">{k.label}</p>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-gray-900 text-2xl" style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}>
                {k.value}
              </span>
              <span className="text-emerald-700 text-xs font-semibold">{k.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-3 mb-4">
        <p className="text-gray-500 text-xs mb-2">Leads per week</p>
        <svg viewBox="0 0 300 90" preserveAspectRatio="none" className="w-full h-20" role="img" aria-label="Leads per week rising over 12 weeks">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${path} L300,90 L0,90 Z`} fill={`url(#${gradientId})`} />
          <path d={path} fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-4 text-white">
        <div>
          <p className="text-white/80 text-xs">Return on ad spend (ROI)</p>
          <p className="text-3xl" style={{ fontFamily: "Oswald, sans-serif", fontWeight: 700 }}>4.2x</p>
        </div>
        <TrendingUp className="w-8 h-8 text-white/90" />
      </div>

      <p className="text-gray-400 text-[11px] mt-3 text-center">Sample dashboard for illustration</p>
    </div>
  );
}
