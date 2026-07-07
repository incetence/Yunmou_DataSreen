import { setupWorker } from "msw/browser";
import { handlers } from "@/mocks/handlers";

const worker = setupWorker(...handlers);

export async function startMockService() {
  try {
    await worker.start({
      onUnhandledRequest: "bypass"
    });
  } catch (error) {
    console.warn("[云眸日志] Mock Service Worker 启动失败，已回退到本地 Mock 数据模式", error);
  }
}
