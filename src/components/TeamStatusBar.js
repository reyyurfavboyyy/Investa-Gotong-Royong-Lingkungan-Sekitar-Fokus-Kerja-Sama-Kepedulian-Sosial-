"use client";

import React from "react";
import { AREA_SCENARIOS } from "../data/scenarios.js";
import { Clock, Heart, Megaphone, Trees } from "lucide-react";

export function TeamStatusBar({
  currentAreaIndex,
  teamSpirit,
  environmentScore,
  timeLeft,
  maxTime,
  unlimitedTime,
  cheerCharges,
  onCheerTeam,
}) {
  return (
    <div className="rounded-3xl border-4 border-slate-300 bg-white/95 p-4 shadow-md mb-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b-2 border-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          {AREA_SCENARIOS.map((area, idx) => {
            const isCurrent = idx === currentAreaIndex;
            const isDone = idx < currentAreaIndex;
            return (
              <div
                key={area.id}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm md:text-base font-extrabold border-2 transition-all ${
                  isCurrent
                    ? "bg-amber-100 border-amber-500 text-amber-950 scale-105 shadow-sm"
                    : isDone
                    ? "bg-emerald-100 border-emerald-400 text-emerald-900"
                    : "bg-slate-100 border-slate-200 text-slate-500"
                }`}
              >
                <span>{area.emoji}</span>
                <span>{area.name}</span>
                {isDone && <span>✅</span>}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCheerTeam}
            disabled={cheerCharges <= 0}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm md:text-base font-black border-2 transition-all ${
              cheerCharges > 0
                ? "bg-amber-400 hover:bg-amber-500 border-amber-600 text-slate-950 shadow-sm cursor-pointer active:translate-y-0.5"
                : "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          >
            <Megaphone className="w-4 h-4" />
            Semangati Tim! ({cheerCharges})
          </button>

          <div className="flex items-center gap-2 rounded-full bg-indigo-100 border-2 border-indigo-400 px-4 py-1.5 text-indigo-950 font-black text-sm md:text-base">
            <Clock className="w-5 h-5 text-indigo-600" />
            <span>
              {unlimitedTime
                ? "Mode Santai (∞)"
                : `Sisa Waktu: ${timeLeft}/${maxTime}`}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-rose-50 border-2 border-rose-200 p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="flex items-center gap-2 font-black text-rose-900 text-base md:text-lg">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
              Semangat Tim
            </span>
            <span className="font-black text-rose-900 text-lg">
              {teamSpirit}%
            </span>
          </div>
          <div className="h-5 w-full rounded-full bg-white border-2 border-rose-200 overflow-hidden">
            <div
              className="h-full bg-rose-500 transition-all duration-300 rounded-full"
              style={{ width: `${teamSpirit}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="flex items-center gap-2 font-black text-emerald-900 text-base md:text-lg">
              <Trees className="w-5 h-5 text-emerald-600" />
              Kondisi Lingkungan
            </span>
            <span className="font-black text-emerald-900 text-lg">
              {environmentScore}%
            </span>
          </div>
          <div className="h-5 w-full rounded-full bg-white border-2 border-emerald-200 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
              style={{ width: `${environmentScore}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
