import { Concept } from "./mockData";

export function calculateDecayAdjustedMastery(concept: Concept): number {
  const { mastery, lastActivityDaysAgo } = concept;
  if (lastActivityDaysAgo <= 7) return mastery;
  const decayDays = lastActivityDaysAgo - 7;
  const decay = decayDays * 0.5;
  return Math.max(0, Math.round(mastery - decay));
}

export function calculatePriorityScore(concept: Concept): number {
  const adjustedMastery = calculateDecayAdjustedMastery(concept);
  const incorrectRate = 1 - concept.recentCorrect / concept.recentTotal;

  const masteryFactor = (100 - adjustedMastery) / 100;
  const volatilityFactor = concept.volatilityScore;
  const incorrectFactor = incorrectRate;

  return masteryFactor * 0.5 + volatilityFactor * 0.3 + incorrectFactor * 0.2;
}

export function generateRecommendationReason(concept: Concept): string {
  const adjustedMastery = calculateDecayAdjustedMastery(concept);
  const incorrectRate = 1 - concept.recentCorrect / concept.recentTotal;
  const reasons: string[] = [];

  if (adjustedMastery < 40) {
    reasons.push(
      `Your mastery in ${concept.name} is critically low at ${adjustedMastery}%. This topic needs immediate attention.`
    );
  } else if (adjustedMastery < 60) {
    reasons.push(
      `Your current mastery level of ${adjustedMastery}% in ${concept.name} is below the target threshold of 60%.`
    );
  }

  if (concept.lastActivityDaysAgo > 14) {
    const decayAmount = Math.round((concept.lastActivityDaysAgo - 7) * 0.5);
    reasons.push(
      `You haven't practiced in ${concept.lastActivityDaysAgo} days, which caused an estimated ${decayAmount}% retention decay.`
    );
  } else if (concept.lastActivityDaysAgo > 7) {
    reasons.push(
      `It's been ${concept.lastActivityDaysAgo} days since your last session — some forgetting may have already occurred.`
    );
  }

  if (concept.volatilityScore > 0.6) {
    reasons.push(
      `Your performance is highly inconsistent (volatility: ${Math.round(concept.volatilityScore * 100)}%), suggesting the underlying concepts aren't fully internalized yet.`
    );
  } else if (concept.volatilityScore > 0.35) {
    reasons.push(
      `Your scores vary noticeably between sessions (volatility: ${Math.round(concept.volatilityScore * 100)}%), indicating unstable understanding.`
    );
  }

  if (incorrectRate > 0.5) {
    reasons.push(
      `You're answering ${Math.round(incorrectRate * 100)}% of recent questions incorrectly — focused review is needed.`
    );
  } else if (incorrectRate > 0.3) {
    reasons.push(
      `You're still missing ${Math.round(incorrectRate * 100)}% of recent questions, which is worth addressing.`
    );
  }

  if (reasons.length === 0) {
    return `${concept.name} is progressing well. Continue regular review sessions to maintain your mastery level.`;
  }

  return reasons.join(" ");
}

export type TrendLabel = "Improving" | "Stable" | "Declining";

export function getTrendLabel(scores: { score: number }[]): TrendLabel {
  if (scores.length < 4) return "Stable";
  const half = Math.floor(scores.length / 2);
  const older = scores.slice(0, half);
  const recent = scores.slice(half);
  const olderAvg = older.reduce((a, b) => a + b.score, 0) / older.length;
  const recentAvg = recent.reduce((a, b) => a + b.score, 0) / recent.length;
  const diff = recentAvg - olderAvg;
  if (diff > 4) return "Improving";
  if (diff < -4) return "Declining";
  return "Stable";
}

export function getMasteryLabel(mastery: number): "Strong" | "Moderate" | "Weak" {
  if (mastery >= 75) return "Strong";
  if (mastery >= 50) return "Moderate";
  return "Weak";
}

export function getOverallMastery(concepts: Concept[]): number {
  const adjusted = concepts.map(calculateDecayAdjustedMastery);
  return Math.round(adjusted.reduce((a, b) => a + b, 0) / adjusted.length);
}
