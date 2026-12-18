import test from "node:test";
import assert from "node:assert/strict";
import {
  buildReflectionSummary,
  createInitialState,
  gameReducer,
  getVisibleTasksForCurrentArea,
} from "../src/state/gameReducer.js";

test("memulai game dan menampilkan tugas gelombang pertama saja", () => {
  const init = createInitialState();
  assert.equal(init.phase, "start");

  const started = gameReducer(init, { type: "START_GAME" });
  assert.equal(started.phase, "playing");
  assert.equal(started.characters.length, 3);

  const visible = getVisibleTasksForCurrentArea(started);
  assert.equal(visible.length, 2);
  assert.ok(visible.every((t) => t.wave === 1));
});

test("tugas ringan selesai dan membuka tugas gelombang kedua secara bertahap", () => {
  let state = gameReducer(createInitialState(), { type: "START_GAME" });
  state = gameReducer(state, { type: "DO_TASK", taskId: "hs-1" });

  const task1 = state.tasks.find((t) => t.id === "hs-1");
  assert.equal(task1?.completed, true);

  const visible = getVisibleTasksForCurrentArea(state);
  assert.equal(visible.length, 4);
});

test("tugas berat lebih cepat selesai jika dikerjakan berdua (gotong royong)", () => {
  let state = gameReducer(createInitialState(), { type: "START_GAME" });
  state = gameReducer(state, { type: "TOGGLE_CHARACTER", characterId: "bima" });
  assert.equal(state.selectedCharacterIds.length, 2);

  const initialSpirit = state.teamSpirit;
  state = gameReducer(state, { type: "DO_TASK", taskId: "hs-2" });

  const heavyTask = state.tasks.find((t) => t.id === "hs-2");
  assert.equal(heavyTask?.completed, true);
  assert.equal(state.coopCount, 1);
  assert.ok(state.teamSpirit > initialSpirit);
});

test("memberi istirahat memulihkan tenaga karakter dan menambah semangat tim", () => {
  let state = gameReducer(createInitialState(), { type: "START_GAME" });
  state = gameReducer(state, { type: "DO_TASK", taskId: "hs-2" });
  const sariAfterWork = state.characters.find((c) => c.id === "sari");
  assert.ok(sariAfterWork.stamina < 100);

  const spiritBefore = state.teamSpirit;
  state = gameReducer(state, { type: "REST_CHARACTER", characterId: "sari" });
  const sariAfterRest = state.characters.find((c) => c.id === "sari");
  assert.ok(sariAfterRest.stamina > sariAfterWork.stamina);
  assert.equal(state.restCount, 1);
  assert.ok(state.teamSpirit >= spiritBefore);
});

test("dilema muncul setelah 2 tugas di area dan menghasilkan lencana di ringkasan", () => {
  let state = gameReducer(createInitialState(), { type: "START_GAME" });
  state = gameReducer(state, { type: "TOGGLE_CHARACTER", characterId: "bima" });
  state = gameReducer(state, { type: "DO_TASK", taskId: "hs-1" });
  state = gameReducer(state, { type: "DO_TASK", taskId: "hs-2" });

  assert.equal(state.phase, "dilemma");
  assert.ok(state.activeDilemma);

  const opt = state.activeDilemma.options[0];
  state = gameReducer(state, { type: "RESOLVE_DILEMMA", option: opt });
  assert.equal(state.phase, "playing");
  assert.equal(state.activeDilemma, null);

  const summary = buildReflectionSummary(state);
  assert.equal(summary.reflections.length, 3);
  assert.ok(summary.badges.length >= 1);
});

test("mode santai tidak mengurangi sisa waktu dan tombol Semangati Tim menambah semangat", () => {
  let state = gameReducer(createInitialState(), {
    type: "START_GAME",
    modeId: "santai",
  });
  assert.equal(state.unlimitedTime, true);
  const initialTime = state.timeLeft;

  state = gameReducer(state, { type: "DO_TASK", taskId: "hs-1" });
  assert.equal(state.timeLeft, initialTime);

  const spiritBefore = state.teamSpirit;
  state = gameReducer(state, { type: "CHEER_TEAM" });
  assert.equal(state.cheerCharges, 2);
  assert.ok(state.teamSpirit > spiritBefore);
});
