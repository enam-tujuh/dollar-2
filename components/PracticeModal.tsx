"use client";

import { useState, useEffect } from "react";
import { Concept } from "@/lib/mockData";
import { mockPracticeQuestions, PracticeQuestion } from "@/lib/mockData";
import {
  adjustMasteryAfterPractice,
  adjustVolatilityAfterPractice,
} from "@/lib/learningModel";

interface PracticeModalProps {
  concept: Concept | null;
  onClose: () => void;
  onComplete: (
    conceptId: string,
    newMastery: number,
    newVolatility: number,
    correctCount: number
  ) => void;
}

type Phase = "questions" | "results";

export default function PracticeModal({
  concept,
  onClose,
  onComplete,
}: PracticeModalProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [phase, setPhase] = useState<Phase>("questions");

  useEffect(() => {
    if (concept) {
      document.body.style.overflow = "hidden";
      setAnswers({});
      setPhase("questions");
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [concept]);

  if (!concept) return null;

  const questions: PracticeQuestion[] = mockPracticeQuestions[concept.id] ?? [];
  const allAnswered = Object.keys(answers).length === questions.length;
  const correctCount = questions.filter(
    (q, i) => answers[i] === q.correctIndex
  ).length;

  const newMastery = adjustMasteryAfterPractice(concept.mastery, correctCount);
  const newVolatility = adjustVolatilityAfterPractice(
    concept.volatilityScore,
    correctCount
  );
  const masteryDelta = newMastery - concept.mastery;

  const handleSubmit = () => {
    if (!allAnswered) return;
    setPhase("results");
  };

  const handleDone = () => {
    onComplete(concept.id, newMastery, newVolatility, correctCount);
    onClose();
  };

  const scoreConfig = (() => {
    if (correctCount === 3)
      return {
        emoji: "🎉",
        label: "Perfect!",
        color: "text-emerald-600",
        bg: "bg-emerald-50 border-emerald-200",
        masteryColor: "text-emerald-600",
      };
    if (correctCount === 2)
      return {
        emoji: "👍",
        label: "Good work",
        color: "text-amber-600",
        bg: "bg-amber-50 border-amber-200",
        masteryColor: "text-amber-600",
      };
    return {
      emoji: "📚",
      label: "Keep studying",
      color: "text-rose-600",
      bg: "bg-rose-50 border-rose-200",
      masteryColor: "text-rose-600",
    };
  })();

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-60 modal-overlay"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-60 flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none">
        <div
          className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl pointer-events-auto modal-panel max-h-[92vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Handle bar */}
          <div className="flex justify-center pt-3 pb-1 sm:hidden shrink-0">
            <div className="w-10 h-1 bg-gray-200 rounded-full" />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-gray-100 shrink-0">
            <div>
              <p className="text-xs font-semibold text-indigo-500 uppercase tracking-wide mb-0.5">
                Quick Practice
              </p>
              <h3 className="text-lg font-bold text-gray-900">{concept.name}</h3>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors shrink-0"
            >
              ✕
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5">
            {phase === "questions" && (
              <div className="space-y-5">
                {questions.map((q, qi) => (
                  <div key={q.id}>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                      Question {qi + 1} of {questions.length}
                    </p>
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
                              setAnswers((prev) => ({ ...prev, [qi]: oi }))
                            }
                            className={`text-left text-xs p-3 rounded-xl border transition-all active:scale-95 ${
                              isSelected
                                ? "bg-indigo-600 border-indigo-600 text-white font-semibold shadow-sm"
                                : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-indigo-50 hover:border-indigo-200"
                            }`}
                          >
                            <span
                              className={`inline-block w-4 h-4 rounded-full border text-[9px] font-bold mr-1.5 text-center leading-[14px] shrink-0 ${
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
                ))}
              </div>
            )}

            {phase === "results" && (
              <div className="space-y-4">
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
                  <p className="text-xs text-gray-500 mt-0.5">questions correct</p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400 mb-1">New Mastery</p>
                    <p className={`text-xl font-bold ${scoreConfig.masteryColor}`}>
                      {newMastery}%
                    </p>
                    <p
                      className={`text-xs font-semibold mt-0.5 ${
                        masteryDelta >= 0 ? "text-emerald-500" : "text-rose-500"
                      }`}
                    >
                      {masteryDelta >= 0 ? "+" : ""}
                      {masteryDelta}% change
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400 mb-1">Volatility</p>
                    <p className="text-xl font-bold text-gray-800">
                      {Math.round(newVolatility * 100)}%
                    </p>
                    <p
                      className={`text-xs font-semibold mt-0.5 ${
                        newVolatility < concept.volatilityScore
                          ? "text-emerald-500"
                          : "text-rose-500"
                      }`}
                    >
                      {newVolatility < concept.volatilityScore ? "↓ Improved" : "↑ Increased"}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                    Answer Review
                  </p>
                  {questions.map((q, qi) => {
                    const userAnswer = answers[qi];
                    const isCorrect = userAnswer === q.correctIndex;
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
                        <div className="flex flex-col gap-0.5">
                          <p className={isCorrect ? "text-emerald-700" : "text-rose-600"}>
                            {isCorrect ? "✓" : "✗"} Your answer:{" "}
                            <span className="font-semibold">
                              {q.options[userAnswer]}
                            </span>
                          </p>
                          {!isCorrect && (
                            <p className="text-emerald-700">
                              ✓ Correct:{" "}
                              <span className="font-semibold">
                                {q.options[q.correctIndex]}
                              </span>
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-5 pt-3 border-t border-gray-100 shrink-0">
            {phase === "questions" ? (
              <button
                onClick={handleSubmit}
                disabled={!allAnswered}
                className="w-full py-3.5 bg-indigo-600 text-white font-semibold rounded-2xl hover:bg-indigo-700 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed transition-all text-sm"
              >
                {allAnswered
                  ? "Submit Answers"
                  : `Answer all ${questions.length} questions to submit`}
              </button>
            ) : (
              <button
                onClick={handleDone}
                className="w-full py-3.5 bg-indigo-600 text-white font-semibold rounded-2xl hover:bg-indigo-700 active:scale-[0.98] transition-all text-sm"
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
