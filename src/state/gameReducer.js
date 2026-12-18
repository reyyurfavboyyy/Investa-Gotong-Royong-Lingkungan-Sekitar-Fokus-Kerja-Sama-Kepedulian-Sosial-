import {
  AREA_SCENARIOS,
  GAME_MODES,
  INITIAL_CHARACTERS,
} from "../data/scenarios.js";

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

function deriveStatus(stamina, currentStatus) {
  if (stamina <= 0) return "istirahat";
  if (currentStatus === "istirahat" && stamina < 30) return "istirahat";
  if (stamina <= 25) return "lelah";
  return "siap";
}

export function createInitialState(modeId = "petualangan") {
  const mode = GAME_MODES.find((m) => m.id === modeId) ?? GAME_MODES[0];
  const allTasks = AREA_SCENARIOS.flatMap((area) =>
    area.tasks.map((t) => ({ ...t }))
  );

  return {
    phase: "start",
    modeId: mode.id,
    unlimitedTime: mode.unlimitedTime,
    currentAreaIndex: 0,
    characters: INITIAL_CHARACTERS.map((c) => ({ ...c })),
    selectedCharacterIds: [INITIAL_CHARACTERS[0].id],
    tasks: allTasks,
    teamSpirit: 65,
    environmentScore: 20,
    timeLeft: mode.maxTime,
    maxTime: mode.maxTime,
    cheerCharges: 3, // Tombol "Semangati Tim!" tersedia 3x per sesi
    activeDilemma: null,
    resolvedDilemmaIds: [],
    lastMessage:
      "Pilih 1 atau 2 teman, lalu klik tugas untuk mulai gotong royong!",
    lastFeedbackTone: "info",
    coopCount: 0,
    restCount: 0,
    tasksCompleted: 0,
  };
}

export function getVisibleTasksForCurrentArea(state) {
  const area = AREA_SCENARIOS[state.currentAreaIndex];
  if (!area) return [];
  const areaTasks = state.tasks.filter((t) => t.areaId === area.id);
  const wave1CompletedCount = areaTasks.filter(
    (t) => t.wave === 1 && t.completed
  ).length;

  return areaTasks.filter((t) => t.wave === 1 || wave1CompletedCount >= 1);
}

export function computeBadges(state) {
  const badges = [];
  if (state.coopCount >= 3) {
    badges.push({
      emoji: "🤝",
      title: "Bintang Kompak",
      desc: "Sering bekerja berdua!",
    });
  }
  if (state.restCount >= 1) {
    badges.push({
      emoji: "🥤",
      title: "Sahabat Peduli",
      desc: "Menjaga tenaga teman!",
    });
  }
  if (state.environmentScore >= 75) {
    badges.push({
      emoji: "✨",
      title: "Penjaga Lingkungan",
      desc: "Lingkungan bersih & rapi!",
    });
  }
  if (state.teamSpirit >= 85) {
    badges.push({
      emoji: "🏆",
      title: "Tim Semangat",
      desc: "Semangat tim luar biasa!",
    });
  }
  if (badges.length === 0) {
    badges.push({
      emoji: "🌱",
      title: "Pahlawan Pemula",
      desc: "Sudah berani mencoba!",
    });
  }
  return badges;
}

export function buildReflectionSummary(state) {
  const reflections = [];

  if (state.coopCount >= 2) {
    reflections.push(
      `Hebat! Kamu mengajak teman bekerja berdua sebanyak ${state.coopCount} kali sehingga tugas berat terasa ringan.`
    );
  } else {
    reflections.push(
      "Lain kali, coba ajak 2 teman bekerja bersama pada tugas berat agar lebih cepat dan tidak cepat lelah."
    );
  }

  if (state.restCount >= 1 || state.teamSpirit >= 75) {
    reflections.push(
      "Kamu peduli pada teman yang kelelahan dan menjaga semangat tim tetap ceria."
    );
  } else {
    reflections.push(
      "Ingat ya, beri waktu istirahat jika ada teman yang tenaganya hampir habis."
    );
  }

  if (state.environmentScore >= 75) {
    reflections.push(
      "Lingkungan sekolah, taman, dan pos ronda kini bersih, rapi, dan nyaman untuk semua!"
    );
  } else {
    reflections.push(
      "Setiap sampah yang kita pungut dan barang yang kita rapikan membuat lingkungan lebih nyaman."
    );
  }

  return {
    modeId: state.modeId,
    teamSpirit: state.teamSpirit,
    environmentScore: state.environmentScore,
    tasksCompleted: state.tasksCompleted,
    coopCount: state.coopCount,
    restCount: state.restCount,
    badges: computeBadges(state),
    reflections,
    createdAt: new Date().toISOString(),
  };
}

function checkAreaProgression(state) {
  const currentArea = AREA_SCENARIOS[state.currentAreaIndex];
  if (!currentArea) return { ...state, phase: "summary" };

  const areaTasks = state.tasks.filter((t) => t.areaId === currentArea.id);
  const completedInArea = areaTasks.filter((t) => t.completed).length;
  const allAreaDone = completedInArea === areaTasks.length;
  const hasTime = state.unlimitedTime || state.timeLeft > 0;

  const dilemmaResolved = state.resolvedDilemmaIds.includes(
    currentArea.dilemma.id
  );
  if (!dilemmaResolved && completedInArea >= 2 && hasTime) {
    return {
      ...state,
      phase: "dilemma",
      activeDilemma: currentArea.dilemma,
    };
  }

  if (allAreaDone) {
    if (state.currentAreaIndex < AREA_SCENARIOS.length - 1 && hasTime) {
      const nextIndex = state.currentAreaIndex + 1;
      const nextArea = AREA_SCENARIOS[nextIndex];
      return {
        ...state,
        currentAreaIndex: nextIndex,
        lastMessage: `Asyik! ${currentArea.name} sudah rapi! Sekarang lanjut ke ${nextArea.name}!`,
        lastFeedbackTone: "good",
      };
    }
    return {
      ...state,
      phase: "summary",
      lastMessage: "Kerja bakti selesai! Ayo lihat hasil gotong royong kita.",
      lastFeedbackTone: "good",
    };
  }

  if (!state.unlimitedTime && state.timeLeft <= 0) {
    return {
      ...state,
      phase: "summary",
      lastMessage:
        "Waktu kerja bakti selesai! Terima kasih sudah berusaha bersama.",
      lastFeedbackTone: "info",
    };
  }

  return state;
}

export function gameReducer(state, action) {
  switch (action.type) {
    case "START_GAME": {
      const fresh = createInitialState(action.modeId ?? state.modeId);
      return {
        ...fresh,
        phase: "playing",
      };
    }

    case "RESET_GAME": {
      return createInitialState(state.modeId);
    }

    case "TOGGLE_CHARACTER": {
      const char = state.characters.find((c) => c.id === action.characterId);
      if (!char) return state;

      if (char.status === "istirahat") {
        return {
          ...state,
          lastMessage: `${char.name} sedang istirahat. Klik tombol "Istirahat" untuk memulihkan tenaganya!`,
          lastFeedbackTone: "warn",
        };
      }

      const exists = state.selectedCharacterIds.includes(action.characterId);
      let nextSelected;

      if (exists) {
        nextSelected = state.selectedCharacterIds.filter(
          (id) => id !== action.characterId
        );
      } else if (state.selectedCharacterIds.length >= 2) {
        nextSelected = [state.selectedCharacterIds[1], action.characterId];
      } else {
        nextSelected = [...state.selectedCharacterIds, action.characterId];
      }

      return {
        ...state,
        selectedCharacterIds: nextSelected,
      };
    }

    case "REST_CHARACTER": {
      const target = state.characters.find((c) => c.id === action.characterId);
      if (!target) return state;

      const updatedChars = state.characters.map((c) => {
        if (c.id !== action.characterId) return c;
        const nextStamina = clamp(c.stamina + 45, 0, c.maxStamina);
        return {
          ...c,
          stamina: nextStamina,
          status: "siap",
        };
      });

      const nextSpirit = clamp(
        state.teamSpirit + (target.stamina < 50 ? 4 : 1),
        0,
        100
      );
      const nextTime = state.unlimitedTime
        ? state.timeLeft
        : Math.max(0, state.timeLeft - 1);

      const nextState = {
        ...state,
        characters: updatedChars,
        teamSpirit: nextSpirit,
        timeLeft: nextTime,
        restCount: state.restCount + 1,
        lastMessage: `${target.name} minum air & istirahat sebentar. Tenaganya kembali penuh!`,
        lastFeedbackTone: "good",
      };

      return checkAreaProgression(nextState);
    }

    case "CHEER_TEAM": {
      if (state.cheerCharges <= 0) return state;
      const updatedChars = state.characters.map((c) => {
        const nextStamina = clamp(c.stamina + 15, 0, c.maxStamina);
        return {
          ...c,
          stamina: nextStamina,
          status: deriveStatus(nextStamina, "siap"),
        };
      });

      return {
        ...state,
        characters: updatedChars,
        teamSpirit: clamp(state.teamSpirit + 8, 0, 100),
        cheerCharges: state.cheerCharges - 1,
        lastMessage:
          "📣 Semangat! Semua teman tersenyum dan mendapat +15% tenaga!",
        lastFeedbackTone: "good",
      };
    }

    case "DO_TASK": {
      const task = state.tasks.find((t) => t.id === action.taskId);
      if (!task || task.completed) return state;

      const activeWorkers = state.characters.filter(
        (c) =>
          state.selectedCharacterIds.includes(c.id) && c.status !== "istirahat"
      );

      if (activeWorkers.length === 0) {
        return {
          ...state,
          lastMessage:
            "Pilih minimal 1 teman yang siap bekerja (tidak sedang istirahat)!",
          lastFeedbackTone: "warn",
        };
      }

      const isCoop = activeWorkers.length === 2;
      const hasPreferredRole = activeWorkers.some(
        (w) => w.role === task.preferredRole
      );
      const anyTired = activeWorkers.some((w) => w.status === "lelah");

      let progressGain = 100;
      if (!isCoop) {
        if (task.difficulty === "berat") {
          progressGain = anyTired ? 40 : 60;
        } else {
          progressGain = anyTired ? 55 : 100;
        }
      }

      const nextProgress = clamp(task.progress + progressGain, 0, 100);
      const nowCompleted = nextProgress >= 100;

      const baseCost = isCoop ? task.staminaCostCoop : task.staminaCostSolo;
      const roleDiscount = hasPreferredRole ? 4 : 0;
      const finalCost = Math.max(6, baseCost - roleDiscount);

      const workerIds = new Set(activeWorkers.map((w) => w.id));

      const updatedChars = state.characters.map((c) => {
        if (workerIds.has(c.id)) {
          const nextStamina = clamp(c.stamina - finalCost, 0, c.maxStamina);
          return {
            ...c,
            stamina: nextStamina,
            status: deriveStatus(nextStamina, c.status),
          };
        }
        if (c.status === "istirahat") {
          const recovered = clamp(c.stamina + 25, 0, c.maxStamina);
          return {
            ...c,
            stamina: recovered,
            status: deriveStatus(recovered, "siap"),
          };
        }
        return c;
      });

      const nextSelected = state.selectedCharacterIds.filter((id) => {
        const ch = updatedChars.find((c) => c.id === id);
        return ch && ch.status !== "istirahat";
      });

      const updatedTasks = state.tasks.map((t) =>
        t.id === task.id
          ? { ...t, progress: nextProgress, completed: nowCompleted }
          : t
      );

      const spiritGain = isCoop ? 6 : nowCompleted ? 2 : 0;
      const envGain = nowCompleted
        ? task.envReward
        : Math.round(task.envReward / 3);

      const workerNames = activeWorkers.map((w) => w.name).join(" & ");
      let message = "";
      let tone = "good";

      if (nowCompleted && isCoop) {
        message = `Hebat! ${workerNames} kompak menyelesaikan "${task.title}" berdua!`;
      } else if (nowCompleted) {
        message = `Bagus! ${workerNames} berhasil menyelesaikan "${task.title}".`;
      } else {
        message = `Tugas "${task.title}" masih berat! Ajak 1 teman lagi supaya cepat selesai.`;
        tone = "info";
      }

      const nextState = {
        ...state,
        characters: updatedChars,
        selectedCharacterIds:
          nextSelected.length > 0
            ? nextSelected
            : updatedChars
                .filter((c) => c.status !== "istirahat")
                .slice(0, 1)
                .map((c) => c.id),
        tasks: updatedTasks,
        teamSpirit: clamp(state.teamSpirit + spiritGain, 0, 100),
        environmentScore: clamp(state.environmentScore + envGain, 0, 100),
        timeLeft: state.unlimitedTime
          ? state.timeLeft
          : Math.max(0, state.timeLeft - 1),
        coopCount: state.coopCount + (isCoop ? 1 : 0),
        tasksCompleted: state.tasksCompleted + (nowCompleted ? 1 : 0),
        lastMessage: message,
        lastFeedbackTone: tone,
      };

      return checkAreaProgression(nextState);
    }

    case "RESOLVE_DILEMMA": {
      if (!state.activeDilemma) return state;
      const opt = action.option;
      const healAmount = opt.healAllStamina ?? 0;

      const updatedChars =
        healAmount > 0
          ? state.characters.map((c) => {
              const nextStamina = clamp(c.stamina + healAmount, 0, c.maxStamina);
              return {
                ...c,
                stamina: nextStamina,
                status: deriveStatus(nextStamina, "siap"),
              };
            })
          : state.characters;

      const nextTime = state.unlimitedTime
        ? state.timeLeft
        : Math.max(0, state.timeLeft + opt.timeDelta);

      const nextState = {
        ...state,
        phase: "playing",
        characters: updatedChars,
        activeDilemma: null,
        resolvedDilemmaIds: [
          ...state.resolvedDilemmaIds,
          state.activeDilemma.id,
        ],
        teamSpirit: clamp(state.teamSpirit + opt.spiritDelta, 0, 100),
        environmentScore: clamp(state.environmentScore + opt.envDelta, 0, 100),
        timeLeft: nextTime,
        lastMessage: opt.feedback,
        lastFeedbackTone: opt.spiritDelta >= 0 ? "good" : "warn",
      };

      return checkAreaProgression(nextState);
    }

    default:
      return state;
  }
}
