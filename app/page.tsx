"use client";

import { useState, useCallback } from "react";
import { mockUsers, UserProfile } from "@/lib/usersData";
import { Topic } from "@/lib/oLevelData";
import { calculateExamReadiness } from "@/lib/oLevelModel";
import SubjectDashboard from "@/components/SubjectDashboard";
import ProfilePage from "@/components/ProfilePage";
import LeaderboardPage from "@/components/LeaderboardPage";
import UserSwitcher from "@/components/UserSwitcher";

// ── Types ─────────────────────────────────────────────────────────────────────

type AppTab = "dashboard" | "profile" | "leaderboard";

interface Toast {
  id: number;
  message: string;
  type: "success" | "info" | "warning";
}

const toastStyles = {
  success: "bg-emerald-600",
  info:    "bg-indigo-600",
  warning: "bg-amber-500",
};

const readinessBadgeStyle = {
  "On Track":             "bg-emerald-100 text-emerald-700 border-emerald-200",
  "Needs Consolidation":  "bg-amber-100 text-amber-700 border-amber-200",
  "At Risk":              "bg-rose-100 text-rose-700 border-rose-200",
};

const navItems: { id: AppTab; icon: string; label: string }[] = [
  { id: "dashboard",   icon: "📚", label: "Dashboard" },
  { id: "profile",     icon: "👤", label: "Profile" },
  { id: "leaderboard", icon: "🏆", label: "Rankings" },
];

// ── Page ──────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [users, setUsers] = useState<UserProfile[]>(mockUsers);
  const [activeUserId, setActiveUserId] = useState<string>(mockUsers[0].id);
  const [appTab, setAppTab] = useState<AppTab>("dashboard");
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // ── Derived ───────────────────────────────────────────────────────────────────
  const activeUser = users.find((u) => u.id === activeUserId)!;
  const subjects = activeUser.subjects;

  // ── Helpers ───────────────────────────────────────────────────────────────────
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
      setUsers((prev) =>
        prev.map((u) =>
          u.id !== activeUserId
            ? u
            : {
                ...u,
                subjects: u.subjects.map((s) =>
                  s.id !== subjectId
                    ? s
                    : {
                        ...s,
                        topics: s.topics.map((t) =>
                          t.id === topicId ? { ...t, ...updates } : t
                        ),
                      }
                ),
              }
        )
      );
    },
    [activeUserId]
  );

  const updateSkill = useCallback(
    (subjectId: string, skillName: string, newScore: number) => {
      setUsers((prev) =>
        prev.map((u) =>
          u.id !== activeUserId
            ? u
            : {
                ...u,
                subjects: u.subjects.map((s) =>
                  s.id !== subjectId
                    ? s
                    : {
                        ...s,
                        examSkills: s.examSkills.map((sk) =>
                          sk.name === skillName
                            ? { ...sk, score: Math.min(100, Math.max(0, newScore)) }
                            : sk
                        ),
                      }
                ),
              }
        )
      );
    },
    [activeUserId]
  );

  const incrementSessions = useCallback(() => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === activeUserId
          ? { ...u, totalPracticeSessions: u.totalPracticeSessions + 1 }
          : u
      )
    );
  }, [activeUserId]);

  // ── User switch ───────────────────────────────────────────────────────────────
  const handleSwitchUser = useCallback((userId: string) => {
    setActiveUserId(userId);
    setSelectedSubjectId(null);
    setAppTab("dashboard");
  }, []);

  // ── Overall derived stats ─────────────────────────────────────────────────────
  const overallProgress = Math.round(
    subjects.reduce((a, s) => {
      const avg = s.topics.reduce((ta, t) => ta + t.mastery, 0) / s.topics.length;
      return a + avg;
    }, 0) / subjects.length
  );

  // ── Selected subject ──────────────────────────────────────────────────────────
  const selectedSubject =
    selectedSubjectId ? subjects.find((s) => s.id === selectedSubjectId) : null;

  // ── Render ────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen pb-16" style={{ background: "var(--background)" }}>

      {/* Fixed toast stack */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[80] flex flex-col gap-2 items-center pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`toast-in px-4 py-2.5 rounded-2xl shadow-lg text-sm font-semibold max-w-[90vw] text-center text-white pointer-events-auto ${toastStyles[t.type]}`}
          >
            {t.message}
          </div>
        ))}
      </div>

      {/* Fixed user switcher — always accessible */}
      <div className="fixed top-4 right-4 z-50">
        <UserSwitcher
          users={users}
          activeUserId={activeUserId}
          onSwitch={handleSwitchUser}
        />
      </div>

      {/* ── Content ── */}
      {selectedSubject ? (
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
          onSessionComplete={incrementSessions}
        />
      ) : appTab === "profile" ? (
        <ProfilePage user={activeUser} />
      ) : appTab === "leaderboard" ? (
        <LeaderboardPage activeUser={activeUser} allUsers={users} />
      ) : (
        /* ── Dashboard: Subject Selector ── */
        <div className="min-h-screen">
          {/* Hero header */}
          <header
            className="relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4c1d95 100%)",
            }}
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-1/4 w-72 h-72 bg-white rounded-full -translate-y-1/2" />
              <div className="absolute bottom-0 right-1/3 w-56 h-56 bg-white rounded-full translate-y-1/2" />
            </div>
            <div className="relative max-w-5xl mx-auto px-4 sm:px-8 pt-10 pb-10 pr-20">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <p className="text-indigo-300 text-sm font-medium mb-1">
                    Welcome back, {activeUser.name.split(" ")[0]} {activeUser.avatar}
                  </p>
                  <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
                    Learning State
                    <br />
                    Navigator
                  </h1>
                  <p className="text-indigo-300 text-sm mt-2 max-w-sm">
                    Singapore O-Level · Personalised study companion
                  </p>
                </div>
                <div className="flex gap-3 sm:flex-col sm:items-end">
                  <div className="bg-white/15 rounded-2xl px-4 py-3 text-center">
                    <p className="text-white font-bold text-3xl">{overallProgress}%</p>
                    <p className="text-indigo-300 text-xs mt-0.5">Overall</p>
                  </div>
                  <div className="bg-white/10 rounded-2xl px-4 py-3 text-center">
                    <p className="text-white font-bold text-xl">
                      {activeUser.streakDays}🔥
                    </p>
                    <p className="text-indigo-300 text-xs mt-0.5">Streak</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Subject cards */}
          <main className="max-w-5xl mx-auto px-4 sm:px-8 py-8 space-y-6">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-lg font-bold text-gray-900">Your Subjects</h2>
              <p className="text-xs text-gray-400">Tap to enter</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {subjects.map((subject) => {
                const readiness = calculateExamReadiness(subject);
                const weakCount = subject.topics.filter((t) => t.mastery < 50).length;
                const avgMastery = Math.round(
                  subject.topics.reduce((a, t) => a + t.mastery, 0) /
                    subject.topics.length
                );
                const badgeStyle = readinessBadgeStyle[readiness.label];

                return (
                  <button
                    key={subject.id}
                    onClick={() => setSelectedSubjectId(subject.id)}
                    className="group text-left bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
                  >
                    <div
                      className="h-2 w-full"
                      style={{
                        background: `linear-gradient(90deg, ${subject.gradientFrom}, ${subject.gradientTo})`,
                      }}
                    />
                    <div className="p-5">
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

                      <div className="flex gap-2 mb-4">
                        <div className="flex-1 bg-gray-50 rounded-xl p-2 text-center">
                          <p className="text-base font-bold text-gray-900">
                            {subject.topics.length}
                          </p>
                          <p className="text-[9px] text-gray-400">Topics</p>
                        </div>
                        <div className="flex-1 bg-rose-50 rounded-xl p-2 text-center">
                          <p
                            className={`text-base font-bold ${
                              weakCount > 0 ? "text-rose-600" : "text-gray-400"
                            }`}
                          >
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

            {/* How it works */}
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
                    icon: "🏆",
                    title: "Rankings",
                    desc: "See your national percentile and get actionable steps to climb the leaderboard.",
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

          <footer className="max-w-5xl mx-auto px-4 sm:px-8 py-6 text-center">
            <p className="text-xs text-gray-400">
              O-Level Study Companion · All data local · No backend · No AI
            </p>
          </footer>
        </div>
      )}

      {/* ── Fixed Bottom Navigation ── */}
      <nav className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 z-40 shadow-[0_-1px_12px_rgba(0,0,0,0.06)]">
        <div className="max-w-5xl mx-auto flex">
          {navItems.map((nav) => {
            const isActive =
              nav.id === "dashboard"
                ? appTab === "dashboard" || !!selectedSubjectId
                : appTab === nav.id && !selectedSubjectId;
            return (
              <button
                key={nav.id}
                onClick={() => {
                  setAppTab(nav.id);
                  if (nav.id !== "dashboard") setSelectedSubjectId(null);
                }}
                className={`flex-1 py-2.5 flex flex-col items-center gap-0.5 transition-colors ${
                  isActive ? "text-indigo-600" : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <span className="text-xl leading-none">{nav.icon}</span>
                <span
                  className={`text-[10px] font-semibold ${
                    isActive ? "text-indigo-600" : "text-gray-400"
                  }`}
                >
                  {nav.label}
                </span>
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-indigo-600 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
