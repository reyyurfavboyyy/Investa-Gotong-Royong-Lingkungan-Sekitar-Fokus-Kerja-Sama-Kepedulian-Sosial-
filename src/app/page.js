"use client";

import React, { useMemo, useReducer } from "react";
import {
  buildReflectionSummary,
  createInitialState,
  gameReducer,
  getVisibleTasksForCurrentArea,
} from "../state/gameReducer.js";
import { StartScreen } from "../components/StartScreen.js";
import { TeamStatusBar } from "../components/TeamStatusBar.js";
import { CharacterPanel } from "../components/CharacterPanel.js";
import { AreaBoard } from "../components/AreaBoard.js";
import { DilemmaModal } from "../components/DilemmaModal.js";
import { SummaryScreen } from "../components/SummaryScreen.js";
import { MessageCircle, RotateCcw } from "lucide-react";

export default function HomePage() {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState);

  const visibleTasks = useMemo(
    () => getVisibleTasksForCurrentArea(state),
    [state]
  );

  const summary = useMemo(
    () => (state.phase === "summary" ? buildReflectionSummary(state) : null),
    [state]
  );

  if (state.phase === "start") {
    return (
      <main className="min-h-screen py-4">
        <StartScreen
          onStart={(modeId) => dispatch({ type: "START_GAME", modeId })}
        />
      </main>
    );
  }

  if (state.phase === "summary" && summary) {
    return (
      <main className="min-h-screen py-4">
        <SummaryScreen
          summary={summary}
          onPlayAgain={() =>
            dispatch({ type: "START_GAME", modeId: state.modeId })
          }
          onBackToMenu={() => dispatch({ type: "RESET_GAME" })}
        />
      </main>
    );
  }

  const feedbackBannerClass =
    state.lastFeedbackTone === "good"
      ? "bg-emerald-100 border-emerald-400 text-emerald-950"
      : state.lastFeedbackTone === "warn"
      ? "bg-rose-100 border-rose-400 text-rose-950"
      : "bg-sky-100 border-sky-400 text-sky-950";

  return (
    <main className="min-h-screen mx-auto max-w-5xl px-4 py-5">
      <header className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="text-3xl">🌿</span>
          <h1 className="text-2xl md:text-3xl font-black text-emerald-800">
            Gotong Royong Lingkungan
          </h1>
        </div>
        <button
          type="button"
          onClick={() => dispatch({ type: "RESET_GAME" })}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white border-2 border-slate-300 hover:bg-slate-100 px-3.5 py-2 text-sm font-black text-slate-700 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Menu Mode
        </button>
      </header>

      <TeamStatusBar
        currentAreaIndex={state.currentAreaIndex}
        teamSpirit={state.teamSpirit}
        environmentScore={state.environmentScore}
        timeLeft={state.timeLeft}
        maxTime={state.maxTime}
        unlimitedTime={state.unlimitedTime}
        cheerCharges={state.cheerCharges}
        onCheerTeam={() => dispatch({ type: "CHEER_TEAM" })}
      />

      <div
        className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 mb-5 font-extrabold text-base md:text-lg ${feedbackBannerClass}`}
        role="status"
      >
        <MessageCircle className="w-6 h-6 shrink-0" />
        <span>{state.lastMessage}</span>
      </div>

      <CharacterPanel
        characters={state.characters}
        selectedIds={state.selectedCharacterIds}
        onToggleCharacter={(id) =>
          dispatch({ type: "TOGGLE_CHARACTER", characterId: id })
        }
        onRestCharacter={(id) =>
          dispatch({ type: "REST_CHARACTER", characterId: id })
        }
      />

      <AreaBoard
        currentAreaIndex={state.currentAreaIndex}
        visibleTasks={visibleTasks}
        selectedCount={state.selectedCharacterIds.length}
        onDoTask={(taskId) => dispatch({ type: "DO_TASK", taskId })}
      />

      {state.phase === "dilemma" && state.activeDilemma && (
        <DilemmaModal
          dilemma={state.activeDilemma}
          onChoose={(option) =>
            dispatch({ type: "RESOLVE_DILEMMA", option })
          }
        />
      )}
    </main>
  );
}
