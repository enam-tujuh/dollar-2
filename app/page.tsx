"use client";

import { useState, useCallback } from "react";
import { oLevelSubjects, Subject, Topic } from "@/lib/oLevelData";
import { calculateExamReadiness } from "@/lib/oLevelModel";
import SubjectDashboard from "@/components/SubjectDashboard";

interface Toast {
  id: number;
  message: string;
  type: "success" | "info" | "warning";
}

const toastStyles = {
  success: "bg-emerald-600",
  info: "bg-indigo-600",
  warning: "bg-amber-500",
};

const readinessBadgeStyle = {
  "On Track": "bg-emerald-100 text-emerald-700 border-emerald-200",
  "Needs Consolidation": "bg-amber-100 text-amber-700 border-amber-200",
  "At Risk": "bg-rose-100 text-rose-700 border-rose-200",
};

export default function HomePage() {
  // ── Mutable state ────────────────────────────────────────────────────────────
  const [subjects, setSubjects] = useState<Subject[]>(oLevelSubjects);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // ── Helpers ──────────────────────────────────────────────────────────────────
  const showToast = useCallback(
    (message: string, type: Toast["type"] = "success") => {
      const id = Date.now();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
    },
    []
  );

  const updateTopic = useCallback(
    (subjectId: string, topicId: string, updates: Partial<Topic>) => {
      setSubjects((prev) =>
        prev.map((s) =>
          s.id === subjectId
            ? {
                ...s,
                topics: s.topics.map((t) =>
                  t.id === topicId ? { ...t, ...updates } : t
                ),
              }
            : s
        )
      );
    },
    []
  );

  const updateSkill = useCallback(
    (subjectId: string, skillName: string, newScore: number) => {
      setSubjects((prev) =>
        prev.map((s) =>
          s.id === subjectId
            ? {
                ...s,
                examSkills: s.examSkills.map((sk) =>
                  sk.name === skillName
                    ? { ...sk, score: Math.min(100, Math.max(0, newScore)) }
                    : sk
                ),
              }
            : s
        )
      );
    },
    []
  );

  // ── Subject Dashboard View ───────────────────────────────────────────────────
  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId);

  if (selectedSubject) {
    return (
      <>
        {/* Toast stack */}
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[70] flex flex-col gap-2 items-center pointer-events-none">
          {toasts.map((t) => (
            <div
              key={t.id}
              className={`toast-in px-4 py-2.5 rounded-2xl shadow-lg text-sm font-semibold max-w-[90vw] text-center text-white pointer-events-auto ${toastStyles[t.type]}`}
            >
              {t.message}
            </div>
          ))}
        </div>
        <SubjectDashboard
          subject={selectedSubject}
          onBack={() => setSelectedSubjectId(null)}
          onUpdateTopic={(topicId, updates) =>
            updateTopic(selectedSubject.id, topicId, updates)
          }
          onUpdateSkill={(skillName, newScore) =>
            updateSkill(selectedSubject.id, skillName, newScore)
          }
          onShowToast={showToast}
        />
      </>
    );
  }

  // ── Home: Subject Selector ────────────────────────────────────────────────────
  const overallProgress = Math.round(
    subjects.reduce((a, s) => {
      const avg = s.topics.reduce((ta, t) => ta + t.mastery, 0) / s.topics.length;
      return a + avg;
    }, 0) / subjects.length
  );

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      {/* Toast stack */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[70] flex flex-col gap-2 items-center pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`toast-in px-4 py-2.5 rounded-2xl shadow-lg text-sm font-semibold max-w-[90vw] text-center text-white pointer-events-auto ${toastStyles[t.type]}`}
          >
            {t.message}
          </div>
        ))}
      </div>

      {/* Hero Header */}
      <header
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4c1d95 100%)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-white rounded-full -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/3 w-56 h-56 bg-white rounded-full translate-y-1/2" />
          <div className="absolute top-1/2 right-0 w-40 h-40 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <p className="text-indigo-300 text-sm font-medium mb-2">
                Singapore O-Level · Study Companion
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                Learning State
                <br />
                Navigator
              </h1>
              <p className="text-indigo-300 text-sm mt-2 max-w-sm">
                Personalised exam readiness tracking for every subject
              </p>
            </div>

            <div className="flex gap-3 sm:flex-col sm:items-end">
              <div className="bg-white/15 rounded-2xl px-4 py-3 text-center">
                <p className="text-white font-bold text-3xl">{overallProgress}%</p>
                <p className="text-indigo-300 text-xs mt-0.5">Overall Progress</p>
              </div>
              <div className="bg-white/10 rounded-2xl px-4 py-3 text-center">
                <p className="text-white font-bold text-xl">{subjects.length}</p>
                <p className="text-indigo-300 text-xs mt-0.5">Subjects</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Subject Cards */}
      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-6">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-lg font-bold text-gray-900">Your Subjects</h2>
          <p className="text-xs text-gray-400">Tap a subject to enter</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {subjects.map((subject) => {
            const readiness = calculateExamReadiness(subject);
            const weakCount = subject.topics.filter((t) => t.mastery < 50).length;
            const avgMastery = Math.round(
              subject.topics.reduce((a, t) => a + t.mastery, 0) / subject.topics.length
            );
            const badgeStyle =
              readinessBadgeStyle[readiness.label];

            return (
              <button
                key={subject.id}
                onClick={() => setSelectedSubjectId(subject.id)}
                className="group text-left bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
              >
                {/* Card top gradient band */}
                <div
                  className="h-2 w-full"
                  style={{
                    background: `linear-gradient(90deg, ${subject.gradientFrom}, ${subject.gradientTo})`,
                  }}
                />

                <div className="p-5">
                  {/* Subject identity */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-3xl mb-2">{subject.icon}</div>
                      <h3 className="text-base font-bold text-gray-900 leading-tight">
                        {subject.shortName}
                      </h3>
                      <p className="text-xs text-gray-400 mt-0.5 leading-snug">
                        {subject.description}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ml-2 ${badgeStyle}`}
                    >
                      {readiness.label}
                    </span>
                  </div>

                  {/* Mastery bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-gray-400">Avg Mastery</span>
                      <span className="font-bold text-gray-800">{avgMastery}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${avgMastery}%`,
                          background: `linear-gradient(90deg, ${subject.gradientFrom}, ${subject.gradientTo})`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="flex gap-2 mb-4">
                    <div className="flex-1 bg-gray-50 rounded-xl p-2 text-center">
                      <p className="text-base font-bold text-gray-900">
                        {subject.topics.length}
                      </p>
                      <p className="text-[9px] text-gray-400">Topics</p>
                    </div>
                    <div className="flex-1 bg-rose-50 rounded-xl p-2 text-center">
                      <p className={`text-base font-bold ${weakCount > 0 ? "text-rose-600" : "text-gray-400"}`}>
                        {weakCount}
                      </p>
                      <p className="text-[9px] text-gray-400">Need Work</p>
                    </div>
                    <div className="flex-1 bg-gray-50 rounded-xl p-2 text-center">
                      <p className="text-base font-bold text-gray-900">
                        {readiness.score}
                      </p>
                      <p className="text-[9px] text-gray-400">Readiness</p>
                    </div>
                  </div>

                  {/* CTA */}
                  <div
                    className="w-full py-2.5 rounded-xl text-white text-xs font-bold text-center group-hover:opacity-90 transition-opacity"
                    style={{
                      background: `linear-gradient(135deg, ${subject.gradientFrom}, ${subject.gradientTo})`,
                    }}
                  >
                    Enter {subject.shortName} →
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* O-Level info strip */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="text-sm font-bold text-gray-900 mb-3">
            How This Works
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: "📊",
                title: "Track Mastery",
                desc: "Each topic is scored by mastery, error rate, and knowledge decay from inactivity.",
              },
              {
                icon: "🧠",
                title: "Smart Quizzes",
                desc: "Subject-specific questions update your mastery and exam skill scores instantly.",
              },
              {
                icon: "🗓",
                title: "Study Plans",
                desc: "Select your available time and get a tailored plan targeting your weakest areas.",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="text-xl shrink-0">{item.icon}</span>
                <div>
                  <p className="text-xs font-bold text-gray-800 mb-0.5">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="max-w-5xl mx-auto px-4 sm:px-8 py-8 text-center">
        <p className="text-xs text-gray-400">
          O-Level Study Companion · All data mocked locally · No backend · No AI
        </p>
      </footer>
    </div>
  );
}
