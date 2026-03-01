"use client";

import { useState } from "react";
import { Subject, Topic } from "@/lib/oLevelData";
import {
  calculateExamReadiness,
  generateStudyRecommendation,
} from "@/lib/oLevelModel";
import ExamReadinessCard from "./ExamReadinessCard";
import TopicMasteryCard from "./TopicMasteryCard";
import SkillBreakdownPanel from "./SkillBreakdownPanel";
import StudyPlanner from "./StudyPlanner";
import SmartQuizSession from "./SmartQuizSession";

interface SubjectDashboardProps {
  subject: Subject;
  onBack: () => void;
  onUpdateTopic: (topicId: string, updates: Partial<Topic>) => void;
  onUpdateSkill: (skillName: string, newScore: number) => void;
  onShowToast: (message: string, type: "success" | "info" | "warning") => void;
  onSessionComplete?: () => void;
}

type DashTab = "topics" | "skills" | "planner";

export default function SubjectDashboard({
  subject,
  onBack,
  onUpdateTopic,
  onUpdateSkill,
  onShowToast,
  onSessionComplete,
}: SubjectDashboardProps) {
  const [activeTab, setActiveTab] = useState<DashTab>("topics");
  const [quizTopicId, setQuizTopicId] = useState<string | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);

  const readiness = calculateExamReadiness(subject);
  const recommendation = generateStudyRecommendation(subject);
  const weakTopics = subject.topics.filter((t) => t.mastery < 50);

  const tabs: { id: DashTab; label: string; icon: string }[] = [
    { id: "topics", label: "Topics", icon: "📚" },
    { id: "skills", label: "Exam Skills", icon: "🎯" },
    { id: "planner", label: "Study Plan", icon: "🗓" },
  ];

  const handleStartQuiz = (topicId: string | null) => {
    setQuizTopicId(topicId);
    setQuizOpen(true);
  };

  const handleMarkReviewed = (topicId: string) => {
    const topic = subject.topics.find((t) => t.id === topicId);
    if (!topic) return;
    onUpdateTopic(topicId, {
      lastActivityDaysAgo: 0,
      mastery: Math.min(100, topic.mastery + 3),
    });
    onShowToast(`✓ ${topic.name} marked as reviewed — mastery +3`, "success");
  };

  const handleQuizComplete = (
    topicId: string,
    topicUpdates: Partial<Topic>,
    skillUpdates: Record<string, number>,
    correctCount: number
  ) => {
    onUpdateTopic(topicId, topicUpdates);
    Object.entries(skillUpdates).forEach(([name, score]) =>
      onUpdateSkill(name, score)
    );
    const topicName = subject.topics.find((t) => t.id === topicId)?.name ?? "topic";
    const msg =
      correctCount === 3
        ? `🎉 Perfect! ${topicName} mastery +5`
        : correctCount >= 2
        ? `👍 Good effort! ${topicName} mastery +2`
        : `📚 Keep practising ${topicName}`;
    onShowToast(msg, correctCount >= 2 ? "success" : "warning");
    onSessionComplete?.();
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      {/* Subject Header */}
      <header
        className="relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${subject.gradientFrom} 0%, ${subject.gradientTo} 100%)`,
        }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/3 w-56 h-56 bg-white rounded-full -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-44 h-44 bg-white rounded-full translate-y-1/2" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-8 pt-6 pb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-medium mb-5 transition-colors"
          >
            ← Back to subjects
          </button>

          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">{subject.icon}</span>
                <span className="text-white/70 text-sm font-medium">
                  Singapore O-Level
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {subject.name}
              </h1>
              <p className="text-white/60 text-sm mt-1">{subject.description}</p>
            </div>

            <div className="text-right shrink-0">
              <div
                className="text-xs font-bold px-3 py-1.5 rounded-xl mb-2"
                style={{
                  background: "rgba(255,255,255,0.2)",
                  color: "white",
                }}
              >
                {readiness.label}
              </div>
              <p className="text-white font-bold text-3xl">{readiness.score}</p>
              <p className="text-white/60 text-xs">readiness</p>
            </div>
          </div>

          {/* Stat pills */}
          <div className="flex gap-2 mt-5 flex-wrap">
            <div className="bg-white/15 rounded-xl px-3 py-2 text-center min-w-[64px]">
              <p className="text-white font-bold text-lg">
                {subject.topics.length}
              </p>
              <p className="text-white/60 text-[10px]">Topics</p>
            </div>
            <div className="bg-white/15 rounded-xl px-3 py-2 text-center min-w-[64px]">
              <p className="text-white font-bold text-lg">
                {subject.topics.filter((t) => t.mastery >= 75).length}
              </p>
              <p className="text-white/60 text-[10px]">Strong</p>
            </div>
            <div className="bg-white/15 rounded-xl px-3 py-2 text-center min-w-[64px]">
              <p className="text-white font-bold text-lg">{weakTopics.length}</p>
              <p className="text-white/60 text-[10px]">Need Work</p>
            </div>
            <div className="bg-white/15 rounded-xl px-3 py-2 text-center min-w-[72px]">
              <p className="text-white font-bold text-lg">
                {Math.round(
                  subject.topics.reduce((a, t) => a + t.mastery, 0) /
                    subject.topics.length
                )}%
              </p>
              <p className="text-white/60 text-[10px]">Avg Mastery</p>
            </div>
          </div>
        </div>
      </header>

      {/* Sticky Tabs */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 sm:px-6 py-3.5 text-sm font-medium border-b-2 transition-colors flex items-center gap-1.5 ${
                  activeTab === tab.id
                    ? "border-current"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
                style={
                  activeTab === tab.id
                    ? { color: subject.gradientFrom, borderColor: subject.gradientFrom }
                    : undefined
                }
              >
                <span className="hidden sm:inline">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-6 pb-24 space-y-5">
        {/* Always show readiness + recommendation */}
        <ExamReadinessCard subject={subject} readiness={readiness} />

        {/* Recommendation banner */}
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl shrink-0">
              {recommendation.focusType === "Topic Drill"
                ? "📋"
                : recommendation.focusType === "Exam Skills"
                ? "🎯"
                : "🔁"}
            </span>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <p className="text-sm font-bold text-indigo-800">
                  Recommended: {recommendation.focusType}
                </p>
              </div>
              <p className="text-xs text-indigo-700 leading-relaxed">
                {recommendation.reason}
              </p>
              {recommendation.suggestedTopics.length > 0 && (
                <div className="flex gap-1.5 mt-2 flex-wrap">
                  {recommendation.suggestedTopics.map((name) => (
                    <span
                      key={name}
                      className="text-[10px] font-semibold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Topics Tab */}
        {activeTab === "topics" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-gray-900">
                Topic Mastery
              </h2>
              <button
                onClick={() => handleStartQuiz(null)}
                className="text-xs font-bold px-3 py-2 rounded-xl text-white transition-all active:scale-95"
                style={{ background: subject.gradientFrom }}
              >
                🧠 Full Subject Quiz
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {subject.topics.map((topic) => (
                <TopicMasteryCard
                  key={topic.id}
                  topic={topic}
                  accentColor={subject.accentColor}
                  onStartQuiz={handleStartQuiz}
                  onMarkReviewed={handleMarkReviewed}
                />
              ))}
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === "skills" && (
          <SkillBreakdownPanel
            skills={subject.examSkills}
            accentColor={subject.accentColor}
          />
        )}

        {/* Planner Tab */}
        {activeTab === "planner" && (
          <StudyPlanner
            subject={subject}
            onStartQuiz={handleStartQuiz}
          />
        )}
      </main>

      {/* Floating Start Quiz button on topics tab */}
      {activeTab === "topics" && (
        <div className="fixed bottom-20 right-4 sm:right-8 z-20">
          <button
            onClick={() => handleStartQuiz(null)}
            className="flex items-center gap-2 px-5 py-3 rounded-2xl text-white text-sm font-bold shadow-lg hover:shadow-xl transition-all active:scale-[0.97]"
            style={{
              background: `linear-gradient(135deg, ${subject.gradientFrom}, ${subject.gradientTo})`,
            }}
          >
            ✍️ Start Smart Quiz
          </button>
        </div>
      )}

      {/* Quiz modal */}
      <SmartQuizSession
        subject={quizOpen ? subject : null}
        topicId={quizTopicId}
        onClose={() => {
          setQuizOpen(false);
          setQuizTopicId(null);
        }}
        onComplete={handleQuizComplete}
      />
    </div>
  );
}
