import express from "express";
import { config } from "../config";
import logger from "../utils/logger";
import healthRouter from "./routes/health";

const app = express();

app.use(healthRouter);

export function startServer(): Promise<void> {
  return new Promise((resolve) => {
    app.listen(config.port, () => {
      logger.info(`HTTP server running on port ${config.port}`);
      resolve();
    });
  });
}

export default app;
