"use client";

import { useEffect } from "react";
import { Concept } from "@/lib/mockData";
import {
  calculateDecayAdjustedMastery,
  generateRecommendationReason,
} from "@/lib/learningModel";
import ReflectionBox from "./ReflectionBox";

interface ExplanationDrawerProps {
  concept: Concept | null;
  onClose: () => void;
  reflection: string;
  onReflectionChange: (text: string) => void;
}

export default function ExplanationDrawer({
  concept,
  onClose,
  reflection,
  onReflectionChange,
}: ExplanationDrawerProps) {
  useEffect(() => {
    if (concept) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [concept]);

  if (!concept) return null;

  const adjusted = calculateDecayAdjustedMastery(concept);
  const incorrectRate = Math.round(
    (1 - concept.recentCorrect / concept.recentTotal) * 100
  );
  const reason = generateRecommendationReason(concept);
  const decayAmount =
    concept.lastActivityDaysAgo > 7
      ? Math.round((concept.lastActivityDaysAgo - 7) * 0.5)
      : 0;

  const metrics = [
    {
      label: "Adjusted Mastery",
      value: `${adjusted}%`,
      highlight: adjusted < 50,
    },
    {
      label: "Incorrect Rate",
      value: `${incorrectRate}%`,
      highlight: incorrectRate > 40,
    },
    {
      label: "Days Inactive",
      value: `${concept.lastActivityDaysAgo}d`,
      highlight: concept.lastActivityDaysAgo > 7,
    },
    {
      label: "Retention Decay",
      value: decayAmount > 0 ? `-${decayAmount}%` : "None",
      highlight: decayAmount > 0,
    },
    {
      label: "Volatility",
      value: `${Math.round(concept.volatilityScore * 100)}%`,
      highlight: concept.volatilityScore > 0.5,
    },
    {
      label: "Avg Time/Q",
      value: `${concept.avgTimeSeconds}s`,
      highlight: false,
    },
  ];

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-40 drawer-overlay"
        onClick={onClose}
      />
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl drawer-panel max-h-[90vh] overflow-y-auto">
        {/* Sticky header */}
        <div className="sticky top-0 bg-white rounded-t-3xl pt-4 pb-3 px-5 border-b border-gray-100">
          <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-indigo-500 uppercase tracking-wider mb-0.5">
                Why focus here?
              </p>
              <h3 className="text-lg font-bold text-gray-900">{concept.name}</h3>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {/* Recommendation */}
          <div className="bg-indigo-50 rounded-2xl p-4">
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-2">
              Analysis
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">{reason}</p>
          </div>

          {/* Key metrics */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
              Key Metrics
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className={`rounded-xl p-3 ${m.highlight ? "bg-rose-50 border border-rose-100" : "bg-gray-50"}`}
                >
                  <p className="text-xs text-gray-400 mb-1">{m.label}</p>
                  <p
                    className={`text-lg font-bold ${m.highlight ? "text-rose-600" : "text-gray-800"}`}
                  >
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Suggested action */}
          <div className="bg-amber-50 rounded-2xl p-4">
            <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-2">
              Suggested Action
            </p>
            <p className="text-sm text-gray-700">
              Spend at least <strong>20–30 minutes</strong> reviewing{" "}
              {concept.name} fundamentals. Focus on{" "}
              {incorrectRate > 40
                ? "worked examples and re-attempting practice problems"
                : "consolidating your existing knowledge with spaced repetition"}
              .
            </p>
          </div>

          {/* Reflection box */}
          <div className="bg-white border border-gray-200 rounded-2xl p-4">
            <ReflectionBox
              savedValue={reflection}
              onSave={onReflectionChange}
            />
          </div>

          <button
            onClick={onClose}
            className="w-full py-3.5 bg-indigo-600 text-white font-semibold rounded-2xl hover:bg-indigo-700 active:scale-[0.98] transition-all text-sm"
          >
            Got it
          </button>
        </div>
      </div>
    </>
  );
}
