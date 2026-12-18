"use client";

import React from "react";

export function DilemmaModal({ dilemma, onChoose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dilemma-title"
    >
      <div className="w-full max-w-lg rounded-3xl border-4 border-amber-500 bg-white p-6 md:p-8 shadow-2xl animate-pop-in">
        <div className="text-center mb-5">
          <div className="text-6xl mb-3">{dilemma.emoji}</div>
          <span className="inline-block rounded-full bg-amber-100 border-2 border-amber-400 px-3 py-1 text-xs md:text-sm font-black text-amber-900 mb-2">
            Kejadian di Lapangan!
          </span>
          <h2
            id="dilemma-title"
            className="text-2xl md:text-3xl font-black text-slate-900 mb-2"
          >
            {dilemma.title}
          </h2>
          <p className="text-lg font-semibold text-slate-700 leading-relaxed">
            {dilemma.story}
          </p>
        </div>

        <div className="space-y-3">
          {dilemma.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChoose(opt)}
              className="w-full flex items-center gap-4 rounded-2xl border-4 border-sky-400 bg-sky-50 hover:bg-sky-100 active:translate-y-0.5 p-4 text-left shadow-[0_4px_0_0_#0284c7] transition-all cursor-pointer"
            >
              <span className="text-3xl shrink-0">{opt.icon}</span>
              <span className="text-base md:text-lg font-black text-slate-900">
                {opt.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
