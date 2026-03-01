"use client";

import { useState } from "react";
import { Concept } from "@/lib/mockData";
import { calculatePriorityScore } from "@/lib/learningModel";
import ExplanationDrawer from "./ExplanationDrawer";
import PracticeModal from "./PracticeModal";

interface FocusPanelProps {
  concepts: Concept[];
  reflections: Record<string, string>;
  onReflectionChange: (id: string, text: string) => void;
  onUpdateConcept: (id: string, updates: Partial<Concept>) => void;
  onShowToast: (message: string, type: "success" | "info" | "warning") => void;
}

function getPriorityBadge(score: number): {
  label: string;
  className: string;
} {
  if (score >= 0.7)
    return {
      label: "Critical",
      className: "bg-rose-100 text-rose-700 border border-rose-200",
    };
  if (score >= 0.5)
    return {
      label: "High",
      className: "bg-amber-100 text-amber-700 border border-amber-200",
    };
  return {
    label: "Medium",
    className: "bg-blue-100 text-blue-700 border border-blue-200",
  };
}

function PriorityRing({ score }: { score: number }) {
  const pct = Math.round(score * 100);
  const radius = 18;
  const circ = 2 * Math.PI * radius;
  const dash = (pct / 100) * circ;

  return (
    <div className="relative w-12 h-12 shrink-0">
      <svg viewBox="0 0 44 44" className="w-full h-full -rotate-90">
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#f3f4f6"
          strokeWidth="4"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke={
            score >= 0.7 ? "#f43f5e" : score >= 0.5 ? "#f59e0b" : "#6366f1"
          }
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-700">
        {pct}
      </span>
    </div>
  );
}

export default function FocusPanel({
  concepts,
  reflections,
  onReflectionChange,
  onUpdateConcept,
  onShowToast,
}: FocusPanelProps) {
  const [drawerConcept, setDrawerConcept] = useState<Concept | null>(null);
  const [practiceConceptId, setPracticeConceptId] = useState<string | null>(
    null
  );

  const sorted = [...concepts]
    .map((c) => ({ concept: c, score: calculatePriorityScore(c) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const practiceConceptObj =
    concepts.find((c) => c.id === practiceConceptId) ?? null;

  const handlePracticeComplete = (
    conceptId: string,
    newMastery: number,
    newVolatility: number,
    correctCount: number
  ) => {
    onUpdateConcept(conceptId, {
      mastery: newMastery,
      volatilityScore: newVolatility,
    });
    const msg =
      correctCount === 3
        ? `🎉 Perfect! Mastery +5 for ${concepts.find((c) => c.id === conceptId)?.name}`
        : correctCount === 2
        ? `👍 Good work! Mastery +2`
        : `📚 Keep studying — mastery -3`;
    onShowToast(msg, correctCount >= 2 ? "success" : "warning");
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-gray-900">Focus Now</h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Top 3 concepts requiring your attention
          </p>
        </div>

        <div className="space-y-3">
          {sorted.map(({ concept, score }, index) => {
            const badge = getPriorityBadge(score);
            return (
              <div
                key={concept.id}
                className="p-3.5 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 shrink-0">
                    {index + 1}
                  </div>

                  <PriorityRing score={score} />

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">
                      {concept.name}
                    </p>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${badge.className}`}
                    >
                      {badge.label} Priority
                    </span>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => setDrawerConcept(concept)}
                      className="text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1.5 rounded-xl transition-colors active:scale-95"
                    >
                      Why?
                    </button>
                    <button
                      onClick={() => setPracticeConceptId(concept.id)}
                      className="text-xs font-semibold text-violet-600 bg-violet-50 hover:bg-violet-100 px-2.5 py-1.5 rounded-xl transition-colors active:scale-95"
                    >
                      Practice
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <p className="text-xs text-gray-400 text-center">
            Priority score combines mastery, decay, volatility &amp; error rate
          </p>
        </div>
      </div>

      <ExplanationDrawer
        concept={drawerConcept}
        onClose={() => setDrawerConcept(null)}
        reflection={drawerConcept ? (reflections[drawerConcept.id] ?? "") : ""}
        onReflectionChange={(text) => {
          if (drawerConcept) onReflectionChange(drawerConcept.id, text);
        }}
      />

      <PracticeModal
        concept={practiceConceptObj}
        onClose={() => setPracticeConceptId(null)}
        onComplete={handlePracticeComplete}
      />
    </>
  );
}
