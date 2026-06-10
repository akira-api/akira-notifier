import { config } from "../config";
import logger from "../utils/logger";
import { client } from "../bot/client";
import type { ParsedEpisode } from "../bot/parser";

const MAX_RETRIES = 3;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function notifyOwner(
  errorMessage: string,
  episodeId: string,
): Promise<void> {
  try {
    const owner = await client.users.fetch(config.ownerId);
    await owner.send(
      `Failed to deliver episode notification after 3 attempts.\n` +
        `Episode: ${episodeId}\n` +
        `Error: ${errorMessage}`,
    );
  } catch (err) {
    logger.error(`Failed to DM owner: ${err}`);
  }
}

export async function send(episode: ParsedEpisode): Promise<void> {
  const url = `${config.backendUrl}/api/internal/notifier`;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": config.backendApiKey,
        },
        body: JSON.stringify(episode),
      });

      if (response.ok) {
        logger.info(
          `POST to backend succeeded (attempt ${attempt}/${MAX_RETRIES}): ${response.status}`,
        );
        return;
      }

      logger.warn(
        `POST to backend failed (attempt ${attempt}/${MAX_RETRIES}): status ${response.status}`,
      );
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      logger.error(
        `POST to backend failed (attempt ${attempt}/${MAX_RETRIES}): ${errorMsg}`,
      );
    }

    if (attempt < MAX_RETRIES) {
      await sleep(2000 * attempt); // exponential backoff: 2s, 4s
    }
  }

  // All attempts exhausted
  logger.error(
    `All ${MAX_RETRIES} attempts failed for episode: ${episode.episode_id}`,
  );
  await notifyOwner(`All ${MAX_RETRIES} attempts failed.`, episode.episode_id);
}
