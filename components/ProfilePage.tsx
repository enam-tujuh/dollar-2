"use client";

import { UserProfile } from "@/lib/usersData";
import {
  computeCompositeScore,
  determineProfileBadge,
} from "@/lib/leaderboardModel";
import { calculateExamReadiness } from "@/lib/oLevelModel";

interface ProfilePageProps {
  user: UserProfile;
}

function StatPill({
  label,
  value,
  icon,
  highlight,
}: {
  label: string;
  value: string | number;
  icon: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex-1 rounded-2xl p-3 text-center min-w-[72px] ${
        highlight ? "bg-indigo-50 border border-indigo-100" : "bg-gray-50"
      }`}
    >
      <p className="text-lg">{icon}</p>
      <p
        className={`text-xl font-bold mt-0.5 ${
          highlight ? "text-indigo-700" : "text-gray-900"
        }`}
      >
        {value}
      </p>
      <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">{label}</p>
    </div>
  );
}

export default function ProfilePage({ user }: ProfilePageProps) {
  const badgeInfo = determineProfileBadge(user);
  const compositeScore = computeCompositeScore(user);

  const allTopics = user.subjects.flatMap((s) => s.topics);
  const overallMastery = Math.round(
    allTopics.reduce((a, t) => a + t.mastery, 0) / allTopics.length
  );

  const subjectReadiness = user.subjects.map((s) => ({
    subject: s,
    readiness: calculateExamReadiness(s),
    avgMastery: Math.round(
      s.topics.reduce((a, t) => a + t.mastery, 0) / s.topics.length
    ),
  }));

  // Flatten all exam skills across subjects
  const skillSummary: Record<string, { sum: number; count: number }> = {};
  for (const s of user.subjects) {
    for (const sk of s.examSkills) {
      if (!skillSummary[sk.name]) skillSummary[sk.name] = { sum: 0, count: 0 };
      skillSummary[sk.name].sum += sk.score;
      skillSummary[sk.name].count++;
    }
  }
  const avgSkills = Object.entries(skillSummary)
    .map(([name, { sum, count }]) => ({ name, avg: Math.round(sum / count) }))
    .sort((a, b) => b.avg - a.avg);

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      {/* Header */}
      <header
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #4c1d95 100%)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-10 left-1/3 w-64 h-64 bg-white rounded-full" />
          <div className="absolute -bottom-10 right-1/4 w-48 h-48 bg-white rounded-full" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-8 pt-8 pb-10">
          <div className="flex items-start gap-5">
            {/* Avatar */}
            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg shrink-0 ${user.avatarBg}`}
            >
              {user.avatar}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-indigo-300 text-xs font-medium mb-0.5">
                Student Profile
              </p>
              <h1 className="text-2xl font-bold text-white">{user.name}</h1>
              <p className="text-indigo-300 text-sm mt-0.5">{user.school}</p>

              {/* Badge */}
              <div
                className={`inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full border text-xs font-bold ${badgeInfo.bg} ${badgeInfo.color}`}
              >
                {badgeInfo.icon} {badgeInfo.badge}
              </div>
            </div>

            <div className="text-right shrink-0">
              <p className="text-4xl font-bold text-white">{compositeScore}</p>
              <p className="text-indigo-300 text-xs mt-0.5">Score</p>
            </div>
          </div>

          {/* Stat pills */}
          <div className="flex gap-2 mt-6 overflow-x-auto pb-1">
            <StatPill icon="🔥" label="Day Streak" value={user.streakDays} highlight />
            <StatPill icon="✍️" label="Sessions" value={user.totalPracticeSessions} />
            <StatPill icon="📊" label="Mastery" value={`${overallMastery}%`} />
            <StatPill icon="⚡" label="Consistency" value={`${user.overallConsistencyScore}%`} />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-6 space-y-5">
        {/* Badge card */}
        <div
          className={`rounded-2xl border p-4 ${badgeInfo.bg}`}
        >
          <div className="flex items-start gap-3">
            <span className="text-3xl">{badgeInfo.icon}</span>
            <div>
              <p className={`font-bold text-sm ${badgeInfo.color}`}>
                {badgeInfo.badge}
              </p>
              <p className={`text-xs mt-0.5 ${badgeInfo.color} opacity-80`}>
                {badgeInfo.description}
              </p>
            </div>
          </div>
        </div>

        {/* Subject readiness overview */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-4">
            Subject Overview
          </h2>
          <div className="space-y-4">
            {subjectReadiness.map(({ subject, readiness, avgMastery }) => (
              <div key={subject.id}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{subject.icon}</span>
                    <span className="text-sm font-semibold text-gray-800">
                      {subject.shortName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        readiness.label === "On Track"
                          ? "bg-emerald-100 text-emerald-700"
                          : readiness.label === "Needs Consolidation"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {readiness.label}
                    </span>
                    <span className="text-sm font-bold text-gray-900 w-9 text-right">
                      {avgMastery}%
                    </span>
                  </div>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${avgMastery}%`,
                      background: `linear-gradient(90deg, ${subject.gradientFrom}, ${subject.gradientTo})`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Radar-style skill summary */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-1">
            Skill Radar
          </h2>
          <p className="text-xs text-gray-400 mb-4">
            Average exam skill scores across all subjects
          </p>
          <div className="space-y-3">
            {avgSkills.map(({ name, avg }) => {
              const color =
                avg >= 70 ? "bg-emerald-500" : avg >= 50 ? "bg-amber-400" : "bg-rose-500";
              const label =
                avg >= 70 ? "Strong" : avg >= 50 ? "Fair" : "Weak";
              const labelColor =
                avg >= 70
                  ? "text-emerald-600 bg-emerald-50"
                  : avg >= 50
                  ? "text-amber-600 bg-amber-50"
                  : "text-rose-600 bg-rose-50";
              return (
                <div key={name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-700">{name}</span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${labelColor}`}
                      >
                        {label}
                      </span>
                      <span className="text-xs font-bold text-gray-900 w-8 text-right">
                        {avg}%
                      </span>
                    </div>
                  </div>
                  <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${color}`}
                      style={{ width: `${avg}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Study habits */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-4">
            Study Habits
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                label: "Current Streak",
                value: `${user.streakDays} days`,
                icon: "🔥",
                note:
                  user.streakDays >= 14
                    ? "Top tier!"
                    : user.streakDays >= 7
                    ? "Good momentum"
                    : "Build it up",
                good: user.streakDays >= 14,
              },
              {
                label: "Total Sessions",
                value: user.totalPracticeSessions,
                icon: "✍️",
                note:
                  user.totalPracticeSessions >= 30
                    ? "Very active!"
                    : user.totalPracticeSessions >= 15
                    ? "On track"
                    : "Needs more practice",
                good: user.totalPracticeSessions >= 30,
              },
              {
                label: "Consistency",
                value: `${user.overallConsistencyScore}%`,
                icon: "📈",
                note:
                  user.overallConsistencyScore >= 75
                    ? "Excellent!"
                    : user.overallConsistencyScore >= 55
                    ? "Above average"
                    : "Room to grow",
                good: user.overallConsistencyScore >= 75,
              },
              {
                label: "Overall Score",
                value: compositeScore,
                icon: "🏅",
                note:
                  compositeScore >= 65
                    ? "Top performer"
                    : compositeScore >= 45
                    ? "Mid tier"
                    : "Improving",
                good: compositeScore >= 65,
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-xl p-3.5 ${
                  item.good
                    ? "bg-emerald-50 border border-emerald-100"
                    : "bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span>{item.icon}</span>
                  <span className="text-xs text-gray-500">{item.label}</span>
                </div>
                <p
                  className={`text-xl font-bold ${
                    item.good ? "text-emerald-700" : "text-gray-900"
                  }`}
                >
                  {item.value}
                </p>
                <p
                  className={`text-[10px] mt-0.5 ${
                    item.good ? "text-emerald-600" : "text-gray-400"
                  }`}
                >
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
