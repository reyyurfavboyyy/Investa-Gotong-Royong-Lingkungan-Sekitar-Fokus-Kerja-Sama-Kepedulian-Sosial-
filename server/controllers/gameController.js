import { AREA_SCENARIOS, INITIAL_CHARACTERS } from "../../src/data/scenarios.js";

const savedReflections = [];

export function getHealth(_req, res) {
  res.json({ ok: true, service: "gotong-royong-api" });
}

export function getScenarios(_req, res) {
  res.json({
    characters: INITIAL_CHARACTERS,
    areas: AREA_SCENARIOS,
  });
}

export function listReflections(_req, res) {
  res.json({ reflections: savedReflections.slice(-20).reverse() });
}

export function createReflection(req, res) {
  const body = req.body ?? {};
  if (
    typeof body.teamSpirit !== "number" ||
    typeof body.environmentScore !== "number" ||
    !Array.isArray(body.reflections)
  ) {
    res.status(400).json({ error: "Data refleksi tidak valid" });
    return;
  }

  const note = {
    id: `ref-${Date.now()}`,
    teamSpirit: body.teamSpirit,
    environmentScore: body.environmentScore,
    tasksCompleted: body.tasksCompleted ?? 0,
    coopCount: body.coopCount ?? 0,
    restCount: body.restCount ?? 0,
    reflections: body.reflections.slice(0, 5),
    createdAt: body.createdAt ?? new Date().toISOString(),
  };

  savedReflections.push(note);
  res.status(201).json({ reflection: note });
}
