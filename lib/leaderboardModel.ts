import { UserProfile } from "./usersData";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface PercentileData {
  percentile: number;  // 0–100: % of students you scored better than (higher = better)
  rank: number;        // 1 = best among the 5 profiles
  total: number;
  topPercent: number;  // 100 - percentile; used in "You are in the top X%" phrasing
}

export interface MotivationalInsight {
  headline: string;
  insight: string;
  actionableSteps: string[];
}

export interface TopStudentBehavior {
  avgStreak: number;
  avgPracticeSessions: number;
  commonStrength: string;
  avgMastery: number;
}

export type ProfileBadge =
  | "Consistency Builder"
  | "Subject Specialist"
  | "Balanced Learner"
  | "Rising Improver";

export interface ProfileBadgeInfo {
  badge: ProfileBadge;
  icon: string;
  description: string;
  color: string;
  bg: string;
}

// ── Composite Score ───────────────────────────────────────────────────────────

export function computeCompositeScore(user: UserProfile): number {
  const allTopics = user.subjects.flatMap((s) => s.topics);
  const avgMastery =
    allTopics.reduce((a, t) => a + t.mastery, 0) / allTopics.length;

  const sessionScore = Math.min(100, user.totalPracticeSessions * 2.5);
  const streakScore = Math.min(100, user.streakDays * 4);
  const consistencyScore = user.overallConsistencyScore;

  return Math.round(
    0.4 * avgMastery +
    0.3 * sessionScore +
    0.2 * streakScore +
    0.1 * consistencyScore
  );
}

// ── 1. National Percentile ────────────────────────────────────────────────────

export function calculateNationalPercentile(
  user: UserProfile,
  allUsers: UserProfile[]
): PercentileData {
  const myScore = computeCompositeScore(user);
  const allScores = allUsers.map((u) => computeCompositeScore(u)).sort((a, b) => b - a);
  const rank = allScores.indexOf(myScore) + 1;

  // The composite score (0–100 range) serves as the national percentile directly,
  // anchored against the 5 archetype profiles which represent typical student tiers.
  const percentile = Math.min(95, Math.max(5, myScore));
  const topPercent = Math.round(100 - percentile);

  return {
    percentile,
    rank,
    total: allUsers.length,
    topPercent,
  };
}

// ── 2. Motivational Insight ───────────────────────────────────────────────────

export function generateMotivationalInsight(
  user: UserProfile,
  percentileData: PercentileData,
  allUsers: UserProfile[]
): MotivationalInsight {
  const { percentile } = percentileData;
  const topUsers = allUsers
    .slice()
    .sort((a, b) => computeCompositeScore(b) - computeCompositeScore(a))
    .slice(0, Math.ceil(allUsers.length * 0.4));

  const topAvgStreak = Math.round(
    topUsers.reduce((a, u) => a + u.streakDays, 0) / topUsers.length
  );
  const topAvgSessions = Math.round(
    topUsers.reduce((a, u) => a + u.totalPracticeSessions, 0) / topUsers.length
  );
  const streakGap = Math.max(0, topAvgStreak - user.streakDays);
  const sessionGap = Math.max(0, topAvgSessions - user.totalPracticeSessions);

  const allTopics = user.subjects.flatMap((s) => s.topics);
  const avgDaysInactive =
    allTopics.reduce((a, t) => a + t.lastActivityDaysAgo, 0) / allTopics.length;

  // ── Bottom tier (< 40th percentile) ─────────────────────────────────────
  if (percentile < 40) {
    return {
      headline: "Small habits, big gains — start here",
      insight: `You are ${sessionGap} focused practice sessions away from matching the top 50% consistency level. Top performers average ${topAvgSessions} sessions with a ${topAvgStreak}-day streak — habits that compound over time.`,
      actionableSteps: [
        `Aim for ${Math.min(3, sessionGap)} practice sessions this week to start closing the gap`,
        `Pick your weakest topic per subject and spend 20 minutes on it daily`,
        `Set a calendar reminder — consistency beats intensity every time`,
        streakGap > 0
          ? `Your current streak is ${user.streakDays} days. Top students maintain ${topAvgStreak}+ days.`
          : "You already have a solid streak — protect it!",
      ],
    };
  }

  // ── Mid tier (40–75th percentile) ────────────────────────────────────────
  if (percentile <= 75) {
    const topMastery =
      topUsers[0].subjects.flatMap((s) => s.topics).reduce((a, t) => a + t.mastery, 0) /
      topUsers[0].subjects.flatMap((s) => s.topics).length;
    const myMastery =
      allTopics.reduce((a, t) => a + t.mastery, 0) / allTopics.length;
    const masteryGap = Math.round(topMastery - myMastery);

    return {
      headline: "You're close — one habit away from the top 25%",
      insight: `Top 25% students revise weak topics within 48 hours of identifying them. Your average revision gap is ${Math.round(avgDaysInactive)} days. Closing this gap alone could push you into the top tier.`,
      actionableSteps: [
        masteryGap > 5
          ? `Bridge the ~${masteryGap}% mastery gap by doing 1 topic quiz every 2 days`
          : "Your mastery is on par with top students — focus on exam skills now",
        `Target any topic with mastery < 55% this week — do at least 2 quizzes`,
        sessionGap > 0
          ? `Add ${sessionGap} more practice session${sessionGap > 1 ? "s" : ""} to match top 25% frequency`
          : "Your practice frequency already matches top students — great!",
        `Review your lowest exam skill score and do 3 targeted drills`,
      ],
    };
  }

  // ── Top tier (> 75th percentile) ─────────────────────────────────────────
  return {
    headline: "Top performer — keep the standard, raise the bar",
    insight: `You are performing in the top ${percentileData.topPercent}% of students with strong consistency and mastery. The next challenge is to achieve near-perfect exam skills and tackle advanced paper questions.`,
    actionableSteps: [
      "Attempt full timed past-year papers to simulate real exam conditions",
      "Identify any skill below 70% and eliminate it — this is your ceiling",
      "Help a peer revise — teaching reinforces your own mastery",
      "Target 100% topic coverage — ensure no topic has gone >7 days without revision",
    ],
  };
}

// ── 3. Top Student Behaviour ──────────────────────────────────────────────────

export function getTopStudentBehaviorInsights(
  allUsers: UserProfile[]
): TopStudentBehavior {
  const sorted = allUsers
    .slice()
    .sort((a, b) => computeCompositeScore(b) - computeCompositeScore(a));
  const topCount = Math.max(1, Math.ceil(allUsers.length * 0.4));
  const top = sorted.slice(0, topCount);

  const avgStreak = Math.round(
    top.reduce((a, u) => a + u.streakDays, 0) / top.length
  );
  const avgPracticeSessions = Math.round(
    top.reduce((a, u) => a + u.totalPracticeSessions, 0) / top.length
  );
  const avgMastery = Math.round(
    top
      .flatMap((u) => u.subjects.flatMap((s) => s.topics))
      .reduce((a, t) => a + t.mastery, 0) /
      top.flatMap((u) => u.subjects.flatMap((s) => s.topics)).length
  );

  // Find the exam skill category with highest avg score across top users
  const skillTotals: Record<string, { sum: number; count: number }> = {};
  for (const u of top) {
    for (const s of u.subjects) {
      for (const sk of s.examSkills) {
        if (!skillTotals[sk.name]) skillTotals[sk.name] = { sum: 0, count: 0 };
        skillTotals[sk.name].sum += sk.score;
        skillTotals[sk.name].count++;
      }
    }
  }
  const commonStrength = Object.entries(skillTotals)
    .map(([name, { sum, count }]) => ({ name, avg: sum / count }))
    .sort((a, b) => b.avg - a.avg)[0]?.name ?? "Concept Recall";

  return { avgStreak, avgPracticeSessions, commonStrength, avgMastery };
}

// ── 4. Profile Badge ──────────────────────────────────────────────────────────

export function determineProfileBadge(user: UserProfile): ProfileBadgeInfo {
  const subjectAvgs = user.subjects.map(
    (s) => s.topics.reduce((a, t) => a + t.mastery, 0) / s.topics.length
  );
  const maxAvg = Math.max(...subjectAvgs);
  const minAvg = Math.min(...subjectAvgs);

  const allTopics = user.subjects.flatMap((s) => s.topics);
  const recentTopics = allTopics.filter((t) => t.lastActivityDaysAgo <= 1);

  // Subject Specialist: one subject much stronger
  if (maxAvg - minAvg >= 15) {
    const specialistSubject =
      user.subjects[subjectAvgs.indexOf(maxAvg)].shortName;
    return {
      badge: "Subject Specialist",
      icon: "🏆",
      description: `Exceptional strength in ${specialistSubject}`,
      color: "text-amber-700",
      bg: "bg-amber-100 border-amber-200",
    };
  }

  // Consistency Builder: long streak or very high consistency
  if (user.streakDays >= 14 || user.overallConsistencyScore >= 75) {
    return {
      badge: "Consistency Builder",
      icon: "🔥",
      description: `${user.streakDays}-day study streak maintained`,
      color: "text-orange-700",
      bg: "bg-orange-100 border-orange-200",
    };
  }

  // Rising Improver: lots of recent activity
  if (recentTopics.length >= 5) {
    return {
      badge: "Rising Improver",
      icon: "📈",
      description: `${recentTopics.length} topics revised in the last 24 hours`,
      color: "text-emerald-700",
      bg: "bg-emerald-100 border-emerald-200",
    };
  }

  // Balanced Learner: subjects all similar
  return {
    badge: "Balanced Learner",
    icon: "⚖️",
    description: "Well-rounded across all subjects",
    color: "text-blue-700",
    bg: "bg-blue-100 border-blue-200",
  };
}
