/**
 * Mock user profiles for the O-Level Study Companion.
 *
 * In future:
 *   - Replace mock users with Supabase / Firebase users
 *   - Replace UserSwitcher dropdown with Google OAuth login (next-auth or Supabase Auth)
 *   - Persist mastery updates to database per userId
 *   - Load user subjects from DB on login instead of local clone
 */

import { Subject, Topic, oLevelSubjects } from "./oLevelData";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;         // emoji used as avatar icon
  avatarBg: string;       // tailwind bg class for avatar circle
  school: string;
  overallConsistencyScore: number;  // 0–100
  streakDays: number;
  totalPracticeSessions: number;
  subjects: Subject[];
}

// ── Subject factory ───────────────────────────────────────────────────────────

/**
 * Clones the base subjects and applies per-user overrides.
 * topicOverrides[subjectIndex][topicIndex] merges into the topic.
 */
function makeSubjects(
  overrides: Array<{
    masteries: number[];
    skills: number[];
    topicFields?: Partial<Topic>[];
  }>
): Subject[] {
  return oLevelSubjects.map((base, si) => {
    const { masteries, skills, topicFields } = overrides[si];
    return {
      ...base,
      topics: base.topics.map((t, ti) => ({
        ...t,
        mastery: masteries[ti] ?? t.mastery,
        ...(topicFields?.[ti] ?? {}),
      })),
      examSkills: base.examSkills.map((s, ki) => ({
        ...s,
        score: skills[ki] ?? s.score,
      })),
    };
  });
}

// ── Mock Users ────────────────────────────────────────────────────────────────

export const mockUsers: UserProfile[] = [
  // ── User 1: Ryan Tan — Average student ─────────────────────────────────────
  {
    id: "ryan",
    name: "Ryan Tan",
    avatar: "🦊",
    avatarBg: "bg-indigo-500",
    school: "Buona Vista Secondary",
    overallConsistencyScore: 58,
    streakDays: 5,
    totalPracticeSessions: 12,
    subjects: makeSubjects([
      {
        masteries: [72, 55, 48, 63, 41, 78, 65, 52],
        skills:    [71, 58, 44, 62],
      },
      {
        masteries: [69, 55, 48, 61, 43],
        skills:    [67, 52, 71, 45],
      },
      {
        masteries: [74, 52, 38, 65, 58, 45, 71],
        skills:    [68, 48, 41, 55],
      },
    ]),
  },

  // ── User 2: Aisha Rahman — Strong in English ───────────────────────────────
  {
    id: "aisha",
    name: "Aisha Rahman",
    avatar: "🦋",
    avatarBg: "bg-emerald-500",
    school: "Clementi Town Secondary",
    overallConsistencyScore: 72,
    streakDays: 12,
    totalPracticeSessions: 28,
    subjects: makeSubjects([
      {
        masteries: [62, 50, 44, 57, 36, 71, 59, 46],
        skills:    [65, 52, 38, 58],
        topicFields: [
          { lastActivityDaysAgo: 5 },
          { lastActivityDaysAgo: 12 },
          { lastActivityDaysAgo: 18 },
          { lastActivityDaysAgo: 6 },
          { lastActivityDaysAgo: 22 },
          { lastActivityDaysAgo: 3 },
          { lastActivityDaysAgo: 8 },
          { lastActivityDaysAgo: 14 },
        ],
      },
      {
        masteries: [84, 76, 70, 80, 66],
        skills:    [81, 74, 85, 68],
        topicFields: [
          { lastActivityDaysAgo: 1, volatility: 0.18 },
          { lastActivityDaysAgo: 2, volatility: 0.22 },
          { lastActivityDaysAgo: 3, volatility: 0.20 },
          { lastActivityDaysAgo: 1, volatility: 0.15 },
          { lastActivityDaysAgo: 4, volatility: 0.24 },
        ],
      },
      {
        masteries: [68, 46, 32, 58, 52, 40, 66],
        skills:    [62, 44, 36, 50],
        topicFields: [
          { lastActivityDaysAgo: 4 },
          { lastActivityDaysAgo: 13 },
          { lastActivityDaysAgo: 25 },
          { lastActivityDaysAgo: 6 },
          { lastActivityDaysAgo: 10 },
          { lastActivityDaysAgo: 18 },
          { lastActivityDaysAgo: 5 },
        ],
      },
    ]),
  },

  // ── User 3: Wei Jie — Strong in E-Math ─────────────────────────────────────
  {
    id: "weijie",
    name: "Wei Jie",
    avatar: "🐉",
    avatarBg: "bg-blue-600",
    school: "Jurong West Secondary",
    overallConsistencyScore: 65,
    streakDays: 8,
    totalPracticeSessions: 22,
    subjects: makeSubjects([
      {
        masteries: [88, 76, 72, 82, 68, 91, 79, 73],
        skills:    [88, 76, 68, 79],
        topicFields: [
          { lastActivityDaysAgo: 1, volatility: 0.12 },
          { lastActivityDaysAgo: 3, volatility: 0.22 },
          { lastActivityDaysAgo: 5, volatility: 0.20 },
          { lastActivityDaysAgo: 2, volatility: 0.14 },
          { lastActivityDaysAgo: 8, volatility: 0.28 },
          { lastActivityDaysAgo: 1, volatility: 0.10 },
          { lastActivityDaysAgo: 4, volatility: 0.18 },
          { lastActivityDaysAgo: 6, volatility: 0.22 },
        ],
      },
      {
        masteries: [58, 48, 42, 54, 37],
        skills:    [60, 48, 65, 40],
        topicFields: [
          { lastActivityDaysAgo: 14 },
          { lastActivityDaysAgo: 20 },
          { lastActivityDaysAgo: 25 },
          { lastActivityDaysAgo: 18 },
          { lastActivityDaysAgo: 30 },
        ],
      },
      {
        masteries: [72, 55, 44, 68, 62, 50, 74],
        skills:    [70, 50, 44, 58],
        topicFields: [
          { lastActivityDaysAgo: 3 },
          { lastActivityDaysAgo: 10 },
          { lastActivityDaysAgo: 20 },
          { lastActivityDaysAgo: 4 },
          { lastActivityDaysAgo: 7 },
          { lastActivityDaysAgo: 15 },
          { lastActivityDaysAgo: 3 },
        ],
      },
    ]),
  },

  // ── User 4: Kavya Nair — High consistency, medium mastery ──────────────────
  {
    id: "kavya",
    name: "Kavya Nair",
    avatar: "🦚",
    avatarBg: "bg-violet-500",
    school: "Raffles Girls' Secondary",
    overallConsistencyScore: 89,
    streakDays: 21,
    totalPracticeSessions: 45,
    subjects: makeSubjects([
      {
        masteries: [66, 62, 58, 64, 56, 70, 63, 60],
        skills:    [68, 62, 56, 66],
        topicFields: [
          { lastActivityDaysAgo: 2, volatility: 0.14 },
          { lastActivityDaysAgo: 3, volatility: 0.16 },
          { lastActivityDaysAgo: 4, volatility: 0.15 },
          { lastActivityDaysAgo: 1, volatility: 0.13 },
          { lastActivityDaysAgo: 3, volatility: 0.17 },
          { lastActivityDaysAgo: 1, volatility: 0.12 },
          { lastActivityDaysAgo: 2, volatility: 0.14 },
          { lastActivityDaysAgo: 4, volatility: 0.16 },
        ],
      },
      {
        masteries: [65, 60, 55, 67, 57],
        skills:    [65, 59, 70, 52],
        topicFields: [
          { lastActivityDaysAgo: 1, volatility: 0.13 },
          { lastActivityDaysAgo: 3, volatility: 0.16 },
          { lastActivityDaysAgo: 2, volatility: 0.15 },
          { lastActivityDaysAgo: 2, volatility: 0.14 },
          { lastActivityDaysAgo: 4, volatility: 0.18 },
        ],
      },
      {
        masteries: [67, 60, 55, 64, 62, 58, 68],
        skills:    [66, 58, 54, 62],
        topicFields: [
          { lastActivityDaysAgo: 2, volatility: 0.13 },
          { lastActivityDaysAgo: 3, volatility: 0.16 },
          { lastActivityDaysAgo: 4, volatility: 0.17 },
          { lastActivityDaysAgo: 1, volatility: 0.14 },
          { lastActivityDaysAgo: 3, volatility: 0.15 },
          { lastActivityDaysAgo: 4, volatility: 0.18 },
          { lastActivityDaysAgo: 2, volatility: 0.13 },
        ],
      },
    ]),
  },

  // ── User 5: Marcus Lim — Low mastery, high recent improvement ──────────────
  {
    id: "marcus",
    name: "Marcus Lim",
    avatar: "⚡",
    avatarBg: "bg-amber-500",
    school: "Tampines Secondary",
    overallConsistencyScore: 48,
    streakDays: 14,
    totalPracticeSessions: 18,
    subjects: makeSubjects([
      {
        masteries: [44, 37, 31, 40, 26, 53, 46, 34],
        skills:    [48, 36, 28, 44],
        topicFields: [
          { lastActivityDaysAgo: 0, volatility: 0.58 },
          { lastActivityDaysAgo: 1, volatility: 0.62 },
          { lastActivityDaysAgo: 0, volatility: 0.65 },
          { lastActivityDaysAgo: 1, volatility: 0.60 },
          { lastActivityDaysAgo: 0, volatility: 0.68 },
          { lastActivityDaysAgo: 1, volatility: 0.50 },
          { lastActivityDaysAgo: 0, volatility: 0.55 },
          { lastActivityDaysAgo: 1, volatility: 0.63 },
        ],
      },
      {
        masteries: [40, 34, 28, 42, 30],
        skills:    [42, 34, 48, 32],
        topicFields: [
          { lastActivityDaysAgo: 0, volatility: 0.60 },
          { lastActivityDaysAgo: 1, volatility: 0.65 },
          { lastActivityDaysAgo: 0, volatility: 0.68 },
          { lastActivityDaysAgo: 1, volatility: 0.58 },
          { lastActivityDaysAgo: 0, volatility: 0.70 },
        ],
      },
      {
        masteries: [46, 33, 23, 40, 36, 30, 48],
        skills:    [44, 32, 28, 40],
        topicFields: [
          { lastActivityDaysAgo: 1, volatility: 0.58 },
          { lastActivityDaysAgo: 0, volatility: 0.65 },
          { lastActivityDaysAgo: 1, volatility: 0.72 },
          { lastActivityDaysAgo: 0, volatility: 0.60 },
          { lastActivityDaysAgo: 1, volatility: 0.63 },
          { lastActivityDaysAgo: 0, volatility: 0.68 },
          { lastActivityDaysAgo: 1, volatility: 0.55 },
        ],
      },
    ]),
  },
];
