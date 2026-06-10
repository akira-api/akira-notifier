const colors = {
  reset: "\x1b[0m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
  gray: "\x1b[90m",
};

type LogLevel = "INFO" | "WARN" | "ERROR";

function formatTimestamp(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  return `${colors.gray}${year}-${month}-${day} ${hours}:${minutes}:${seconds}${colors.reset}`;
}

function log(level: LogLevel, message: string): void {
  const levelColor =
    level === "INFO"
      ? colors.green
      : level === "WARN"
        ? colors.yellow
        : colors.red;

  const formatted = `${formatTimestamp()} ${levelColor}[${level}]${colors.reset} ${message}`;
  if (level === "ERROR") {
    console.error(formatted);
  } else {
    console.log(formatted);
  }
}

const logger = {
  info: (message: string) => log("INFO", message),
  warn: (message: string) => log("WARN", message),
  error: (message: string) => log("ERROR", message),
};

export default logger;
