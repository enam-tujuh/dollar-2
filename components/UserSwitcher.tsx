"use client";

import { useState, useRef, useEffect } from "react";
import { UserProfile } from "@/lib/usersData";
import { computeCompositeScore } from "@/lib/leaderboardModel";

interface UserSwitcherProps {
  users: UserProfile[];
  activeUserId: string;
  onSwitch: (userId: string) => void;
}

export default function UserSwitcher({
  users,
  activeUserId,
  onSwitch,
}: UserSwitcherProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const activeUser = users.find((u) => u.id === activeUserId)!;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative z-50">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-white/60 shadow-md rounded-2xl pl-2 pr-3 py-1.5 hover:bg-white transition-all"
      >
        <span
          className={`w-7 h-7 rounded-full flex items-center justify-center text-base shrink-0 ${activeUser.avatarBg}`}
        >
          {activeUser.avatar}
        </span>
        <span className="text-sm font-semibold text-gray-800 hidden sm:block">
          {activeUser.name.split(" ")[0]}
        </span>
        <svg
          className={`w-3.5 h-3.5 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-11 right-0 bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 w-56 animate-in">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-3 pt-1.5 pb-2">
            Switch Profile
          </p>
          {users.map((user) => {
            const isActive = user.id === activeUserId;
            const score = computeCompositeScore(user);
            return (
              <button
                key={user.id}
                onClick={() => {
                  onSwitch(user.id);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700"
                    : "hover:bg-gray-50 text-gray-700"
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-lg shrink-0 ${user.avatarBg}`}
                >
                  {user.avatar}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-semibold truncate">{user.name}</p>
                    {isActive && (
                      <span className="text-[9px] font-bold text-indigo-500 bg-indigo-100 px-1 rounded">
                        YOU
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-gray-400 truncate">
                    {user.school}
                  </p>
                </div>
                <span className="text-xs font-bold text-gray-400 shrink-0">
                  {score}
                </span>
              </button>
            );
          })}
          <div className="mt-2 pt-2 border-t border-gray-100 px-3 pb-1">
            <p className="text-[9px] text-gray-400 leading-relaxed">
              Score = composite of mastery, streak &amp; sessions
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
