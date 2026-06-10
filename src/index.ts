import { config } from "./config";
import logger from "./utils/logger";
import { client, loginBot } from "./bot/client";
import { handleMessage } from "./bot/handler";
import { startServer } from "./http/server";

async function main(): Promise<void> {
  // Validate config by loading it (throws on missing vars)
  logger.info(`Starting anime-bot in ${config.nodeEnv} mode`);

  // Start HTTP server
  await startServer();

  // Register Discord message handler
  client.on("messageCreate", handleMessage);

  // Login Discord client
  await loginBot();
}

// Graceful shutdown
async function shutdown(signal: string): Promise<void> {
  logger.info(`Received ${signal}, shutting down gracefully...`);
  client.destroy();
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

main().catch((err) => {
  logger.error(
    `Failed to start: ${err instanceof Error ? err.message : String(err)}`,
  );
  process.exit(1);
});
