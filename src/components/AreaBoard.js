"use client";

import React from "react";
import { AREA_SCENARIOS } from "../data/scenarios.js";
import { CheckCircle, Handshake, Sparkles } from "lucide-react";

export function AreaBoard({
  currentAreaIndex,
  visibleTasks,
  selectedCount,
  onDoTask,
}) {
  const area = AREA_SCENARIOS[currentAreaIndex];
  if (!area) return null;

  return (
    <section
      className={`rounded-3xl border-4 border-slate-300 bg-gradient-to-br ${area.bgGradient} p-5 shadow-md`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{area.emoji}</span>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900">
              Area: {area.name}
            </h2>
            <p className="text-sm md:text-base font-bold text-slate-700">
              {area.subtitle}
            </p>
          </div>
        </div>
        <div className="rounded-full bg-white/90 border-2 border-slate-300 px-3.5 py-1 text-sm font-black text-slate-800">
          Klik tugas untuk dikerjakan!
        </div>
      </div>

      {area.weatherNote && (
        <div className="rounded-xl bg-white/80 border-2 border-white px-3.5 py-2 mb-4 text-sm font-extrabold text-slate-700">
          {area.weatherNote}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {visibleTasks.map((task) => {
          const isHeavy = task.difficulty === "berat";
          return (
            <button
              key={task.id}
              type="button"
              disabled={task.completed}
              onClick={() => onDoTask(task.id)}
              className={`text-left rounded-2xl border-4 p-4 transition-all ${
                task.completed
                  ? "border-emerald-300 bg-emerald-50/80 opacity-80 cursor-default"
                  : isHeavy
                  ? "border-amber-400 bg-white hover:bg-amber-50 active:translate-y-0.5 shadow-[0_5px_0_0_#d97706] cursor-pointer"
                  : "border-emerald-400 bg-white hover:bg-emerald-50 active:translate-y-0.5 shadow-[0_5px_0_0_#059669] cursor-pointer"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{task.emoji}</span>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 leading-tight">
                      {task.title}
                    </h3>
                    <p className="text-sm font-semibold text-slate-600 mt-0.5">
                      {task.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                {task.completed ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 text-white px-3 py-1 text-sm font-black">
                    <CheckCircle className="w-4 h-4" />
                    Selesai!
                  </span>
                ) : isHeavy ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 border border-amber-400 text-amber-950 px-3 py-1 text-xs md:text-sm font-black">
                    <Handshake className="w-4 h-4 text-amber-700" />
                    {selectedCount === 2
                      ? "Siap Dikerjakan Berdua!"
                      : "Tugas Berat (Enak Berdua!)"}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 border border-sky-300 text-sky-900 px-3 py-1 text-xs md:text-sm font-black">
                    <Sparkles className="w-4 h-4 text-sky-600" />
                    Tugas Ringan (1 atau 2 Teman)
                  </span>
                )}

                {!task.completed && task.progress > 0 && (
                  <span className="text-sm font-black text-amber-700">
                    {task.progress}%
                  </span>
                )}
              </div>

              {!task.completed && task.progress > 0 && (
                <div className="mt-2 h-3 w-full rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-300"
                    style={{ width: `${task.progress}%` }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
