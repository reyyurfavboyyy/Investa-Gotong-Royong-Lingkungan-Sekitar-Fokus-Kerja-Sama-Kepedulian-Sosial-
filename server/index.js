import express from "express";
import cors from "cors";
import { pathToFileURL } from "node:url";
import { gameRouter } from "./routes/gameRoutes.js";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json());
app.use("/api", gameRouter);

const isMain =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  app.listen(PORT, () => {
    console.log(`Express API Gotong Royong berjalan di http://localhost:${PORT}`);
  });
}

export default app;
