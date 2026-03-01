"use client";

import { useState } from "react";
import { mockStudent } from "@/lib/mockData";
import {
  getOverallMastery,
  getTrendLabel,
  calculateDecayAdjustedMastery,
  getMasteryLabel,
} from "@/lib/learningModel";
import MasteryCard from "@/components/MasteryCard";
import ConceptMap from "@/components/ConceptMap";
import FocusPanel from "@/components/FocusPanel";
import TrendChart from "@/components/TrendChart";

const trendColors = {
  Improving: "text-emerald-600",
  Stable: "text-blue-600",
  Declining: "text-rose-600",
};

const trendIcons = {
  Improving: "↑",
  Stable: "→",
  Declining: "↓",
};

type Tab = "overview" | "map" | "focus";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const { concepts, weeklyScores, name } = mockStudent;
  const overallMastery = getOverallMastery(concepts);
  const trendLabel = getTrendLabel(weeklyScores);

  const weakConcepts = concepts.filter(
    (c) => calculateDecayAdjustedMastery(c) < 50
  ).length;
  const strongConcepts = concepts.filter(
    (c) => getMasteryLabel(calculateDecayAdjustedMastery(c)) === "Strong"
  ).length;

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "map", label: "Concept Map" },
    { id: "focus", label: "Focus Plan" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      {/* Header */}
      <header
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-white rounded-full translate-y-1/2" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-8 py-8">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-indigo-200 text-sm font-medium mb-1">
                Welcome back, {name}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Learning State Navigator
              </h1>
              <p className="text-indigo-200 text-sm mt-1">
                Your evolving learning health
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl sm:text-4xl font-bold text-white">
                {overallMastery}%
              </div>
              <div
                className={`text-sm font-semibold flex items-center justify-end gap-1 mt-0.5 ${trendColors[trendLabel]}`}
                style={{ color: trendLabel === "Improving" ? "#6ee7b7" : trendLabel === "Declining" ? "#fca5a5" : "#bfdbfe" }}
              >
                <span>{trendIcons[trendLabel]}</span>
                {trendLabel}
              </div>
            </div>
          </div>

          {/* Stat pills */}
          <div className="flex gap-2 mt-5 flex-wrap">
            <div className="bg-white/15 rounded-xl px-3 py-2 text-center min-w-[72px]">
              <p className="text-white font-bold text-lg">{concepts.length}</p>
              <p className="text-indigo-200 text-[11px]">Concepts</p>
            </div>
            <div className="bg-white/15 rounded-xl px-3 py-2 text-center min-w-[72px]">
              <p className="text-white font-bold text-lg">{strongConcepts}</p>
              <p className="text-indigo-200 text-[11px]">Strong</p>
            </div>
            <div className="bg-white/15 rounded-xl px-3 py-2 text-center min-w-[72px]">
              <p className="text-white font-bold text-lg">{weakConcepts}</p>
              <p className="text-indigo-200 text-[11px]">Need Work</p>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="flex gap-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 sm:px-6 py-3.5 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-6 space-y-6">
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <>
            {/* Health + Trend row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Overall health card */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-base font-semibold text-gray-900">
                    Learning Health
                  </h2>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      trendLabel === "Improving"
                        ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                        : trendLabel === "Declining"
                        ? "bg-rose-100 text-rose-700 border border-rose-200"
                        : "bg-blue-100 text-blue-700 border border-blue-200"
                    }`}
                  >
                    {trendIcons[trendLabel]} {trendLabel}
                  </span>
                </div>

                <div className="flex items-end gap-3 mb-4">
                  <span className="text-5xl font-bold text-gray-900">
                    {overallMastery}
                  </span>
                  <span className="text-xl text-gray-400 mb-1">/ 100</span>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Overall Adjusted Mastery</span>
                    <span>{overallMastery}%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        overallMastery >= 75
                          ? "bg-emerald-500"
                          : overallMastery >= 50
                          ? "bg-amber-400"
                          : "bg-rose-500"
                      }`}
                      style={{ width: `${overallMastery}%` }}
                    />
                  </div>
                </div>

                <p className="text-xs text-gray-400 mt-3">
                  Mastery scores are decay-adjusted based on days since last
                  activity.
                </p>
              </div>

              <TrendChart scores={weeklyScores} trendLabel={trendLabel} />
            </div>

            {/* Concept Mastery Grid */}
            <div>
              <h2 className="text-base font-semibold text-gray-900 mb-3">
                Concept Mastery
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {concepts.map((concept) => (
                  <MasteryCard key={concept.id} concept={concept} />
                ))}
              </div>
            </div>
          </>
        )}

        {/* Concept Map Tab */}
        {activeTab === "map" && (
          <div className="space-y-4">
            <ConceptMap concepts={concepts} />

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Mastery Breakdown
              </h3>
              <div className="space-y-3">
                {[...concepts]
                  .sort(
                    (a, b) =>
                      calculateDecayAdjustedMastery(b) -
                      calculateDecayAdjustedMastery(a)
                  )
                  .map((concept) => {
                    const adj = calculateDecayAdjustedMastery(concept);
                    const label = getMasteryLabel(adj);
                    return (
                      <div key={concept.id} className="flex items-center gap-3">
                        <span className="text-xs text-gray-600 w-36 truncate shrink-0">
                          {concept.name}
                        </span>
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              label === "Strong"
                                ? "bg-emerald-500"
                                : label === "Moderate"
                                ? "bg-amber-400"
                                : "bg-rose-500"
                            }`}
                            style={{ width: `${adj}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-gray-700 w-8 text-right shrink-0">
                          {adj}%
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        )}

        {/* Focus Plan Tab */}
        {activeTab === "focus" && (
          <div className="space-y-4">
            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4">
              <p className="text-sm font-semibold text-indigo-700 mb-1">
                How Focus Priority is Calculated
              </p>
              <p className="text-xs text-indigo-600 leading-relaxed">
                Each concept is scored using a weighted formula: 50% mastery
                deficit, 30% performance volatility, and 20% recent incorrect
                rate. Decay from inactivity is applied before scoring.
              </p>
            </div>
            <FocusPanel concepts={concepts} />
          </div>
        )}
      </main>

      <footer className="max-w-5xl mx-auto px-4 sm:px-8 py-8 text-center">
        <p className="text-xs text-gray-400">
          All data is mocked locally · No AI backend · Learning State Navigator
          Prototype
        </p>
      </footer>
    </div>
  );
}
