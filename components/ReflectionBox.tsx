"use client";

import { useState, useEffect } from "react";

interface ReflectionBoxProps {
  savedValue: string;
  onSave: (text: string) => void;
}

export default function ReflectionBox({ savedValue, onSave }: ReflectionBoxProps) {
  const [draft, setDraft] = useState(savedValue);
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    setDraft(savedValue);
  }, [savedValue]);

  const handleSave = () => {
    if (!draft.trim()) return;
    onSave(draft.trim());
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  const isDirty = draft.trim() !== savedValue.trim();

  return (
    <div>
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
        Your Reflection
      </p>
      <p className="text-xs text-gray-500 mb-2.5">
        What specifically confused you about this topic?
      </p>

      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="e.g. I struggle applying the chain rule in composite functions…"
        rows={3}
        className="w-full text-sm border border-gray-200 rounded-xl p-3 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-200 text-gray-700 placeholder-gray-300 transition-all"
      />

      <div className="flex items-center justify-between mt-2">
        <button
          onClick={handleSave}
          disabled={!draft.trim() || !isDirty}
          className={`text-xs font-semibold px-3 py-1.5 rounded-xl transition-all active:scale-95 ${
            justSaved
              ? "bg-emerald-500 text-white"
              : "bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed"
          }`}
        >
          {justSaved ? "✓ Saved!" : "Save Note"}
        </button>

        {savedValue && !isDirty && (
          <p className="text-[10px] text-gray-400 italic">
            Note saved
          </p>
        )}
      </div>

      {savedValue && (
        <div className="mt-3 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
          <p className="text-[10px] font-semibold text-indigo-500 uppercase tracking-wide mb-1">
            Saved reflection
          </p>
          <p className="text-xs text-gray-600 leading-relaxed">{savedValue}</p>
        </div>
      )}
    </div>
  );
}
