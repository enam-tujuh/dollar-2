"use client";

import { ExamSkill } from "@/lib/oLevelData";

interface SkillBreakdownPanelProps {
  skills: ExamSkill[];
  accentColor: string;
}

function getBarColor(score: number): string {
  if (score >= 70) return "bg-emerald-500";
  if (score >= 50) return "bg-amber-400";
  return "bg-rose-500";
}

function getScoreLabel(score: number): { text: string; className: string } {
  if (score >= 70)
    return { text: "Strong", className: "text-emerald-700 bg-emerald-100" };
  if (score >= 50)
    return { text: "Fair", className: "text-amber-700 bg-amber-100" };
  return { text: "Weak", className: "text-rose-700 bg-rose-100" };
}

export default function SkillBreakdownPanel({
  skills,
}: SkillBreakdownPanelProps) {
  const avgScore = Math.round(
    skills.reduce((a, s) => a + s.score, 0) / skills.length
  );
  const weakSkills = skills.filter((s) => s.score < 55);
  const showInsight = weakSkills.length >= 2;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Exam Skills
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            How your exam technique measures up
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">{avgScore}%</p>
          <p className="text-xs text-gray-400">avg skill</p>
        </div>
      </div>

      <div className="space-y-4">
        {skills.map((skill) => {
          const barColor = getBarColor(skill.score);
          const badge = getScoreLabel(skill.score);
          return (
            <div key={skill.name}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-medium text-gray-700">
                  {skill.name}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${badge.className}`}
                  >
                    {badge.text}
                  </span>
                  <span className="text-xs font-bold text-gray-900 w-8 text-right">
                    {skill.score}%
                  </span>
                </div>
              </div>
              <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                  style={{ width: `${skill.score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {showInsight && (
        <div className="mt-4 pt-4 border-t border-gray-100 bg-indigo-50 rounded-xl p-3">
          <p className="text-xs font-semibold text-indigo-700 mb-1">
            Insight
          </p>
          <p className="text-xs text-indigo-600 leading-relaxed">
            You understand the content, but your exam execution is holding you
            back.{" "}
            <strong>
              {weakSkills.map((s) => s.name).join(" and ")}
            </strong>{" "}
            are pulling your score down. Practise exam-style questions with
            structured write-ups.
          </p>
        </div>
      )}
    </div>
  );
}
