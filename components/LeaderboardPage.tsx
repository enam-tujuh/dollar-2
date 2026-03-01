"use client";

import { UserProfile } from "@/lib/usersData";
import {
  calculateNationalPercentile,
  generateMotivationalInsight,
  getTopStudentBehaviorInsights,
  computeCompositeScore,
} from "@/lib/leaderboardModel";

interface LeaderboardPageProps {
  activeUser: UserProfile;
  allUsers: UserProfile[];
}

function PercentileRing({
  percentile,
}: {
  percentile: number;
}) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const dash = (percentile / 100) * circ;

  const color =
    percentile >= 75
      ? "#10b981"
      : percentile >= 50
      ? "#6366f1"
      : "#6366f1"; // always blue/indigo as per spec (no red for low)

  return (
    <div className="relative w-36 h-36 mx-auto">
      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#e5e7eb" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          style={{ transition: "stroke-dasharray 0.8s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold text-gray-900">{percentile}</span>
        <span className="text-xs text-gray-400 font-medium">percentile</span>
      </div>
    </div>
  );
}

function ActionPlanItem({ text, index }: { text: string; index: number }) {
  const colors = [
    "bg-indigo-500",
    "bg-violet-500",
    "bg-blue-500",
    "bg-emerald-500",
  ];
  return (
    <div className="flex items-start gap-3">
      <div
        className={`w-5 h-5 rounded-full ${colors[index % colors.length]} flex items-center justify-center text-[10px] font-bold text-white shrink-0 mt-0.5`}
      >
        {index + 1}
      </div>
      <p className="text-sm text-gray-700 leading-relaxed">{text}</p>
    </div>
  );
}

export default function LeaderboardPage({
  activeUser,
  allUsers,
}: LeaderboardPageProps) {
  const percentileData = calculateNationalPercentile(activeUser, allUsers);
  const insight = generateMotivationalInsight(activeUser, percentileData, allUsers);
  const topBehavior = getTopStudentBehaviorInsights(allUsers);

  const myScore = computeCompositeScore(activeUser);

  // Closest user above the active user
  const usersAbove = allUsers
    .filter((u) => computeCompositeScore(u) > myScore)
    .sort((a, b) => computeCompositeScore(a) - computeCompositeScore(b));
  const nextUser = usersAbove[0];
  const gapToNext = nextUser ? computeCompositeScore(nextUser) - myScore : 0;

  const rankLabel =
    percentileData.rank === 1
      ? "🥇"
      : percentileData.rank === 2
      ? "🥈"
      : percentileData.rank === 3
      ? "🥉"
      : `#${percentileData.rank}`;

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      {/* Header */}
      <header
        style={{
          background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4c1d95 100%)",
        }}
        className="relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-8 left-1/4 w-56 h-56 bg-white rounded-full" />
          <div className="absolute -bottom-10 right-1/3 w-44 h-44 bg-white rounded-full" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-8 pt-8 pb-10 text-center">
          <p className="text-indigo-300 text-sm font-medium mb-2">
            Singapore O-Level · Simulated Ranking
          </p>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            National Leaderboard
          </h1>
          <p className="text-indigo-300 text-sm mt-1 max-w-sm mx-auto">
            Based on mastery, consistency and practice habits
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-6 space-y-5">

        {/* ── Section A: National Ranking Card ── */}
        <div
          className="rounded-3xl overflow-hidden shadow-sm"
          style={{
            background: "linear-gradient(135deg, #eef2ff 0%, #f5f3ff 100%)",
            border: "1px solid #c7d2fe",
          }}
        >
          <div className="p-6 text-center">
            <p className="text-indigo-600 font-semibold text-sm mb-4">
              {activeUser.avatar} {activeUser.name} · Simulated National Percentile
            </p>

            <PercentileRing percentile={percentileData.percentile} />

            <div className="mt-4">
              <p className="text-2xl font-bold text-gray-900">
                {rankLabel} Rank {percentileData.rank} of {percentileData.total}
              </p>
              <p className="text-base text-indigo-700 font-semibold mt-1">
                You are in the top{" "}
                <span className="text-indigo-900 font-black">
                  {percentileData.topPercent}%
                </span>{" "}
                of students
              </p>
              <p className="text-xs text-gray-400 mt-2 max-w-xs mx-auto leading-relaxed">
                Simulated from 5 student archetypes representing Singapore O-Level performance tiers
              </p>
            </div>

            {/* Progress bar */}
            <div className="mt-5 max-w-xs mx-auto">
              <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                <span>0%</span>
                <span className="text-indigo-600 font-semibold">
                  {percentileData.percentile}th percentile
                </span>
                <span>100%</span>
              </div>
              <div className="h-3 bg-indigo-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${percentileData.percentile}%`,
                    background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
                  }}
                />
              </div>
            </div>

            {/* Gap to next rank */}
            {nextUser && (
              <div className="mt-4 inline-flex items-center gap-2 bg-white/70 rounded-xl px-4 py-2 text-sm text-indigo-700 font-medium">
                <span>📍</span>
                <span>
                  You are <strong>{gapToNext} points</strong> away from rank{" "}
                  {percentileData.rank - 1}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* ── Section B: Motivational Insight ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div
            className="px-5 py-4"
            style={{
              background: "linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)",
            }}
          >
            <p className="text-xs font-bold text-violet-500 uppercase tracking-wide mb-1">
              🧠 Personalised Insight
            </p>
            <h2 className="text-base font-bold text-gray-900">
              {insight.headline}
            </h2>
          </div>
          <div className="p-5">
            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              {insight.insight}
            </p>
            <div className="space-y-3">
              {insight.actionableSteps.map((step, i) => (
                <ActionPlanItem key={i} text={step} index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* ── Section C: Top Student Habits ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">🏆</span>
            <div>
              <h2 className="text-base font-semibold text-gray-900">
                Top 20% Students in Singapore
              </h2>
              <p className="text-xs text-gray-400">
                Patterns from the highest-performing student profiles
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {[
              {
                icon: "🔥",
                label: "Avg Streak",
                value: `${topBehavior.avgStreak} days`,
                compare: activeUser.streakDays,
                topValue: topBehavior.avgStreak,
                unit: "days",
              },
              {
                icon: "✍️",
                label: "Practice Sessions",
                value: topBehavior.avgPracticeSessions,
                compare: activeUser.totalPracticeSessions,
                topValue: topBehavior.avgPracticeSessions,
                unit: "sessions",
              },
              {
                icon: "📊",
                label: "Avg Mastery",
                value: `${topBehavior.avgMastery}%`,
                compare: Math.round(
                  activeUser.subjects
                    .flatMap((s) => s.topics)
                    .reduce((a, t) => a + t.mastery, 0) /
                    activeUser.subjects.flatMap((s) => s.topics).length
                ),
                topValue: topBehavior.avgMastery,
                unit: "%",
              },
              {
                icon: "⭐",
                label: "Top Skill",
                value: topBehavior.commonStrength,
                compare: null,
                topValue: null,
                unit: "",
              },
            ].map((item) => {
              const isBehind =
                item.compare !== null &&
                item.topValue !== null &&
                item.compare < item.topValue;
              return (
                <div
                  key={item.label}
                  className={`rounded-xl p-3 text-center ${
                    isBehind ? "bg-indigo-50 border border-indigo-100" : "bg-gray-50"
                  }`}
                >
                  <p className="text-xl mb-1">{item.icon}</p>
                  <p
                    className={`text-sm font-bold ${
                      isBehind ? "text-indigo-700" : "text-gray-900"
                    }`}
                  >
                    {item.value}
                  </p>
                  <p className="text-[9px] text-gray-400 mt-0.5">{item.label}</p>
                  {isBehind && item.compare !== null && item.topValue !== null && (
                    <p className="text-[9px] text-indigo-500 mt-0.5">
                      You: {item.compare}{item.unit}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
            <p className="text-xs font-semibold text-amber-700 mb-1">
              Common Trait of Top Students
            </p>
            <p className="text-xs text-amber-600 leading-relaxed">
              Top performers share one key habit: they revisit weak topics{" "}
              <strong>within 48 hours</strong> of making errors, compounding small
              improvements into significant mastery gains over time.
            </p>
          </div>
        </div>

        {/* ── Section D: Action Plan ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-1">
            Your Action Plan
          </h2>
          <p className="text-xs text-gray-400 mb-4">
            Specific steps to climb the ranking this week
          </p>

          <div className="space-y-3">
            {nextUser && (
              <div className="flex items-start gap-3 bg-indigo-50 border border-indigo-100 rounded-xl p-3.5">
                <span className="text-indigo-500 mt-0.5 shrink-0">🎯</span>
                <p className="text-sm text-indigo-800 font-medium leading-relaxed">
                  You are{" "}
                  <strong className="text-indigo-700">{gapToNext} composite points</strong>{" "}
                  away from moving up one rank. The fastest way is to increase your practice session count.
                </p>
              </div>
            )}

            {activeUser.streakDays < topBehavior.avgStreak && (
              <div className="flex items-start gap-3 bg-orange-50 border border-orange-100 rounded-xl p-3.5">
                <span className="text-orange-500 mt-0.5 shrink-0">🔥</span>
                <p className="text-sm text-orange-800 leading-relaxed">
                  Extend your streak to{" "}
                  <strong className="text-orange-700">
                    {topBehavior.avgStreak} days
                  </strong>{" "}
                  (currently {activeUser.streakDays}). Even 10 minutes of daily review counts.
                </p>
              </div>
            )}

            {activeUser.totalPracticeSessions < topBehavior.avgPracticeSessions && (
              <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-xl p-3.5">
                <span className="text-blue-500 mt-0.5 shrink-0">✍️</span>
                <p className="text-sm text-blue-800 leading-relaxed">
                  Do{" "}
                  <strong className="text-blue-700">
                    {topBehavior.avgPracticeSessions -
                      activeUser.totalPracticeSessions}{" "}
                    more practice sessions
                  </strong>{" "}
                  to match the top-student average of {topBehavior.avgPracticeSessions}.
                </p>
              </div>
            )}

            <div className="flex items-start gap-3 bg-emerald-50 border border-emerald-100 rounded-xl p-3.5">
              <span className="text-emerald-500 mt-0.5 shrink-0">📚</span>
              <p className="text-sm text-emerald-800 leading-relaxed">
                Focus your next session on{" "}
                <strong className="text-emerald-700">
                  {
                    activeUser.subjects
                      .flatMap((s) => s.topics)
                      .sort((a, b) => a.mastery - b.mastery)[0].name
                  }
                </strong>{" "}
                — your lowest-mastery topic. One focused session can move the needle.
              </p>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 pb-2">
          Rankings are simulated from 5 archetype profiles · Not a real national database
        </p>
      </main>
    </div>
  );
}
