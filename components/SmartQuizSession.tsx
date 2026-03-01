"use client";

import { useState, useEffect } from "react";
import { Subject, QuizQuestion, oLevelQuizQuestions } from "@/lib/oLevelData";
import { adjustTopicAfterQuiz, adjustSkillAfterQuiz } from "@/lib/oLevelModel";
import { Topic, ExamSkill } from "@/lib/oLevelData";

interface SmartQuizSessionProps {
  subject: Subject | null;
  topicId: string | null;
  onClose: () => void;
  onComplete: (
    topicId: string,
    topicUpdates: Partial<Topic>,
    skillUpdates: Record<string, number>,
    correctCount: number
  ) => void;
}

type Phase = "questions" | "results";

const questionTypeBadge: Record<string, { bg: string; text: string }> = {
  direct:       { bg: "bg-blue-100",   text: "text-blue-700" },
  "multi-step": { bg: "bg-indigo-100", text: "text-indigo-700" },
  "exam-style": { bg: "bg-violet-100", text: "text-violet-700" },
  grammar:      { bg: "bg-emerald-100",text: "text-emerald-700" },
  inference:    { bg: "bg-teal-100",   text: "text-teal-700" },
  writing:      { bg: "bg-cyan-100",   text: "text-cyan-700" },
  recall:       { bg: "bg-orange-100", text: "text-orange-700" },
  application:  { bg: "bg-amber-100",  text: "text-amber-700" },
  data:         { bg: "bg-rose-100",   text: "text-rose-700" },
  explain:      { bg: "bg-purple-100", text: "text-purple-700" },
};

export default function SmartQuizSession({
  subject,
  topicId,
  onClose,
  onComplete,
}: SmartQuizSessionProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [phase, setPhase] = useState<Phase>("questions");

  useEffect(() => {
    if (subject) {
      document.body.style.overflow = "hidden";
      setAnswers({});
      setPhase("questions");
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [subject, topicId]);

  if (!subject) return null;

  // Build question list
  let questions: QuizQuestion[] = [];
  if (topicId) {
    questions = oLevelQuizQuestions[topicId] ?? [];
  } else {
    // Pick 1 question from each of the 3 weakest topics
    const weakest = [...subject.topics]
      .sort((a, b) => a.mastery - b.mastery)
      .slice(0, 3);
    for (const t of weakest) {
      const tqs = oLevelQuizQuestions[t.id];
      if (tqs && tqs.length > 0) questions.push(tqs[0]);
    }
  }

  const resolvedTopicId =
    topicId ?? subject.topics.sort((a, b) => a.mastery - b.mastery)[0].id;
  const resolvedTopic =
    subject.topics.find((t) => t.id === resolvedTopicId) ?? subject.topics[0];

  const allAnswered = Object.keys(answers).length === questions.length;
  const correctCount = questions.filter(
    (q, i) => answers[i] === q.correctIndex
  ).length;

  const topicUpdates = adjustTopicAfterQuiz(resolvedTopic, correctCount);
  const masteryDelta = (topicUpdates.mastery ?? resolvedTopic.mastery) - resolvedTopic.mastery;

  // Compute skill updates based on each answered question
  const skillUpdates: Record<string, number> = {};
  if (phase === "results") {
    questions.forEach((q, i) => {
      const skill = subject.examSkills.find((s) => s.name === q.skillAffected);
      if (!skill) return;
      const prev = skillUpdates[skill.name] ?? skill.score;
      skillUpdates[skill.name] = adjustSkillAfterQuiz(
        { name: skill.name, score: prev },
        answers[i] === q.correctIndex
      );
    });
  }

  const scoreConfig = (() => {
    if (correctCount === questions.length)
      return {
        emoji: "🎉",
        label: "Perfect!",
        color: "text-emerald-600",
        bg: "bg-emerald-50 border-emerald-200",
      };
    if (correctCount >= Math.ceil(questions.length * 0.6))
      return {
        emoji: "👍",
        label: "Good work",
        color: "text-amber-600",
        bg: "bg-amber-50 border-amber-200",
      };
    return {
      emoji: "📚",
      label: "Keep practising",
      color: "text-rose-600",
      bg: "bg-rose-50 border-rose-200",
    };
  })();

  const handleDone = () => {
    onComplete(resolvedTopicId, topicUpdates, skillUpdates, correctCount);
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/55 z-60 modal-overlay"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-60 flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none">
        <div
          className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl pointer-events-auto modal-panel max-h-[93vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Handle */}
          <div className="flex justify-center pt-3 pb-1 sm:hidden shrink-0">
            <div className="w-10 h-1 bg-gray-200 rounded-full" />
          </div>

          {/* Header */}
          <div
            className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-gray-100 shrink-0"
            style={{
              background:
                phase === "questions"
                  ? `linear-gradient(135deg, ${subject.gradientFrom}18, ${subject.gradientTo}10)`
                  : undefined,
            }}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide mb-0.5"
                style={{ color: subject.gradientFrom }}>
                {subject.icon} {subject.shortName} · Smart Quiz
              </p>
              <h3 className="text-base font-bold text-gray-900">
                {topicId
                  ? subject.topics.find((t) => t.id === topicId)?.name
                  : "Mixed Topics Quiz"}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors shrink-0"
            >
              ✕
            </button>
          </div>

          {/* Progress bar */}
          {phase === "questions" && (
            <div className="px-5 py-2 shrink-0">
              <div className="flex items-center gap-2">
                {questions.map((_, qi) => (
                  <div
                    key={qi}
                    className={`flex-1 h-1.5 rounded-full transition-all ${
                      answers[qi] !== undefined
                        ? "opacity-100"
                        : "bg-gray-200"
                    }`}
                    style={
                      answers[qi] !== undefined
                        ? { background: subject.gradientFrom }
                        : undefined
                    }
                  />
                ))}
                <span className="text-xs text-gray-400 shrink-0">
                  {Object.keys(answers).length}/{questions.length}
                </span>
              </div>
            </div>
          )}

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-5 pb-2 pt-1">
            {phase === "questions" && (
              <div className="space-y-6">
                {questions.map((q, qi) => {
                  const typeBadge =
                    questionTypeBadge[q.type] ?? questionTypeBadge["direct"];
                  return (
                    <div key={q.id}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-gray-400">
                          Q{qi + 1}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${typeBadge.bg} ${typeBadge.text}`}
                        >
                          {q.typeLabel}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          → {q.skillAffected}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 mb-3 leading-snug">
                        {q.question}
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {q.options.map((opt, oi) => {
                          const isSelected = answers[qi] === oi;
                          return (
                            <button
                              key={oi}
                              onClick={() =>
                                setAnswers((prev) => ({
                                  ...prev,
                                  [qi]: oi,
                                }))
                              }
                              className={`text-left text-xs p-3 rounded-xl border transition-all active:scale-[0.97] ${
                                isSelected
                                  ? "text-white font-semibold shadow-sm"
                                  : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
                              }`}
                              style={
                                isSelected
                                  ? {
                                      background: subject.gradientFrom,
                                      borderColor: subject.gradientFrom,
                                    }
                                  : undefined
                              }
                            >
                              <span
                                className={`inline-block w-4 h-4 rounded-full border text-[9px] font-bold mr-1.5 text-center leading-[14px] shrink-0 align-middle ${
                                  isSelected
                                    ? "border-white text-white"
                                    : "border-gray-400 text-gray-400"
                                }`}
                              >
                                {["A", "B", "C", "D"][oi]}
                              </span>
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {phase === "results" && (
              <div className="space-y-4 py-2">
                {/* Score banner */}
                <div
                  className={`rounded-2xl p-4 border text-center ${scoreConfig.bg}`}
                >
                  <div className="text-3xl mb-1">{scoreConfig.emoji}</div>
                  <p className={`text-lg font-bold ${scoreConfig.color}`}>
                    {scoreConfig.label}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {correctCount} / {questions.length}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    questions correct
                  </p>
                </div>

                {/* Impact summary */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400 mb-1">
                      {resolvedTopic.name}
                    </p>
                    <p
                      className={`text-xl font-bold ${scoreConfig.color}`}
                    >
                      {topicUpdates.mastery}%
                    </p>
                    <p
                      className={`text-xs font-semibold mt-0.5 ${
                        masteryDelta >= 0 ? "text-emerald-500" : "text-rose-500"
                      }`}
                    >
                      {masteryDelta >= 0 ? "+" : ""}
                      {masteryDelta}% mastery
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400 mb-1">Volatility</p>
                    <p className="text-xl font-bold text-gray-800">
                      {Math.round((topicUpdates.volatility ?? resolvedTopic.volatility) * 100)}%
                    </p>
                    <p
                      className={`text-xs font-semibold mt-0.5 ${
                        (topicUpdates.volatility ?? 1) < resolvedTopic.volatility
                          ? "text-emerald-500"
                          : "text-rose-500"
                      }`}
                    >
                      {(topicUpdates.volatility ?? 1) < resolvedTopic.volatility
                        ? "↓ More consistent"
                        : "↑ More volatile"}
                    </p>
                  </div>
                </div>

                {/* Skill impacts */}
                {Object.keys(skillUpdates).length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                      Skill Score Adjustments
                    </p>
                    <div className="space-y-1.5">
                      {Object.entries(skillUpdates).map(([name, newScore]) => {
                        const prev =
                          subject.examSkills.find((s) => s.name === name)
                            ?.score ?? newScore;
                        const delta = newScore - prev;
                        return (
                          <div
                            key={name}
                            className="flex items-center justify-between text-xs bg-gray-50 rounded-xl px-3 py-2"
                          >
                            <span className="text-gray-700 truncate mr-2">
                              {name}
                            </span>
                            <span
                              className={`font-bold shrink-0 ${
                                delta >= 0 ? "text-emerald-600" : "text-rose-500"
                              }`}
                            >
                              {newScore}%{" "}
                              <span className="font-medium">
                                ({delta >= 0 ? "+" : ""}
                                {delta})
                              </span>
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Answer review */}
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                    Answer Review
                  </p>
                  <div className="space-y-2">
                    {questions.map((q, qi) => {
                      const isCorrect = answers[qi] === q.correctIndex;
                      return (
                        <div
                          key={q.id}
                          className={`rounded-xl p-3 border text-xs ${
                            isCorrect
                              ? "bg-emerald-50 border-emerald-200"
                              : "bg-rose-50 border-rose-200"
                          }`}
                        >
                          <p className="font-semibold text-gray-800 mb-1.5 leading-snug">
                            {q.question}
                          </p>
                          <p
                            className={
                              isCorrect ? "text-emerald-700" : "text-rose-600"
                            }
                          >
                            {isCorrect ? "✓" : "✗"} Your answer:{" "}
                            <strong>{q.options[answers[qi]]}</strong>
                          </p>
                          {!isCorrect && (
                            <p className="text-emerald-700 mt-0.5">
                              ✓ Correct: <strong>{q.options[q.correctIndex]}</strong>
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-5 pt-3 pb-5 border-t border-gray-100 shrink-0">
            {phase === "questions" ? (
              <button
                onClick={() => setPhase("results")}
                disabled={!allAnswered}
                className="w-full py-3.5 font-semibold rounded-2xl text-sm transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed text-white"
                style={{ background: allAnswered ? subject.gradientFrom : "#9ca3af" }}
              >
                {allAnswered
                  ? "Submit Answers"
                  : `Answer all ${questions.length} questions to submit`}
              </button>
            ) : (
              <button
                onClick={handleDone}
                className="w-full py-3.5 font-semibold rounded-2xl text-sm text-white transition-all active:scale-[0.98]"
                style={{ background: subject.gradientFrom }}
              >
                Update My Progress
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
