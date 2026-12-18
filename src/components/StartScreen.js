"use client";

import React, { useState } from "react";
import { GAME_MODES, INITIAL_CHARACTERS } from "../data/scenarios.js";
import { Play, Sparkles, Users } from "lucide-react";

export function StartScreen({ onStart }) {
  const [selectedMode, setSelectedMode] = useState("petualangan");

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 animate-pop-in">
      <div className="rounded-3xl border-4 border-emerald-500 bg-white/95 p-6 md:p-10 shadow-xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 border-2 border-amber-400 px-4 py-1.5 text-sm md:text-base font-extrabold text-amber-900 mb-4">
          <Sparkles className="w-5 h-5 text-amber-600" />
          Game Edukasi SD Kelas 1–3
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-emerald-800 tracking-tight mb-3">
          Gotong Royong Lingkungan Sekitar
        </h1>
        <p className="text-lg md:text-xl font-semibold text-slate-700 max-w-2xl mx-auto mb-6">
          Ayo pimpin tim kecil membersihkan sekolah, taman RT, dan pos ronda!
          Bekerja sama membuat tugas berat jadi ringan.
        </p>

        {/* Pilih Mode Permainan */}
        <div className="mb-7 text-left">
          <h2 className="text-lg md:text-xl font-black text-slate-800 mb-3 text-center">
            🎮 Pilih Mode Permainan:
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {GAME_MODES.map((mode) => {
              const active = selectedMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setSelectedMode(mode.id)}
                  className={`rounded-2xl border-4 p-4 text-left transition-all cursor-pointer ${
                    active
                      ? "border-amber-500 bg-amber-50 shadow-md ring-4 ring-amber-200"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl">{mode.emoji}</span>
                    <span className="font-black text-base md:text-lg text-slate-900">
                      {mode.name}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm font-semibold text-slate-600">
                    {mode.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Karakter Tim */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
          {INITIAL_CHARACTERS.map((char) => (
            <div
              key={char.id}
              className={`rounded-2xl border-4 ${char.borderColor} ${char.bgColor} p-4 flex flex-col items-center text-center shadow-sm`}
            >
              <div className="text-5xl mb-2 animate-float-slow">
                {char.emoji}
              </div>
              <h2 className={`text-xl font-black ${char.color}`}>
                {char.name}
              </h2>
              <span className="inline-block rounded-full bg-white/80 px-3 py-0.5 text-sm font-bold text-slate-800 mt-1 mb-2">
                {char.roleLabel}
              </span>
              <p className="text-sm font-semibold text-slate-700">
                {char.shortTip}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-4 mb-7 text-left max-w-2xl mx-auto">
          <h3 className="flex items-center gap-2 text-lg font-black text-sky-900 mb-2">
            <Users className="w-5 h-5 text-sky-600" />
            Cara Bermain:
          </h3>
          <ul className="space-y-1.5 text-base font-semibold text-slate-700">
            <li>
              1️⃣ Pilih <strong>1 atau 2 teman</strong> untuk mengerjakan tugas.
            </li>
            <li>
              2️⃣ Tugas berat lebih cepat selesai jika dikerjakan{" "}
              <strong>berdua</strong>!
            </li>
            <li>
              3️⃣ Jika teman lelah, beri tombol <strong>Istirahat</strong> atau{" "}
              <strong>Semangati Tim!</strong>
            </li>
          </ul>
        </div>

        <button
          type="button"
          onClick={() => onStart(selectedMode)}
          className="inline-flex items-center justify-center gap-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:translate-y-1 text-white text-2xl font-black px-10 py-5 shadow-[0_6px_0_0_#047857] transition-all cursor-pointer"
        >
          <Play className="w-7 h-7 fill-current" />
          Ayo Mulai Kerja Bakti!
        </button>
      </div>
    </div>
  );
}
