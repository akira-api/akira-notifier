import { Client, GatewayIntentBits } from "discord.js";
import { config } from "../config";
import logger from "../utils/logger";

export const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

export async function loginBot(): Promise<void> {
  await client.login(config.discordToken);
  logger.info(`Bot logged in as ${client.user?.tag ?? "unknown"}`);
}
