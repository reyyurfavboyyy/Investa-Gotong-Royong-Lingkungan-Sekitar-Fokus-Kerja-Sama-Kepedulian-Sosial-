import { Router } from "express";
import {
  createReflection,
  getHealth,
  getScenarios,
  listReflections,
} from "../controllers/gameController.js";

export const gameRouter = Router();

gameRouter.get("/health", getHealth);
gameRouter.get("/scenarios", getScenarios);
gameRouter.get("/reflections", listReflections);
gameRouter.post("/reflections", createReflection);
