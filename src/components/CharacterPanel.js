"use client";

import React from "react";
import { BatteryCharging, CheckCircle2, Coffee } from "lucide-react";

export function CharacterPanel({
  characters,
  selectedIds,
  onToggleCharacter,
  onRestCharacter,
}) {
  const isCoop = selectedIds.length === 2;

  return (
    <section className="mb-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 className="text-xl md:text-2xl font-black text-slate-800">
          👥 Pilih Anggota Tim (1 atau 2 Teman)
        </h2>
        <div
          className={`rounded-full px-4 py-1 text-sm md:text-base font-black border-2 ${
            isCoop
              ? "bg-amber-100 border-amber-500 text-amber-950"
              : "bg-sky-100 border-sky-400 text-sky-900"
          }`}
        >
          {isCoop
            ? "🤝 Mode Berdua: Tugas Berat Lebih Cepat!"
            : selectedIds.length === 1
            ? "☝️ Mode Sendiri (Klik 1 teman lagi untuk berdua)"
            : "👇 Klik teman untuk memilih"}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {characters.map((char) => {
          const isSelected = selectedIds.includes(char.id);
          const isResting = char.status === "istirahat";
          const isTired = char.status === "lelah";

          const staminaBarColor =
            char.stamina > 55
              ? "bg-emerald-500"
              : char.stamina > 25
              ? "bg-amber-400"
              : "bg-rose-500";

          const statusBadge = isResting
            ? { text: "😴 Istirahat", cls: "bg-slate-200 text-slate-700" }
            : isTired
            ? { text: "😓 Agak Lelah", cls: "bg-rose-100 text-rose-800" }
            : { text: "😄 Siap!", cls: "bg-emerald-100 text-emerald-800" };

          return (
            <div
              key={char.id}
              className={`rounded-3xl border-4 p-4 transition-all ${
                isSelected
                  ? "border-amber-500 bg-amber-50 shadow-lg ring-4 ring-amber-200"
                  : `${char.borderColor} bg-white shadow-sm`
              }`}
            >
              <button
                type="button"
                onClick={() => onToggleCharacter(char.id)}
                className="w-full text-left cursor-pointer focus:outline-none"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{char.emoji}</span>
                    <div>
                      <h3 className={`text-xl font-black ${char.color}`}>
                        {char.name}
                      </h3>
                      <p className="text-xs md:text-sm font-bold text-slate-600">
                        {char.roleLabel}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${statusBadge.cls}`}
                    >
                      {statusBadge.text}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 text-white px-2.5 py-0.5 text-xs font-black">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Dipilih
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-2 mb-3">
                  <div className="flex items-center justify-between text-xs md:text-sm font-extrabold text-slate-700 mb-1">
                    <span className="flex items-center gap-1">
                      <BatteryCharging className="w-4 h-4 text-emerald-600" />
                      Tenaga
                    </span>
                    <span>{char.stamina}%</span>
                  </div>
                  <div className="h-4 w-full rounded-full bg-slate-100 border-2 border-slate-200 overflow-hidden">
                    <div
                      className={`h-full ${staminaBarColor} transition-all duration-300 rounded-full`}
                      style={{ width: `${char.stamina}%` }}
                    />
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onRestCharacter(char.id)}
                disabled={char.stamina >= 95}
                className={`w-full flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-sm md:text-base font-black transition-all ${
                  char.stamina >= 95
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                    : "bg-sky-500 hover:bg-sky-600 active:translate-y-0.5 text-white shadow-[0_3px_0_0_#0369a1] cursor-pointer"
                }`}
              >
                <Coffee className="w-4 h-4" />
                {isResting ? "Pulihkan Tenaga (+45%)" : "Beri Istirahat (+45%)"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
