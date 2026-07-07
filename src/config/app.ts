export type ApiMode = "mock" | "real";

function resolveApiMode(): ApiMode {
  if (import.meta.env.VITE_API_MODE === "real") {
    return "real";
  }

  return "mock";
}

export const appConfig = {
  title: import.meta.env.VITE_APP_TITLE || "云眸数据大屏",
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "/api",
  apiMode: resolveApiMode(),
  enableLogger: import.meta.env.VITE_ENABLE_LOGGER !== "false"
} as const;
