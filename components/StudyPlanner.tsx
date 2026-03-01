"use client";

import { useState } from "react";
import { Subject } from "@/lib/oLevelData";
import { generateStudyPlan, StudyDuration, StudyActivity } from "@/lib/oLevelModel";

interface StudyPlannerProps {
  subject: Subject;
  onStartQuiz: (topicId: string) => void;
}

const activityConfig: Record<
  StudyActivity["type"],
  { icon: string; color: string; bg: string; border: string }
> = {
  "topic-review": {
    icon: "📖",
    color: "text-indigo-700",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
  },
  "skill-drill": {
    icon: "🎯",
    color: "text-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-200",
  },
  quiz: {
    icon: "✍️",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
  flashcard: {
    icon: "🧠",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
};

const durations: StudyDuration[] = [30, 60, 90];

export default function StudyPlanner({
  subject,
  onStartQuiz,
}: StudyPlannerProps) {
  const [selectedDuration, setSelectedDuration] = useState<StudyDuration>(60);

  const plan = generateStudyPlan(subject, selectedDuration);
  const totalMinutes = plan.reduce((a, p) => a + p.duration, 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Study Planner
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Your personalised session plan
          </p>
        </div>
        <div className="flex gap-1.5 shrink-0">
          {durations.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDuration(d)}
              className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-all active:scale-95 ${
                selectedDuration === d
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {d}m
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {plan.map((activity, i) => {
          const cfg = activityConfig[activity.type];
          return (
            <div
              key={i}
              className={`rounded-xl border p-3.5 ${cfg.bg} ${cfg.border}`}
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-white shadow-sm flex items-center justify-center text-base shrink-0">
                  {cfg.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className={`text-xs font-bold ${cfg.color}`}>
                      {activity.title}
                    </p>
                    <span className="text-[10px] text-gray-400 font-medium">
                      {activity.duration} min
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                    {activity.description}
                  </p>
                </div>
                {activity.type === "quiz" && activity.topicId && (
                  <button
                    onClick={() => onStartQuiz(activity.topicId!)}
                    className="shrink-0 text-[10px] font-bold text-emerald-700 bg-white border border-emerald-200 hover:bg-emerald-50 px-2 py-1 rounded-lg transition-colors active:scale-95"
                  >
                    Start
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
        <p className="text-xs text-gray-400">
          Total: <span className="font-semibold text-gray-700">{totalMinutes} minutes</span>
        </p>
        <p className="text-xs text-gray-400">
          Plan adapts to your weakest topics
        </p>
      </div>
    </div>
  );
}
