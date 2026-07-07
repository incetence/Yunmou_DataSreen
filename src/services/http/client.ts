import { appConfig } from "@/config/app";
import { logger } from "@/utils/logger";

export interface RequestOptions extends RequestInit {
  query?: Record<string, string | number | boolean | undefined>;
}

function buildUrl(path: string, query?: RequestOptions["query"]) {
  const url = new URL(path, window.location.origin);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return `${appConfig.apiBaseUrl}${url.pathname}${url.search}`;
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const url = buildUrl(path, options.query);

  logger.info("发起请求", { url, method: options.method || "GET" });

  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    }
  });

  if (!response.ok) {
    logger.error("请求失败", { url, status: response.status });
    throw new Error(`请求失败：${response.status}`);
  }

  const data = (await response.json()) as T;

  logger.info("请求成功", { url });
  return data;
}
