// ── Types ────────────────────────────────────────────────────────────────────

export interface Topic {
  id: string;
  name: string;
  mastery: number;
  lastActivityDaysAgo: number;
  volatility: number;
  incorrectRate: number;
}

export interface ExamSkill {
  name: string;
  score: number;
}

export interface Subject {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  description: string;
  gradientFrom: string;
  gradientTo: string;
  accentColor: string;
  topics: Topic[];
  examSkills: ExamSkill[];
}

export type QuestionType =
  | "direct"
  | "multi-step"
  | "exam-style"
  | "grammar"
  | "inference"
  | "writing"
  | "recall"
  | "application"
  | "data"
  | "explain";

export interface QuizQuestion {
  id: string;
  topicId: string;
  type: QuestionType;
  typeLabel: string;
  skillAffected: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
}

// ── Mock Subjects ─────────────────────────────────────────────────────────────

export const oLevelSubjects: Subject[] = [
  {
    id: "emath",
    name: "Elementary Mathematics",
    shortName: "E-Math",
    icon: "📐",
    description: "Numbers, algebra, geometry and statistics",
    gradientFrom: "#4f46e5",
    gradientTo: "#2563eb",
    accentColor: "indigo",
    topics: [
      { id: "emath-algebra", name: "Algebra", mastery: 72, lastActivityDaysAgo: 3, volatility: 0.25, incorrectRate: 0.28 },
      { id: "emath-quadratic", name: "Quadratic Equations", mastery: 55, lastActivityDaysAgo: 9, volatility: 0.45, incorrectRate: 0.45 },
      { id: "emath-simultaneous", name: "Simultaneous Equations", mastery: 48, lastActivityDaysAgo: 14, volatility: 0.38, incorrectRate: 0.52 },
      { id: "emath-geometry", name: "Geometry", mastery: 63, lastActivityDaysAgo: 5, volatility: 0.30, incorrectRate: 0.37 },
      { id: "emath-trig", name: "Trigonometry", mastery: 41, lastActivityDaysAgo: 20, volatility: 0.55, incorrectRate: 0.59 },
      { id: "emath-stats", name: "Statistics", mastery: 78, lastActivityDaysAgo: 2, volatility: 0.18, incorrectRate: 0.22 },
      { id: "emath-probability", name: "Probability", mastery: 65, lastActivityDaysAgo: 7, volatility: 0.32, incorrectRate: 0.35 },
      { id: "emath-mensuration", name: "Mensuration", mastery: 52, lastActivityDaysAgo: 11, volatility: 0.42, incorrectRate: 0.48 },
    ],
    examSkills: [
      { name: "Concept Accuracy", score: 71 },
      { name: "Problem Solving", score: 58 },
      { name: "Multi-step Questions", score: 44 },
      { name: "Time Management", score: 62 },
    ],
  },
  {
    id: "english",
    name: "English Language",
    shortName: "English",
    icon: "📝",
    description: "Writing, comprehension and language skills",
    gradientFrom: "#059669",
    gradientTo: "#10b981",
    accentColor: "emerald",
    topics: [
      { id: "eng-editing", name: "Editing", mastery: 69, lastActivityDaysAgo: 4, volatility: 0.28, incorrectRate: 0.31 },
      { id: "eng-situational", name: "Situational Writing", mastery: 55, lastActivityDaysAgo: 10, volatility: 0.40, incorrectRate: 0.45 },
      { id: "eng-continuous", name: "Continuous Writing", mastery: 48, lastActivityDaysAgo: 15, volatility: 0.35, incorrectRate: 0.52 },
      { id: "eng-comprehension", name: "Comprehension", mastery: 61, lastActivityDaysAgo: 6, volatility: 0.30, incorrectRate: 0.39 },
      { id: "eng-summary", name: "Summary Writing", mastery: 43, lastActivityDaysAgo: 18, volatility: 0.50, incorrectRate: 0.57 },
    ],
    examSkills: [
      { name: "Grammar Accuracy", score: 67 },
      { name: "Vocabulary Range", score: 52 },
      { name: "Structure & Organisation", score: 71 },
      { name: "Inference & Interpretation", score: 45 },
    ],
  },
  {
    id: "science",
    name: "Combined Science",
    shortName: "Science",
    icon: "🔬",
    description: "Physics, Chemistry and Biology fundamentals",
    gradientFrom: "#7c3aed",
    gradientTo: "#a855f7",
    accentColor: "violet",
    topics: [
      { id: "sci-cells", name: "Cells & Organisation", mastery: 74, lastActivityDaysAgo: 3, volatility: 0.20, incorrectRate: 0.26 },
      { id: "sci-reactions", name: "Chemical Reactions", mastery: 52, lastActivityDaysAgo: 12, volatility: 0.42, incorrectRate: 0.48 },
      { id: "sci-electricity", name: "Electricity", mastery: 38, lastActivityDaysAgo: 22, volatility: 0.60, incorrectRate: 0.62 },
      { id: "sci-forces", name: "Forces", mastery: 65, lastActivityDaysAgo: 5, volatility: 0.28, incorrectRate: 0.35 },
      { id: "sci-energy", name: "Energy", mastery: 58, lastActivityDaysAgo: 8, volatility: 0.38, incorrectRate: 0.42 },
      { id: "sci-acids", name: "Acids & Bases", mastery: 45, lastActivityDaysAgo: 16, volatility: 0.50, incorrectRate: 0.55 },
      { id: "sci-human", name: "Human Systems", mastery: 71, lastActivityDaysAgo: 4, volatility: 0.22, incorrectRate: 0.29 },
    ],
    examSkills: [
      { name: "Concept Recall", score: 68 },
      { name: "Application Questions", score: 48 },
      { name: "Data Interpretation", score: 41 },
      { name: "Explanation Quality", score: 55 },
    ],
  },
];

// ── Quiz Questions ────────────────────────────────────────────────────────────

export const oLevelQuizQuestions: Record<string, QuizQuestion[]> = {
  // ── E-Math ──────────────────────────────────────────────────────────────────
  "emath-algebra": [
    {
      id: "alg-1", topicId: "emath-algebra", type: "direct", typeLabel: "Direct",
      skillAffected: "Concept Accuracy",
      question: "Simplify: 3x² − 2x + 5 − (x² + 4x − 3)",
      options: ["2x² − 6x + 8", "2x² + 6x + 8", "4x² − 6x + 2", "2x² − 6x + 2"],
      correctIndex: 0,
    },
    {
      id: "alg-2", topicId: "emath-algebra", type: "multi-step", typeLabel: "Multi-step",
      skillAffected: "Problem Solving",
      question: "If f(x) = 2x² − 3x and g(x) = x + 4, find f(g(2)).",
      options: ["30", "42", "54", "66"],
      correctIndex: 2,
    },
    {
      id: "alg-3", topicId: "emath-algebra", type: "exam-style", typeLabel: "Exam Style",
      skillAffected: "Multi-step Questions",
      question: "A rectangle has perimeter (4x + 6) cm and one side (x − 1) cm. Find its area.",
      options: ["x² + 3x − 4", "x² − 3x + 4", "x² + 4x − 4", "x² − 4x + 3"],
      correctIndex: 0,
    },
  ],
  "emath-quadratic": [
    {
      id: "quad-1", topicId: "emath-quadratic", type: "direct", typeLabel: "Direct",
      skillAffected: "Concept Accuracy",
      question: "Solve: x² − 5x + 6 = 0",
      options: ["x = 2 or x = 3", "x = −2 or x = −3", "x = 1 or x = 6", "x = −1 or x = −6"],
      correctIndex: 0,
    },
    {
      id: "quad-2", topicId: "emath-quadratic", type: "multi-step", typeLabel: "Multi-step",
      skillAffected: "Problem Solving",
      question: "Two numbers sum to 10 and their product is 21. Find the larger number.",
      options: ["3", "5", "7", "9"],
      correctIndex: 2,
    },
    {
      id: "quad-3", topicId: "emath-quadratic", type: "exam-style", typeLabel: "Exam Style",
      skillAffected: "Multi-step Questions",
      question: "Height of a ball: h = −5t² + 20t metres. At what times is h = 15 m?",
      options: ["t = 1 or t = 3", "t = 2 or t = 4", "t = 1.5 or t = 2.5", "t = 0.5 or t = 3.5"],
      correctIndex: 0,
    },
  ],
  "emath-simultaneous": [
    {
      id: "sim-1", topicId: "emath-simultaneous", type: "direct", typeLabel: "Direct",
      skillAffected: "Concept Accuracy",
      question: "Solve: 2x + y = 7 and x − y = 2",
      options: ["x = 3, y = 1", "x = 2, y = 3", "x = 4, y = −1", "x = 1, y = 5"],
      correctIndex: 0,
    },
    {
      id: "sim-2", topicId: "emath-simultaneous", type: "multi-step", typeLabel: "Multi-step",
      skillAffected: "Problem Solving",
      question: "$8 and $12 tickets sold, 50 total for $480. How many $8 tickets were sold?",
      options: ["30", "20", "25", "15"],
      correctIndex: 0,
    },
    {
      id: "sim-3", topicId: "emath-simultaneous", type: "exam-style", typeLabel: "Exam Style",
      skillAffected: "Multi-step Questions",
      question: "A rectangle's length is 3 more than its width. Perimeter = 46 cm. Find the area.",
      options: ["130 cm²", "120 cm²", "140 cm²", "100 cm²"],
      correctIndex: 0,
    },
  ],
  "emath-geometry": [
    {
      id: "geo-1", topicId: "emath-geometry", type: "direct", typeLabel: "Direct",
      skillAffected: "Concept Accuracy",
      question: "An inscribed angle in a circle is 35°. What is the central angle on the same arc?",
      options: ["70°", "35°", "17.5°", "105°"],
      correctIndex: 0,
    },
    {
      id: "geo-2", topicId: "emath-geometry", type: "multi-step", typeLabel: "Multi-step",
      skillAffected: "Problem Solving",
      question: "Two parallel lines cut by a transversal. One co-interior angle is 65°. Find the other.",
      options: ["115°", "65°", "25°", "130°"],
      correctIndex: 0,
    },
    {
      id: "geo-3", topicId: "emath-geometry", type: "exam-style", typeLabel: "Exam Style",
      skillAffected: "Multi-step Questions",
      question: "A chord is 8 cm from the centre of a circle with radius 10 cm. Find the chord's length.",
      options: ["12 cm", "6 cm", "8 cm", "10 cm"],
      correctIndex: 0,
    },
  ],
  "emath-trig": [
    {
      id: "trig-1", topicId: "emath-trig", type: "direct", typeLabel: "Direct",
      skillAffected: "Concept Accuracy",
      question: "In a right triangle: opposite = 5, hypotenuse = 13. Find sin θ.",
      options: ["5/13", "12/13", "5/12", "13/5"],
      correctIndex: 0,
    },
    {
      id: "trig-2", topicId: "emath-trig", type: "multi-step", typeLabel: "Multi-step",
      skillAffected: "Problem Solving",
      question: "From 50 m away from a building's base, the angle of elevation is 30°. Find the height.",
      options: ["28.9 m", "43.3 m", "50.0 m", "57.7 m"],
      correctIndex: 0,
    },
    {
      id: "trig-3", topicId: "emath-trig", type: "exam-style", typeLabel: "Exam Style",
      skillAffected: "Time Management",
      question: "A travels 5 km North to B, then 12 km East to C. Find angle ACB.",
      options: ["22.6°", "67.4°", "45.0°", "33.7°"],
      correctIndex: 0,
    },
  ],
  "emath-stats": [
    {
      id: "stat-1", topicId: "emath-stats", type: "direct", typeLabel: "Direct",
      skillAffected: "Concept Accuracy",
      question: "Find the mean of: 3, 5, 7, 9, 11",
      options: ["7", "6", "8", "9"],
      correctIndex: 0,
    },
    {
      id: "stat-2", topicId: "emath-stats", type: "multi-step", typeLabel: "Multi-step",
      skillAffected: "Problem Solving",
      question: "5 scores: 62, 75, 81, 68, 74. A 6th score makes the mean 74. Find the 6th score.",
      options: ["84", "78", "90", "74"],
      correctIndex: 0,
    },
    {
      id: "stat-3", topicId: "emath-stats", type: "exam-style", typeLabel: "Exam Style",
      skillAffected: "Multi-step Questions",
      question: "Cumulative frequency graph shows Q₁ = 45, Q₃ = 75. Find the IQR.",
      options: ["30", "45", "60", "75"],
      correctIndex: 0,
    },
  ],
  "emath-probability": [
    {
      id: "prob-1", topicId: "emath-probability", type: "direct", typeLabel: "Direct",
      skillAffected: "Concept Accuracy",
      question: "A bag has 4 red, 3 blue, 2 green balls. Find P(red).",
      options: ["4/9", "4/7", "1/4", "2/9"],
      correctIndex: 0,
    },
    {
      id: "prob-2", topicId: "emath-probability", type: "multi-step", typeLabel: "Multi-step",
      skillAffected: "Problem Solving",
      question: "Two dice are rolled. Find P(sum > 9).",
      options: ["1/6", "1/4", "1/9", "1/12"],
      correctIndex: 0,
    },
    {
      id: "prob-3", topicId: "emath-probability", type: "exam-style", typeLabel: "Exam Style",
      skillAffected: "Multi-step Questions",
      question: "30 students: 15 play football, 12 play basketball, 5 play both. P(exactly one sport)?",
      options: ["17/30", "22/30", "5/30", "12/30"],
      correctIndex: 0,
    },
  ],
  "emath-mensuration": [
    {
      id: "mens-1", topicId: "emath-mensuration", type: "direct", typeLabel: "Direct",
      skillAffected: "Concept Accuracy",
      question: "A cylinder has radius 5 cm and height 10 cm. Find its volume.",
      options: ["250π cm³", "100π cm³", "500π cm³", "150π cm³"],
      correctIndex: 0,
    },
    {
      id: "mens-2", topicId: "emath-mensuration", type: "multi-step", typeLabel: "Multi-step",
      skillAffected: "Problem Solving",
      question: "A cone has radius 6 cm and slant height 10 cm. Find its total surface area.",
      options: ["96π cm²", "60π cm²", "36π cm²", "120π cm²"],
      correctIndex: 0,
    },
    {
      id: "mens-3", topicId: "emath-mensuration", type: "exam-style", typeLabel: "Exam Style",
      skillAffected: "Multi-step Questions",
      question: "A pool is 25 m × 10 m × 2 m. It is filled to 80% capacity. Find the volume of water.",
      options: ["400 m³", "500 m³", "300 m³", "450 m³"],
      correctIndex: 0,
    },
  ],

  // ── English ─────────────────────────────────────────────────────────────────
  "eng-editing": [
    {
      id: "edit-1", topicId: "eng-editing", type: "grammar", typeLabel: "Grammar",
      skillAffected: "Grammar Accuracy",
      question: "Identify the error: 'The committee have reached their decision.'",
      options: ["'have' should be 'has'", "'their' should be 'its'", "'reached' should be 'reach'", "No error"],
      correctIndex: 0,
    },
    {
      id: "edit-2", topicId: "eng-editing", type: "grammar", typeLabel: "Grammar",
      skillAffected: "Grammar Accuracy",
      question: "Identify the error: 'Neither the teacher nor the students was present.'",
      options: ["'was' should be 'were'", "'are' should be 'was'", "'Neither' should be 'Either'", "No error"],
      correctIndex: 0,
    },
    {
      id: "edit-3", topicId: "eng-editing", type: "grammar", typeLabel: "Grammar",
      skillAffected: "Grammar Accuracy",
      question: "Identify the error: 'She asked him that where he had been.'",
      options: ["Remove 'that'", "'where' should be 'where's'", "'had been' should be 'was'", "No error"],
      correctIndex: 0,
    },
  ],
  "eng-situational": [
    {
      id: "sit-1", topicId: "eng-situational", type: "writing", typeLabel: "Writing",
      skillAffected: "Structure & Organisation",
      question: "What is the primary purpose of a formal letter of complaint?",
      options: ["To request a refund only", "To inform and seek resolution", "To express personal feelings", "To entertain the reader"],
      correctIndex: 1,
    },
    {
      id: "sit-2", topicId: "eng-situational", type: "writing", typeLabel: "Writing",
      skillAffected: "Structure & Organisation",
      question: "In situational writing, which element must appear across ALL formats?",
      options: ["A formal signature block", "Purpose-driven content for context", "Bullet-pointed paragraphs", "A catchy headline"],
      correctIndex: 1,
    },
    {
      id: "sit-3", topicId: "eng-situational", type: "writing", typeLabel: "Exam Style",
      skillAffected: "Vocabulary Range",
      question: "Writing to your principal about canteen improvements. Which opening suits best?",
      options: ["Hi Principal, I wanna suggest…", "Dear Principal, I am writing to propose…", "To Whom It May Concern, The canteen is bad…", "Hey, please improve the canteen."],
      correctIndex: 1,
    },
  ],
  "eng-comprehension": [
    {
      id: "comp-1", topicId: "eng-comprehension", type: "inference", typeLabel: "Inference",
      skillAffected: "Inference & Interpretation",
      question: "When making an inference from a passage, you should:",
      options: ["Copy the text directly", "Use textual clues and your reasoning", "Add new ideas not in the passage", "Summarise the entire passage"],
      correctIndex: 1,
    },
    {
      id: "comp-2", topicId: "eng-comprehension", type: "inference", typeLabel: "Vocabulary",
      skillAffected: "Vocabulary Range",
      question: "'Despite the torrential rain, the market remained bustling.' What can be inferred?",
      options: ["Sellers had packed up and left", "Customers were undeterred by the weather", "The market area was fully covered", "Prices had been reduced"],
      correctIndex: 1,
    },
    {
      id: "comp-3", topicId: "eng-comprehension", type: "inference", typeLabel: "Inference",
      skillAffected: "Inference & Interpretation",
      question: "The word 'exacerbate' in the passage most likely means:",
      options: ["To gradually improve", "To significantly worsen", "To temporarily delay", "To quietly ignore"],
      correctIndex: 1,
    },
  ],
  "eng-continuous": [
    {
      id: "cont-1", topicId: "eng-continuous", type: "writing", typeLabel: "Technique",
      skillAffected: "Vocabulary Range",
      question: "Which opening best creates immediate impact in a narrative essay?",
      options: ["'This essay is about a stormy day…'", "'On a stormy October night, lightning split the old oak in two.'", "'There are many reasons why storms are dangerous.'", "'In conclusion, storms can be very scary.'"],
      correctIndex: 1,
    },
    {
      id: "cont-2", topicId: "eng-continuous", type: "writing", typeLabel: "Structure",
      skillAffected: "Structure & Organisation",
      question: "In argumentative writing, 'PEEL' stands for:",
      options: ["Point, Example, Evidence, Link", "Point, Explain, Evidence, Link", "Point, Example, Evaluate, Link", "Purpose, Evidence, Explain, Link"],
      correctIndex: 1,
    },
    {
      id: "cont-3", topicId: "eng-continuous", type: "writing", typeLabel: "Language",
      skillAffected: "Vocabulary Range",
      question: "Which sentence shows the most effective imagery?",
      options: ["'She was very sad.'", "'The girl cried a lot that day.'", "'Tears carved silent rivers down her hollow cheeks.'", "'She felt extremely sad and kept crying.'"],
      correctIndex: 2,
    },
  ],
  "eng-summary": [
    {
      id: "sum-1", topicId: "eng-summary", type: "writing", typeLabel: "Technique",
      skillAffected: "Structure & Organisation",
      question: "When writing a summary for O-Level, you must:",
      options: ["Include your own opinions freely", "Use only key points from the passage", "Copy whole sentences from the text", "Add relevant examples not in the passage"],
      correctIndex: 1,
    },
    {
      id: "sum-2", topicId: "eng-summary", type: "grammar", typeLabel: "Grammar",
      skillAffected: "Grammar Accuracy",
      question: "Which linking word best signals contrast between two ideas?",
      options: ["Furthermore", "However", "Therefore", "In addition"],
      correctIndex: 1,
    },
    {
      id: "sum-3", topicId: "eng-summary", type: "inference", typeLabel: "Inference",
      skillAffected: "Inference & Interpretation",
      question: "A passage has 5 main ideas but you may only include 3. How do you choose?",
      options: ["Take the first three chronologically", "Select the most relevant to the summary question", "Pick the sentences with the most complex vocabulary", "Choose the longest sentences"],
      correctIndex: 1,
    },
  ],

  // ── Science ─────────────────────────────────────────────────────────────────
  "sci-cells": [
    {
      id: "cell-1", topicId: "sci-cells", type: "recall", typeLabel: "Recall",
      skillAffected: "Concept Recall",
      question: "Which organelle is known as the 'powerhouse of the cell'?",
      options: ["Ribosome", "Nucleus", "Mitochondria", "Chloroplast"],
      correctIndex: 2,
    },
    {
      id: "cell-2", topicId: "sci-cells", type: "application", typeLabel: "Application",
      skillAffected: "Application Questions",
      question: "A cell is placed in a hypertonic solution. What will happen to it?",
      options: ["It swells and may burst", "It shrinks as water leaves by osmosis", "It remains unchanged", "It divides faster"],
      correctIndex: 1,
    },
    {
      id: "cell-3", topicId: "sci-cells", type: "explain", typeLabel: "Explain Why",
      skillAffected: "Explanation Quality",
      question: "Why do plant cells NOT burst when placed in a hypotonic solution?",
      options: ["Their cell walls resist the pressure built up", "They have no vacuole to absorb water", "Their membranes are much thicker", "They absorb less water than animal cells"],
      correctIndex: 0,
    },
  ],
  "sci-reactions": [
    {
      id: "react-1", topicId: "sci-reactions", type: "recall", typeLabel: "Recall",
      skillAffected: "Concept Recall",
      question: "Which combination confirms that a chemical reaction has occurred?",
      options: ["Only a change in state", "Production of a gas and a colour change", "Physical mixing of substances", "Change in shape only"],
      correctIndex: 1,
    },
    {
      id: "react-2", topicId: "sci-reactions", type: "application", typeLabel: "Application",
      skillAffected: "Application Questions",
      question: "Magnesium burns in oxygen. What is the correct product formula?",
      options: ["MgO", "Mg₂O", "MgO₂", "Mg₂O₂"],
      correctIndex: 0,
    },
    {
      id: "react-3", topicId: "sci-reactions", type: "data", typeLabel: "Data",
      skillAffected: "Data Interpretation",
      question: "CO₂ production doubles every 10°C rise. This is best explained by:",
      options: ["More reactant molecules being added", "Increased activation energy required", "Higher collision frequency and energy", "Less catalyst being needed"],
      correctIndex: 2,
    },
  ],
  "sci-electricity": [
    {
      id: "elec-1", topicId: "sci-electricity", type: "recall", typeLabel: "Recall",
      skillAffected: "Concept Recall",
      question: "In a series circuit, if one bulb blows:",
      options: ["The remaining bulbs glow brighter", "All bulbs go out", "The other bulbs stay the same", "Only adjacent bulbs go out"],
      correctIndex: 1,
    },
    {
      id: "elec-2", topicId: "sci-electricity", type: "application", typeLabel: "Calculation",
      skillAffected: "Application Questions",
      question: "Using V = IR: Voltage = 12 V, Resistance = 4 Ω. Find the current.",
      options: ["3 A", "4 A", "48 A", "0.3 A"],
      correctIndex: 0,
    },
    {
      id: "elec-3", topicId: "sci-electricity", type: "data", typeLabel: "Data",
      skillAffected: "Data Interpretation",
      question: "An ammeter reads 2 A and a voltmeter reads 6 V. Power dissipated = ?",
      options: ["12 W", "3 W", "6 W", "8 W"],
      correctIndex: 0,
    },
  ],
  "sci-forces": [
    {
      id: "force-1", topicId: "sci-forces", type: "recall", typeLabel: "Recall",
      skillAffected: "Concept Recall",
      question: "Newton's First Law states that an object will:",
      options: ["Always move in circular paths", "Stay at rest or move uniformly unless acted on by an unbalanced force", "Accelerate in proportion to applied force", "Exert equal and opposite forces always"],
      correctIndex: 1,
    },
    {
      id: "force-2", topicId: "sci-forces", type: "application", typeLabel: "Calculation",
      skillAffected: "Application Questions",
      question: "A 10 kg object accelerates at 3 m/s². What is the net force acting on it?",
      options: ["30 N", "10 N", "3 N", "300 N"],
      correctIndex: 0,
    },
    {
      id: "force-3", topicId: "sci-forces", type: "explain", typeLabel: "Explain Why",
      skillAffected: "Explanation Quality",
      question: "Why does a person feel weightless during free fall?",
      options: ["Gravity stops acting on the person", "The normal contact force from the floor becomes zero", "The person's mass decreases", "Air resistance fully balances gravity"],
      correctIndex: 1,
    },
  ],
  "sci-energy": [
    {
      id: "energy-1", topicId: "sci-energy", type: "recall", typeLabel: "Recall",
      skillAffected: "Concept Recall",
      question: "What type of energy does a compressed spring store?",
      options: ["Kinetic energy", "Gravitational PE", "Elastic potential energy", "Thermal energy"],
      correctIndex: 2,
    },
    {
      id: "energy-2", topicId: "sci-energy", type: "application", typeLabel: "Calculation",
      skillAffected: "Application Questions",
      question: "A 2 kg ball is at height 10 m. Find its gravitational PE. (g = 10 m/s²)",
      options: ["200 J", "100 J", "20 J", "2000 J"],
      correctIndex: 0,
    },
    {
      id: "energy-3", topicId: "sci-energy", type: "data", typeLabel: "Data",
      skillAffected: "Data Interpretation",
      question: "A machine inputs 500 J and outputs 350 J as useful work. What is its efficiency?",
      options: ["70%", "35%", "50%", "143%"],
      correctIndex: 0,
    },
  ],
  "sci-acids": [
    {
      id: "acid-1", topicId: "sci-acids", type: "recall", typeLabel: "Recall",
      skillAffected: "Concept Recall",
      question: "What is the pH of a neutral solution at 25°C?",
      options: ["0", "7", "14", "10"],
      correctIndex: 1,
    },
    {
      id: "acid-2", topicId: "sci-acids", type: "application", typeLabel: "Application",
      skillAffected: "Application Questions",
      question: "Hydrochloric acid reacts with sodium hydroxide. The products are:",
      options: ["NaCl + H₂O", "NaOH + HCl₂", "Na + H₂O + Cl", "NaCl₂ + H"],
      correctIndex: 0,
    },
    {
      id: "acid-3", topicId: "sci-acids", type: "explain", typeLabel: "Explain Why",
      skillAffected: "Explanation Quality",
      question: "Universal indicator turns red in a solution. This indicates:",
      options: ["pH 7 — neutral", "A strong base (pH > 7)", "A strong acid (pH 1–3)", "pH exactly 14"],
      correctIndex: 2,
    },
  ],
  "sci-human": [
    {
      id: "human-1", topicId: "sci-human", type: "recall", typeLabel: "Recall",
      skillAffected: "Concept Recall",
      question: "Which heart chamber pumps oxygenated blood to the entire body?",
      options: ["Right atrium", "Right ventricle", "Left atrium", "Left ventricle"],
      correctIndex: 3,
    },
    {
      id: "human-2", topicId: "sci-human", type: "application", typeLabel: "Application",
      skillAffected: "Application Questions",
      question: "A patient has blocked coronary arteries. The primary concern is:",
      options: ["Reduced oxygen delivery to the brain", "Reduced oxygen to the heart muscle", "Reduced oxygen exchange in the lungs", "Reduced rate of digestion"],
      correctIndex: 1,
    },
    {
      id: "human-3", topicId: "sci-human", type: "explain", typeLabel: "Explain Why",
      skillAffected: "Explanation Quality",
      question: "Why does the left ventricle have thicker walls than the right ventricle?",
      options: ["It pumps blood only to nearby lungs", "It pumps blood to the whole body, requiring greater force", "It receives a larger volume of blood", "It developed thicker walls through evolution"],
      correctIndex: 1,
    },
  ],
};
