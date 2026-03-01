import { Subject, Topic, ExamSkill } from "./oLevelData";

// ── Types ─────────────────────────────────────────────────────────────────────

export type ReadinessLabel = "On Track" | "Needs Consolidation" | "At Risk";

export interface ExamReadiness {
  score: number;
  label: ReadinessLabel;
  riskFactors: string[];
}

export type FocusType = "Topic Drill" | "Exam Skills" | "Consolidation";

export interface StudyRecommendation {
  focusType: FocusType;
  reason: string;
  suggestedTopics: string[];
}

export type WeaknessPattern =
  | "Concept Misunderstanding"
  | "Careless Mistakes"
  | "Stable Weak Foundation"
  | "Knowledge Decay"
  | "Progressing Well";

export interface WeaknessDiagnosis {
  pattern: WeaknessPattern;
  description: string;
}

export type StudyDuration = 30 | 60 | 90;

export interface StudyActivity {
  duration: number;
  type: "topic-review" | "skill-drill" | "quiz" | "flashcard";
  title: string;
  description: string;
  topicId?: string;
}

// ── 1. Exam Readiness ─────────────────────────────────────────────────────────

export function calculateExamReadiness(subject: Subject): ExamReadiness {
  const avgTopicMastery =
    subject.topics.reduce((a, t) => a + t.mastery, 0) / subject.topics.length;
  const avgSkillScore =
    subject.examSkills.reduce((a, s) => a + s.score, 0) / subject.examSkills.length;
  const avgVolatility =
    subject.topics.reduce((a, t) => a + t.volatility, 0) / subject.topics.length;

  // Readiness = 0.5 × avgMastery + 0.3 × avgSkill − 0.2 × (volatility × 100)
  const score = Math.round(
    0.5 * avgTopicMastery +
    0.3 * avgSkillScore -
    0.2 * (avgVolatility * 100)
  );

  const clampedScore = Math.max(0, Math.min(100, score));

  const label: ReadinessLabel =
    clampedScore >= 58 ? "On Track" :
    clampedScore >= 38 ? "Needs Consolidation" :
    "At Risk";

  // Build risk factors
  const riskFactors: string[] = [];
  const weakTopics = subject.topics.filter((t) => t.mastery < 50);
  if (weakTopics.length >= 3)
    riskFactors.push(`${weakTopics.length} topics below 50% mastery`);
  const lowSkills = subject.examSkills.filter((s) => s.score < 55);
  if (lowSkills.length >= 2)
    riskFactors.push(`Exam skills need work (${lowSkills.map((s) => s.name).join(", ")})`);
  const staleTopics = subject.topics.filter((t) => t.lastActivityDaysAgo > 14);
  if (staleTopics.length >= 2)
    riskFactors.push(`${staleTopics.length} topics not revised in 2+ weeks`);
  const highVol = subject.topics.filter((t) => t.volatility > 0.5);
  if (highVol.length >= 2)
    riskFactors.push(`High performance inconsistency in ${highVol.length} topics`);

  return { score: clampedScore, label, riskFactors };
}

// ── 2. Study Recommendation ───────────────────────────────────────────────────

export function generateStudyRecommendation(
  subject: Subject
): StudyRecommendation {
  const weakTopics = subject.topics.filter((t) => t.mastery < 50);
  const avgSkillScore =
    subject.examSkills.reduce((a, s) => a + s.score, 0) / subject.examSkills.length;
  const avgTopicMastery =
    subject.topics.reduce((a, t) => a + t.mastery, 0) / subject.topics.length;
  const avgVolatility =
    subject.topics.reduce((a, t) => a + t.volatility, 0) / subject.topics.length;

  // Rule 1: Many weak topics → Topic Drill
  if (weakTopics.length >= 3) {
    const suggested = [...subject.topics]
      .sort((a, b) => a.mastery - b.mastery)
      .slice(0, 3)
      .map((t) => t.name);
    return {
      focusType: "Topic Drill",
      reason: `${weakTopics.length} topics are below 50% mastery. Focused drilling on foundations will rebuild confidence before attempting exam-style questions.`,
      suggestedTopics: suggested,
    };
  }

  // Rule 2: Skills low but topics decent → Exam Skills
  if (avgSkillScore < 55 && avgTopicMastery >= 55) {
    const weakSkills = subject.examSkills
      .filter((s) => s.score < 55)
      .map((s) => s.name);
    const suggested = [...subject.topics]
      .sort((a, b) => a.mastery - b.mastery)
      .slice(0, 2)
      .map((t) => t.name);
    return {
      focusType: "Exam Skills",
      reason: `You understand the content, but exam execution skills (${weakSkills.join(", ")}) are dragging down your score. Practise structured exam-technique drills.`,
      suggestedTopics: suggested,
    };
  }

  // Rule 3: High volatility → Consolidation
  if (avgVolatility > 0.4) {
    const volatileTopics = [...subject.topics]
      .sort((a, b) => b.volatility - a.volatility)
      .slice(0, 3)
      .map((t) => t.name);
    return {
      focusType: "Consolidation",
      reason: `Your performance is inconsistent across topics, suggesting knowledge gaps. A consolidation week focusing on active recall and spaced repetition will stabilise scores.`,
      suggestedTopics: volatileTopics,
    };
  }

  // Default
  const suggested = [...subject.topics]
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, 2)
    .map((t) => t.name);
  return {
    focusType: "Topic Drill",
    reason: `Keep up the steady progress. Focus on your weaker topics to push your overall mastery above 75%.`,
    suggestedTopics: suggested,
  };
}

// ── 3. Weakness Detection ─────────────────────────────────────────────────────

export function detectWeaknessPattern(topic: Topic): WeaknessDiagnosis {
  const { mastery, incorrectRate, volatility, lastActivityDaysAgo } = topic;

  // High error + high volatility → Concept Misunderstanding
  if (incorrectRate > 0.5 && volatility > 0.5) {
    return {
      pattern: "Concept Misunderstanding",
      description: `Frequent errors combined with inconsistent scores suggest a shaky conceptual foundation. Revisit core definitions before practising problems.`,
    };
  }

  // High error + stable (low volatility) → Careless Mistakes
  if (incorrectRate > 0.45 && volatility < 0.35) {
    return {
      pattern: "Careless Mistakes",
      description: `Stable but inaccurate pattern — you likely understand the concept but are losing marks to careless errors. Slow down and check your working.`,
    };
  }

  // Low mastery + low volatility → Stable Weak Foundation
  if (mastery < 50 && volatility < 0.3) {
    return {
      pattern: "Stable Weak Foundation",
      description: `Consistently underperforming. This is a core gap that needs systematic rebuilding from first principles.`,
    };
  }

  // Long inactivity
  if (lastActivityDaysAgo > 14) {
    return {
      pattern: "Knowledge Decay",
      description: `Not revised in ${lastActivityDaysAgo} days. What you knew is fading — a quick revision session will restore retention.`,
    };
  }

  return {
    pattern: "Progressing Well",
    description: `This topic is on track. Maintain your current practice frequency to consolidate gains.`,
  };
}

// ── 4. Study Planner ──────────────────────────────────────────────────────────

export function generateStudyPlan(
  subject: Subject,
  minutes: StudyDuration
): StudyActivity[] {
  const sorted = [...subject.topics].sort((a, b) => a.mastery - b.mastery);
  const weakest = sorted.slice(0, 3);
  const lowSkill = [...subject.examSkills].sort((a, b) => a.score - b.score)[0];

  if (minutes === 30) {
    return [
      {
        duration: 20,
        type: "topic-review",
        title: `Revise: ${weakest[0].name}`,
        description: `Focus on key formulas and worked examples. Aim to redo 5–8 past questions.`,
        topicId: weakest[0].id,
      },
      {
        duration: 10,
        type: "quiz",
        title: `Quick Quiz: ${weakest[0].name}`,
        description: `Test yourself on 3 questions to check understanding before moving on.`,
        topicId: weakest[0].id,
      },
    ];
  }

  if (minutes === 60) {
    return [
      {
        duration: 15,
        type: "topic-review",
        title: `Revise: ${weakest[0].name}`,
        description: `Go through your notes and 3–5 worked examples. Focus on understanding, not speed.`,
        topicId: weakest[0].id,
      },
      {
        duration: 15,
        type: "topic-review",
        title: `Revise: ${weakest[1]?.name ?? weakest[0].name}`,
        description: `Tackle the next weakest topic. Use the PEEL / working-out structure.`,
        topicId: weakest[1]?.id ?? weakest[0].id,
      },
      {
        duration: 15,
        type: "skill-drill",
        title: `Skill Drill: ${lowSkill.name}`,
        description: `Practice ${lowSkill.name} (currently ${lowSkill.score}%) with targeted exam-style exercises.`,
      },
      {
        duration: 15,
        type: "quiz",
        title: `Quiz: ${weakest[0].name}`,
        description: `Timed practice — 3 questions in under 15 minutes. Simulate exam conditions.`,
        topicId: weakest[0].id,
      },
    ];
  }

  // 90 minutes
  return [
    {
      duration: 20,
      type: "topic-review",
      title: `Deep Revise: ${weakest[0].name}`,
      description: `Comprehensive review — notes, 5 worked examples, identify all formula gaps.`,
      topicId: weakest[0].id,
    },
    {
      duration: 20,
      type: "topic-review",
      title: `Deep Revise: ${weakest[1]?.name ?? weakest[0].name}`,
      description: `Focus on the areas you kept getting wrong in past quizzes.`,
      topicId: weakest[1]?.id ?? weakest[0].id,
    },
    {
      duration: 20,
      type: "skill-drill",
      title: `Skill Drill: ${lowSkill.name}`,
      description: `Structured drill on ${lowSkill.name}. Use past-year papers for authenticity.`,
    },
    {
      duration: 15,
      type: "flashcard",
      title: `Active Recall: ${weakest[2]?.name ?? weakest[0].name}`,
      description: `No notes — test yourself on key facts and formulas from memory.`,
      topicId: weakest[2]?.id ?? weakest[0].id,
    },
    {
      duration: 15,
      type: "quiz",
      title: `Timed Quiz: Mixed Topics`,
      description: `3 questions covering your weakest topics. Strict time limit — 5 min per question.`,
    },
  ];
}

// ── 5. Post-quiz Adjustments ──────────────────────────────────────────────────

export function adjustTopicAfterQuiz(
  topic: Topic,
  correctCount: number
): Partial<Topic> {
  let newMastery: number;
  let newVolatility: number;

  if (correctCount === 3) {
    newMastery = Math.min(100, topic.mastery + 5);
    newVolatility = Math.max(0, parseFloat((topic.volatility - 0.05).toFixed(2)));
  } else if (correctCount === 2) {
    newMastery = Math.min(100, topic.mastery + 2);
    newVolatility = Math.max(0, parseFloat((topic.volatility - 0.02).toFixed(2)));
  } else {
    newMastery = Math.max(0, topic.mastery - 3);
    newVolatility = Math.min(1, parseFloat((topic.volatility + 0.08).toFixed(2)));
  }

  return {
    mastery: newMastery,
    volatility: newVolatility,
    lastActivityDaysAgo: 0,
    incorrectRate: parseFloat(((1 - correctCount / 3) * 0.4 + topic.incorrectRate * 0.6).toFixed(2)),
  };
}

export function adjustSkillAfterQuiz(
  skill: ExamSkill,
  wasCorrect: boolean
): number {
  if (wasCorrect) return Math.min(100, skill.score + 3);
  return Math.max(0, skill.score - 1);
}

export function getSubjectWeeklyTrend(subject: Subject): number[] {
  const avg = Math.round(
    subject.topics.reduce((a, t) => a + t.mastery, 0) / subject.topics.length
  );
  // Generate a plausible 6-week trend ending at current avg
  const base = Math.max(20, avg - 18);
  return [
    base,
    base + 3,
    base + 1,
    base + 6,
    avg - 2,
    avg,
  ];
}
