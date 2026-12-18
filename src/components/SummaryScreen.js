"use client";

import React, { useEffect, useState } from "react";
import { Award, CheckCircle2, Heart, RotateCcw, Trees } from "lucide-react";
import { saveReflectionNote } from "../services/reflectionClient.js";

export function SummaryScreen({ summary, onPlayAgain, onBackToMenu }) {
  const [savedServer, setSavedServer] = useState(null);

  useEffect(() => {
    let active = true;
    saveReflectionNote(summary).then((res) => {
      if (active) {
        setSavedServer(res.savedToServer);
      }
    });
    return () => {
      active = false;
    };
  }, [summary]);

  const totalAverage = Math.round(
    (summary.teamSpirit + summary.environmentScore) / 2
  );
  const stars = totalAverage >= 80 ? 3 : totalAverage >= 55 ? 2 : 1;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 animate-pop-in">
      <div className="rounded-3xl border-4 border-emerald-500 bg-white/95 p-6 md:p-10 shadow-xl text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-100 border-4 border-amber-400 mb-4">
          <Award className="w-11 h-11 text-amber-600" />
        </div>

        <h1 className="text-3xl md:text-4xl font-black text-emerald-800 mb-2">
          Kerja Bakti Selesai!
        </h1>
        <div className="text-4xl mb-4" aria-label={`${stars} bintang`}>
          {"⭐".repeat(stars)}
        </div>

        {/* Lencana Prestasi */}
        {summary.badges && summary.badges.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
            {summary.badges.map((badge, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border-2 border-indigo-300 px-4 py-1.5 text-sm font-black text-indigo-900"
              >
                <span className="text-lg">{badge.emoji}</span>
                <span>{badge.title}</span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-4">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500 mx-auto mb-1" />
            <div className="text-sm font-bold text-rose-900">Semangat Tim</div>
            <div className="text-2xl font-black text-rose-700">
              {summary.teamSpirit}%
            </div>
          </div>

          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4">
            <Trees className="w-6 h-6 text-emerald-600 mx-auto mb-1" />
            <div className="text-sm font-bold text-emerald-900">
              Kondisi Lingkungan
            </div>
            <div className="text-2xl font-black text-emerald-700">
              {summary.environmentScore}%
            </div>
          </div>

          <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-4">
            <CheckCircle2 className="w-6 h-6 text-sky-600 mx-auto mb-1" />
            <div className="text-sm font-bold text-sky-900">Tugas Selesai</div>
            <div className="text-2xl font-black text-sky-700">
              {summary.tasksCompleted} Tugas
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-amber-50 border-4 border-amber-300 p-5 text-left mb-7">
          <h2 className="text-xl font-black text-amber-950 mb-3">
            📝 Catatan Refleksi Hari Ini:
          </h2>
          <ul className="space-y-2.5">
            {summary.reflections.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-base md:text-lg font-bold text-slate-800"
              >
                <span className="shrink-0">🌟</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          {savedServer === true && (
            <p className="mt-3 text-xs font-bold text-emerald-700">
              ✅ Catatan refleksi tersimpan di server kelas.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex items-center justify-center gap-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:translate-y-1 text-white text-xl md:text-2xl font-black px-8 py-4 shadow-[0_6px_0_0_#047857] transition-all cursor-pointer"
          >
            <RotateCcw className="w-6 h-6" />
            Main Lagi!
          </button>

          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-sky-100 hover:bg-sky-200 border-4 border-sky-400 text-sky-900 text-lg md:text-xl font-black px-6 py-4 transition-all cursor-pointer"
          >
            🏠 Pilih Mode Lain
          </button>
        </div>
      </div>
    </div>
  );
}
