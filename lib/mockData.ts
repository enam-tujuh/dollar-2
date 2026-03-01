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

export interface PracticeQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
}

export const mockPracticeQuestions: Record<string, PracticeQuestion[]> = {
  algebra: [
    {
      id: "alg-1",
      question: "Solve for x:  2x + 6 = 14",
      options: ["x = 3", "x = 4", "x = 5", "x = 10"],
      correctIndex: 1,
    },
    {
      id: "alg-2",
      question: "What is the slope of y = 3x − 7?",
      options: ["−7", "3", "7", "−3"],
      correctIndex: 1,
    },
    {
      id: "alg-3",
      question: "Which correctly factors x² − 9?",
      options: ["(x+3)(x+3)", "(x−3)(x−3)", "(x+3)(x−3)", "(x+9)(x−1)"],
      correctIndex: 2,
    },
  ],
  calculus: [
    {
      id: "cal-1",
      question: "What is the derivative of x³?",
      options: ["x²", "3x²", "3x", "x³"],
      correctIndex: 1,
    },
    {
      id: "cal-2",
      question: "∫ 2x dx = ?",
      options: ["x²", "x² + C", "2x² + C", "2 + C"],
      correctIndex: 1,
    },
    {
      id: "cal-3",
      question: "What is the derivative of sin(x)?",
      options: ["−sin(x)", "−cos(x)", "cos(x)", "tan(x)"],
      correctIndex: 2,
    },
  ],
  probability: [
    {
      id: "prob-1",
      question: "A fair coin is flipped 3 times. What is P(all heads)?",
      options: ["1/2", "1/4", "1/8", "1/6"],
      correctIndex: 2,
    },
    {
      id: "prob-2",
      question: "P(A ∪ B) = P(A) + P(B) − ?",
      options: ["P(A)", "P(B)", "P(A ∩ B)", "1"],
      correctIndex: 2,
    },
    {
      id: "prob-3",
      question: "P(A) = 0.3, P(B) = 0.4, A and B independent. P(A ∩ B) = ?",
      options: ["0.7", "0.1", "0.12", "0.34"],
      correctIndex: 2,
    },
  ],
  "linear-algebra": [
    {
      id: "la-1",
      question: "What is the determinant of [[2, 1], [4, 3]]?",
      options: ["2", "10", "6", "4"],
      correctIndex: 0,
    },
    {
      id: "la-2",
      question: "Which operation is NOT generally defined for matrices?",
      options: ["Addition", "Multiplication", "Division", "Transposition"],
      correctIndex: 2,
    },
    {
      id: "la-3",
      question: "An identity matrix has 1s on the ___.",
      options: ["anti-diagonal", "first row", "main diagonal", "last column"],
      correctIndex: 2,
    },
  ],
  statistics: [
    {
      id: "stat-1",
      question: "A p-value of 0.03 (α = 0.05) means you should:",
      options: [
        "Reject the null hypothesis",
        "Fail to reject H₀",
        "Accept H₀ as true",
        "Run the test again",
      ],
      correctIndex: 0,
    },
    {
      id: "stat-2",
      question: "Standard deviation equals the square root of:",
      options: ["Mean", "Range", "Variance", "Median"],
      correctIndex: 2,
    },
    {
      id: "stat-3",
      question: "Which measure of center is most affected by outliers?",
      options: ["Median", "Mode", "Mean", "IQR"],
      correctIndex: 2,
    },
  ],
  "diff-eq": [
    {
      id: "de-1",
      question: "A first-order ODE has how many arbitrary constants in its general solution?",
      options: ["0", "1", "2", "3"],
      correctIndex: 1,
    },
    {
      id: "de-2",
      question: "The ODE dy/dx = ky has what type of solution?",
      options: ["Polynomial", "Trigonometric", "Exponential", "Logarithmic"],
      correctIndex: 2,
    },
    {
      id: "de-3",
      question: "Which method is used to solve separable ODEs?",
      options: [
        "Integration by parts",
        "Separation of variables",
        "Laplace transform",
        "Euler's method",
      ],
      correctIndex: 1,
    },
  ],
};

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
