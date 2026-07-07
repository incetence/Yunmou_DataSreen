import { appConfig } from "@/config/app";

type LogLevel = "info" | "warn" | "error";

function log(level: LogLevel, message: string, context?: Record<string, unknown>) {
  if (!appConfig.enableLogger) {
    return;
  }

  const payload = context ? [message, context] : [message];

  if (level === "error") {
    console.error("[云眸日志]", ...payload);
    return;
  }

  if (level === "warn") {
    console.warn("[云眸日志]", ...payload);
    return;
  }

  console.info("[云眸日志]", ...payload);
}

export const logger = {
  info(message: string, context?: Record<string, unknown>) {
    log("info", message, context);
  },
  warn(message: string, context?: Record<string, unknown>) {
    log("warn", message, context);
  },
  error(message: string, context?: Record<string, unknown>) {
    log("error", message, context);
  }
};
