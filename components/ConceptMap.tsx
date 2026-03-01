"use client";

import { Concept } from "@/lib/mockData";
import { calculateDecayAdjustedMastery } from "@/lib/learningModel";

interface ConceptMapProps {
  concepts: Concept[];
}

function getBoxColor(mastery: number): string {
  if (mastery >= 75) return "bg-emerald-500";
  if (mastery >= 50) return "bg-amber-400";
  return "bg-rose-500";
}

function getTextColor(mastery: number): string {
  if (mastery >= 75) return "text-emerald-50";
  if (mastery >= 50) return "text-amber-50";
  return "text-rose-50";
}

function getLabelColor(mastery: number): string {
  if (mastery >= 75) return "bg-emerald-600/40";
  if (mastery >= 50) return "bg-amber-500/30";
  return "bg-rose-600/30";
}

export default function ConceptMap({ concepts }: ConceptMapProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-gray-900">Concept Map</h2>
        <p className="text-xs text-gray-400 mt-0.5">
          Visual overview of mastery health
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {concepts.map((concept) => {
          const adjusted = calculateDecayAdjustedMastery(concept);
          const isStale = concept.lastActivityDaysAgo > 14;
          const boxColor = getBoxColor(adjusted);
          const textColor = getTextColor(adjusted);
          const labelBg = getLabelColor(adjusted);

          return (
            <div
              key={concept.id}
              className={`relative rounded-xl p-3 flex flex-col justify-between min-h-[90px] transition-all ${boxColor} ${isStale ? "opacity-50" : "opacity-100"}`}
            >
              <div>
                <p className={`text-xs font-semibold leading-tight ${textColor}`}>
                  {concept.name}
                </p>
                {isStale && (
                  <span
                    className={`mt-1 inline-block text-[10px] px-1.5 py-0.5 rounded-full font-medium ${textColor} ${labelBg}`}
                  >
                    Stale
                  </span>
                )}
              </div>
              <div className={`text-2xl font-bold ${textColor}`}>
                {adjusted}%
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-4 mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
          <span className="text-xs text-gray-500">Strong ≥75</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
          <span className="text-xs text-gray-500">Moderate 50–74</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
          <span className="text-xs text-gray-500">Weak &lt;50</span>
        </div>
      </div>
    </div>
  );
}
