import dotenv from "dotenv";

dotenv.config();

interface Config {
  nodeEnv: string;
  discordToken: string;
  discordServerId: string;
  discordChannelId: string;
  ownerId: string;
  backendUrl: string;
  backendApiKey: string;
  port: number;
}

function getEnvVar(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function loadConfig(): Config {
  const nodeEnv = process.env.NODE_ENV || "development";

  const discordToken = getEnvVar("DISCORD_TOKEN");
  const discordServerId = getEnvVar("DISCORD_SERVER_ID");
  const discordChannelId = getEnvVar("DISCORD_CHANNEL_ID");
  const ownerId = getEnvVar("OWNER_ID");
  const backendApiKey = getEnvVar("BACKEND_API_KEY");

  const backendUrl =
    nodeEnv === "development"
      ? "http://localhost:3000"
      : getEnvVar("BACKEND_BASE_URL");

  const port = parseInt(process.env.PORT || "3001", 10);

  return {
    nodeEnv,
    discordToken,
    discordServerId,
    discordChannelId,
    ownerId,
    backendUrl,
    backendApiKey,
    port,
  };
}

export const config = loadConfig();
