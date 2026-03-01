"use client";

import { Concept } from "@/lib/mockData";
import {
  calculateDecayAdjustedMastery,
  getMasteryLabel,
  ConfidenceLevel,
} from "@/lib/learningModel";
import ConfidenceSelector from "./ConfidenceSelector";

interface MasteryCardProps {
  concept: Concept;
  confidence: ConfidenceLevel | undefined;
  onConfidenceChange: (level: ConfidenceLevel) => void;
  onReviewed: () => void;
}

const badgeStyles = {
  Strong: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  Moderate: "bg-amber-100 text-amber-700 border border-amber-200",
  Weak: "bg-rose-100 text-rose-700 border border-rose-200",
};

const progressColors = {
  Strong: "bg-emerald-500",
  Moderate: "bg-amber-400",
  Weak: "bg-rose-500",
};

export default function MasteryCard({
  concept,
  confidence,
  onConfidenceChange,
  onReviewed,
}: MasteryCardProps) {
  const adjusted = calculateDecayAdjustedMastery(concept);
  const label = getMasteryLabel(adjusted);
  const isDecaying = concept.lastActivityDaysAgo > 7;
  const decayAmount = isDecaying
    ? Math.round((concept.lastActivityDaysAgo - 7) * 0.5)
    : 0;
  const incorrectRate = Math.round(
    (1 - concept.recentCorrect / concept.recentTotal) * 100
  );
  const isReviewedToday = concept.lastActivityDaysAgo === 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
      {/* Title row */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-gray-900 text-sm leading-tight">
          {concept.name}
        </h3>
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${badgeStyles[label]}`}
        >
          {label}
        </span>
      </div>

      {/* Progress bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-gray-500">
          <span>Adjusted Mastery</span>
          <span className="font-semibold text-gray-800">{adjusted}%</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressColors[label]}`}
            style={{ width: `${adjusted}%` }}
          />
        </div>
        {isDecaying && (
          <p className="text-xs text-rose-500 flex items-center gap-1 mt-0.5">
            <span>↓</span>
            <span>
              -{decayAmount}% decay · {concept.lastActivityDaysAgo}d inactive
            </span>
          </p>
        )}
        {isReviewedToday && (
          <p className="text-xs text-emerald-600 flex items-center gap-1 mt-0.5">
            <span>✓</span>
            <span>Reviewed today</span>
          </p>
        )}
      </div>

      {/* Stats row */}
      <div className="flex gap-3">
        <div className="flex-1 bg-gray-50 rounded-xl p-2 text-center">
          <p className="text-xs text-gray-400 mb-0.5">Incorrect</p>
          <p
            className={`text-sm font-bold ${incorrectRate > 40 ? "text-rose-500" : "text-gray-700"}`}
          >
            {incorrectRate}%
          </p>
        </div>
        <div className="flex-1 bg-gray-50 rounded-xl p-2 text-center">
          <p className="text-xs text-gray-400 mb-0.5">Avg Time</p>
          <p className="text-sm font-bold text-gray-700">
            {concept.avgTimeSeconds}s
          </p>
        </div>
        <div className="flex-1 bg-gray-50 rounded-xl p-2 text-center">
          <p className="text-xs text-gray-400 mb-0.5">Volatility</p>
          <p
            className={`text-sm font-bold ${concept.volatilityScore > 0.5 ? "text-amber-500" : "text-gray-700"}`}
          >
            {Math.round(concept.volatilityScore * 100)}%
          </p>
        </div>
      </div>

      {/* Confidence selector */}
      <div className="border-t border-gray-100 pt-3">
        <ConfidenceSelector value={confidence} onChange={onConfidenceChange} />
      </div>

      {/* Reviewed today button */}
      <button
        onClick={onReviewed}
        disabled={isReviewedToday}
        className={`w-full text-xs font-semibold py-2 rounded-xl transition-all active:scale-98 ${
          isReviewedToday
            ? "bg-emerald-50 text-emerald-600 border border-emerald-200 cursor-default"
            : "bg-gray-50 text-gray-600 border border-gray-200 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200"
        }`}
      >
        {isReviewedToday ? "✓ Reviewed Today" : "Mark as Reviewed Today"}
      </button>
    </div>
  );
}
