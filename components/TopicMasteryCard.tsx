"use client";

import { Topic } from "@/lib/oLevelData";
import { detectWeaknessPattern, WeaknessDiagnosis } from "@/lib/oLevelModel";

interface TopicMasteryCardProps {
  topic: Topic;
  accentColor: string;
  onStartQuiz: (topicId: string) => void;
  onMarkReviewed: (topicId: string) => void;
}

function getMasteryBadge(mastery: number) {
  if (mastery >= 75)
    return { label: "Strong", className: "bg-emerald-100 text-emerald-700 border-emerald-200" };
  if (mastery >= 50)
    return { label: "Moderate", className: "bg-amber-100 text-amber-700 border-amber-200" };
  return { label: "Weak", className: "bg-rose-100 text-rose-700 border-rose-200" };
}

function getProgressColor(mastery: number): string {
  if (mastery >= 75) return "bg-emerald-500";
  if (mastery >= 50) return "bg-amber-400";
  return "bg-rose-500";
}

const patternIcons: Record<string, string> = {
  "Concept Misunderstanding": "🔴",
  "Careless Mistakes": "🟡",
  "Stable Weak Foundation": "🟠",
  "Knowledge Decay": "⏳",
  "Progressing Well": "🟢",
};

export default function TopicMasteryCard({
  topic,
  onStartQuiz,
  onMarkReviewed,
}: TopicMasteryCardProps) {
  const badge = getMasteryBadge(topic.mastery);
  const progressColor = getProgressColor(topic.mastery);
  const { pattern, description }: WeaknessDiagnosis = detectWeaknessPattern(topic);
  const isReviewedToday = topic.lastActivityDaysAgo === 0;
  const incorrectPct = Math.round(topic.incorrectRate * 100);
  const volatilityPct = Math.round(topic.volatility * 100);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-3 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-gray-900 text-sm leading-tight">
          {topic.name}
        </h3>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${badge.className}`}
        >
          {badge.label}
        </span>
      </div>

      {/* Progress */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs">
          <span className="text-gray-400">Mastery</span>
          <span className="font-bold text-gray-800">{topic.mastery}%</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
            style={{ width: `${topic.mastery}%` }}
          />
        </div>
        {topic.lastActivityDaysAgo > 7 && !isReviewedToday && (
          <p className="text-[10px] text-rose-500 mt-0.5">
            ↓ Not revised in {topic.lastActivityDaysAgo}d
          </p>
        )}
        {isReviewedToday && (
          <p className="text-[10px] text-emerald-600 mt-0.5">✓ Reviewed today</p>
        )}
      </div>

      {/* Stats */}
      <div className="flex gap-2">
        <div className="flex-1 bg-gray-50 rounded-xl p-2 text-center">
          <p className="text-[9px] text-gray-400 leading-none mb-0.5">Error Rate</p>
          <p
            className={`text-xs font-bold ${incorrectPct > 40 ? "text-rose-500" : "text-gray-700"}`}
          >
            {incorrectPct}%
          </p>
        </div>
        <div className="flex-1 bg-gray-50 rounded-xl p-2 text-center">
          <p className="text-[9px] text-gray-400 leading-none mb-0.5">Volatility</p>
          <p
            className={`text-xs font-bold ${volatilityPct > 50 ? "text-amber-500" : "text-gray-700"}`}
          >
            {volatilityPct}%
          </p>
        </div>
        <div className="flex-1 bg-gray-50 rounded-xl p-2 text-center">
          <p className="text-[9px] text-gray-400 leading-none mb-0.5">Days Ago</p>
          <p
            className={`text-xs font-bold ${topic.lastActivityDaysAgo > 14 ? "text-rose-500" : "text-gray-700"}`}
          >
            {topic.lastActivityDaysAgo}d
          </p>
        </div>
      </div>

      {/* Diagnosis */}
      <div className="bg-gray-50 rounded-xl p-2.5">
        <p className="text-[10px] font-semibold text-gray-500 mb-0.5">
          {patternIcons[pattern]} {pattern}
        </p>
        <p className="text-[10px] text-gray-500 leading-relaxed line-clamp-2">
          {description}
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-0.5">
        <button
          onClick={() => onMarkReviewed(topic.id)}
          disabled={isReviewedToday}
          className={`flex-1 text-[11px] font-semibold py-2 rounded-xl border transition-all active:scale-95 ${
            isReviewedToday
              ? "bg-emerald-50 text-emerald-600 border-emerald-200 cursor-default"
              : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200"
          }`}
        >
          {isReviewedToday ? "✓ Reviewed" : "Mark Reviewed"}
        </button>
        <button
          onClick={() => onStartQuiz(topic.id)}
          className="flex-1 text-[11px] font-semibold py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors active:scale-95"
        >
          Quick Quiz
        </button>
      </div>
    </div>
  );
}
