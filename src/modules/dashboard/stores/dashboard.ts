import { defineStore } from "pinia";
import { ref } from "vue";
import { getDashboardOverview } from "@/modules/dashboard/services/dashboard-service";
import type { DashboardOverviewViewModel } from "@/modules/dashboard/services/dashboard-service";
import { logger } from "@/utils/logger";

export const useDashboardStore = defineStore("dashboard", () => {
  const overview = ref<DashboardOverviewViewModel | null>(null);
  const loading = ref(false);
  const errorMessage = ref("");

  async function loadOverview() {
    loading.value = true;
    errorMessage.value = "";

    try {
      overview.value = await getDashboardOverview();
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : "加载数据失败";
      logger.error("加载总览数据失败", { error: errorMessage.value });
    } finally {
      loading.value = false;
    }
  }

  return {
    overview,
    loading,
    errorMessage,
    loadOverview
  };
});
