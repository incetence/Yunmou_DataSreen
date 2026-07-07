import type { App } from "vue";
import { createPinia } from "pinia";
import router from "@/router";
import { appConfig } from "@/config/app";
import { logger } from "@/utils/logger";
import { setupECharts } from "@/app/setup-echarts";
import { startMockService } from "@/mocks/browser";

export async function setupApp(app: App<Element>) {
  if (appConfig.apiMode === "mock") {
    await startMockService();
  }

  setupECharts(app);
  app.use(createPinia());
  app.use(router);

  logger.info("应用初始化完成", {
    模式: appConfig.apiMode,
    标题: appConfig.title
  });
}
