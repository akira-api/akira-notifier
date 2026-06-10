import { Message } from "discord.js";
import { config } from "../config";
import logger from "../utils/logger";
import { parseMessage } from "./parser";
import { send } from "../services/notifier";

export async function handleMessage(message: Message): Promise<void> {
  // Only care about messages from the configured guild and channel
  if (message.guildId !== config.discordServerId) return;
  if (message.channelId !== config.discordChannelId) return;

  // Allow all messages (manual or cross-posted webhooks)

  const parsed = parseMessage(message.content, message.createdAt);
  if (!parsed) {
    logger.warn(`Failed to parse message: ${message.content.slice(0, 100)}`);
    return;
  }

  logger.info(`New episode received: ${parsed.episode_id}`);
  await send(parsed);
}
