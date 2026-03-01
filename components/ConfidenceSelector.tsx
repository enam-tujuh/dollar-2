"use client";

import { ConfidenceLevel } from "@/lib/learningModel";

interface ConfidenceSelectorProps {
  value: ConfidenceLevel | undefined;
  onChange: (level: ConfidenceLevel) => void;
}

const levels: {
  value: ConfidenceLevel;
  label: string;
  emoji: string;
  active: string;
}[] = [
  {
    value: "low",
    label: "Not Sure",
    emoji: "😟",
    active: "bg-rose-50 border-rose-300 text-rose-700",
  },
  {
    value: "medium",
    label: "Somewhat",
    emoji: "🤔",
    active: "bg-amber-50 border-amber-300 text-amber-700",
  },
  {
    value: "high",
    label: "Confident",
    emoji: "💪",
    active: "bg-emerald-50 border-emerald-300 text-emerald-700",
  },
];

export default function ConfidenceSelector({
  value,
  onChange,
}: ConfidenceSelectorProps) {
  return (
    <div>
      <p className="text-xs text-gray-400 mb-2 font-medium">
        How confident do you feel?
      </p>
      <div className="flex gap-1.5">
        {levels.map((level) => {
          const isActive = value === level.value;
          return (
            <button
              key={level.value}
              onClick={() => onChange(level.value)}
              className={`flex-1 flex flex-col items-center py-2 px-1 rounded-xl border text-center transition-all active:scale-95 ${
                isActive
                  ? `${level.active} shadow-sm`
                  : "bg-gray-50 border-gray-200 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              }`}
            >
              <span className="text-base leading-none mb-1">{level.emoji}</span>
              <span className="text-[10px] font-semibold leading-tight">
                {level.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
