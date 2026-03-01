"use client";

import { Subject } from "@/lib/oLevelData";
import { ExamReadiness } from "@/lib/oLevelModel";

interface ExamReadinessCardProps {
  subject: Subject;
  readiness: ExamReadiness;
}

const readinessConfig = {
  "On Track": {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    badgeBg: "bg-emerald-100",
    badgeText: "text-emerald-700",
    ringColor: "#10b981",
    icon: "✅",
    strategy: "Maintain consistency. Focus on timed past-year practice and refine your weakest exam skills.",
  },
  "Needs Consolidation": {
    bg: "bg-amber-50",
    border: "border-amber-200",
    badgeBg: "bg-amber-100",
    badgeText: "text-amber-700",
    ringColor: "#f59e0b",
    icon: "⚠️",
    strategy: "Prioritise your 2–3 weakest topics this week. Drill worked examples, then test yourself with timed quizzes.",
  },
  "At Risk": {
    bg: "bg-rose-50",
    border: "border-rose-200",
    badgeBg: "bg-rose-100",
    badgeText: "text-rose-700",
    ringColor: "#f43f5e",
    icon: "🚨",
    strategy: "Urgent action needed. Return to fundamentals — re-read notes, watch worked examples, and do daily 30-min revision sessions.",
  },
};

function ReadinessRing({
  score,
  color,
}: {
  score: number;
  color: string;
}) {
  const r = 44;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  return (
    <div className="relative w-28 h-28 shrink-0">
      <svg viewBox="0 0 108 108" className="w-full h-full -rotate-90">
        <circle cx="54" cy="54" r={r} fill="none" stroke="#f3f4f6" strokeWidth="8" />
        <circle
          cx="54"
          cy="54"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          style={{ transition: "stroke-dasharray 0.6s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-gray-900">{score}</span>
        <span className="text-[10px] text-gray-400 font-medium -mt-0.5">/ 100</span>
      </div>
    </div>
  );
}

export default function ExamReadinessCard({
  subject,
  readiness,
}: ExamReadinessCardProps) {
  const cfg = readinessConfig[readiness.label];

  return (
    <div className={`rounded-2xl border p-5 ${cfg.bg} ${cfg.border}`}>
      <div className="flex items-start gap-4">
        <ReadinessRing score={readiness.score} color={cfg.ringColor} />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h2 className="text-base font-bold text-gray-900">Exam Readiness</h2>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${cfg.badgeBg} ${cfg.badgeText}`}
            >
              {cfg.icon} {readiness.label}
            </span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            {subject.shortName} · Based on mastery, exam skills &amp; consistency
          </p>

          {readiness.riskFactors.length > 0 && (
            <div className="mt-2.5 space-y-1">
              {readiness.riskFactors.map((rf, i) => (
                <div key={i} className="flex items-start gap-1.5 text-xs text-gray-600">
                  <span className="text-rose-400 mt-0.5 shrink-0">▸</span>
                  <span>{rf}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-black/10">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
          7-Day Strategy
        </p>
        <p className="text-xs text-gray-700 leading-relaxed">{cfg.strategy}</p>
      </div>
    </div>
  );
}
