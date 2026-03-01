"use client";

import { WeeklyScore } from "@/lib/mockData";
import { TrendLabel } from "@/lib/learningModel";

interface TrendChartProps {
  scores: WeeklyScore[];
  trendLabel: TrendLabel;
}

const trendConfig = {
  Improving: {
    badge: "bg-emerald-100 text-emerald-700 border border-emerald-200",
    icon: "↑",
    description: "Your performance is trending upward",
  },
  Stable: {
    badge: "bg-blue-100 text-blue-700 border border-blue-200",
    icon: "→",
    description: "Your performance is relatively consistent",
  },
  Declining: {
    badge: "bg-rose-100 text-rose-700 border border-rose-200",
    icon: "↓",
    description: "Your recent scores are lower than earlier",
  },
};

export default function TrendChart({ scores, trendLabel }: TrendChartProps) {
  const config = trendConfig[trendLabel];
  const maxScore = 100;
  const chartHeight = 100;
  const chartWidth = 240;
  const padding = { top: 8, bottom: 24, left: 0, right: 0 };
  const innerH = chartHeight - padding.top - padding.bottom;
  const innerW = chartWidth - padding.left - padding.right;
  const n = scores.length;
  const stepX = innerW / (n - 1);

  const toY = (score: number) =>
    padding.top + innerH - (score / maxScore) * innerH;

  const points = scores.map((s, i) => ({
    x: padding.left + i * stepX,
    y: toY(s.score),
    score: s.score,
    week: s.week,
  }));

  const pathD =
    "M " +
    points
      .map((p, i) => {
        if (i === 0) return `${p.x},${p.y}`;
        const prev = points[i - 1];
        const cpx = (prev.x + p.x) / 2;
        return `C ${cpx},${prev.y} ${cpx},${p.y} ${p.x},${p.y}`;
      })
      .join(" ");

  const areaD =
    pathD +
    ` L ${points[n - 1].x},${chartHeight - padding.bottom} L ${points[0].x},${chartHeight - padding.bottom} Z`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            6-Week Trend
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            {config.description}
          </p>
        </div>
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${config.badge}`}
        >
          <span>{config.icon}</span>
          {trendLabel}
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full"
          style={{ minWidth: "200px", height: "100px" }}
        >
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Horizontal grid lines */}
          {[25, 50, 75].map((val) => (
            <line
              key={val}
              x1={padding.left}
              x2={chartWidth - padding.right}
              y1={toY(val)}
              y2={toY(val)}
              stroke="#f3f4f6"
              strokeWidth="1"
            />
          ))}

          {/* Area fill */}
          <path d={areaD} fill="url(#chartGrad)" />

          {/* Line */}
          <path
            d={pathD}
            fill="none"
            stroke="#6366f1"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data points */}
          {points.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="3.5" fill="#6366f1" />
              <circle cx={p.x} cy={p.y} r="2" fill="white" />
            </g>
          ))}

          {/* X-axis labels */}
          {points.map((p, i) => (
            <text
              key={i}
              x={p.x}
              y={chartHeight - 4}
              textAnchor="middle"
              fontSize="7"
              fill="#9ca3af"
            >
              {p.week.replace("Week ", "W")}
            </text>
          ))}
        </svg>
      </div>

      <div className="flex items-center justify-between mt-2 pt-3 border-t border-gray-100">
        {scores.map((s, i) => (
          <div key={i} className="text-center">
            <p
              className={`text-xs font-bold ${
                i === scores.length - 1
                  ? "text-indigo-600"
                  : "text-gray-500"
              }`}
            >
              {s.score}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
