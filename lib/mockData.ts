export interface Concept {
  id: string;
  name: string;
  mastery: number;
  lastActivityDaysAgo: number;
  recentCorrect: number;
  recentTotal: number;
  avgTimeSeconds: number;
  volatilityScore: number;
}

export interface Student {
  name: string;
  overallScore: number;
  weeklyScores: WeeklyScore[];
  concepts: Concept[];
}

export interface WeeklyScore {
  week: string;
  score: number;
}

export const mockStudent: Student = {
  name: "Alex Johnson",
  overallScore: 56,
  weeklyScores: [
    { week: "Week 1", score: 42 },
    { week: "Week 2", score: 48 },
    { week: "Week 3", score: 45 },
    { week: "Week 4", score: 55 },
    { week: "Week 5", score: 61 },
    { week: "Week 6", score: 56 },
  ],
  concepts: [
    {
      id: "algebra",
      name: "Algebra",
      mastery: 82,
      lastActivityDaysAgo: 2,
      recentCorrect: 9,
      recentTotal: 10,
      avgTimeSeconds: 45,
      volatilityScore: 0.15,
    },
    {
      id: "calculus",
      name: "Calculus",
      mastery: 54,
      lastActivityDaysAgo: 18,
      recentCorrect: 5,
      recentTotal: 10,
      avgTimeSeconds: 90,
      volatilityScore: 0.55,
    },
    {
      id: "probability",
      name: "Probability",
      mastery: 71,
      lastActivityDaysAgo: 5,
      recentCorrect: 7,
      recentTotal: 10,
      avgTimeSeconds: 60,
      volatilityScore: 0.3,
    },
    {
      id: "linear-algebra",
      name: "Linear Algebra",
      mastery: 38,
      lastActivityDaysAgo: 12,
      recentCorrect: 3,
      recentTotal: 10,
      avgTimeSeconds: 120,
      volatilityScore: 0.7,
    },
    {
      id: "statistics",
      name: "Statistics",
      mastery: 65,
      lastActivityDaysAgo: 8,
      recentCorrect: 6,
      recentTotal: 10,
      avgTimeSeconds: 75,
      volatilityScore: 0.4,
    },
    {
      id: "diff-eq",
      name: "Differential Equations",
      mastery: 28,
      lastActivityDaysAgo: 21,
      recentCorrect: 2,
      recentTotal: 10,
      avgTimeSeconds: 150,
      volatilityScore: 0.82,
    },
  ],
};
