import { request } from "@/services/http/client";
import type { DashboardOverview } from "@/modules/dashboard/types/dashboard";
import { appConfig } from "@/config/app";
import { getDashboardOverviewMockData } from "@/mocks/data/dashboard";

export function fetchDashboardOverview() {
  if (appConfig.apiMode === "mock") {
    return Promise.resolve(getDashboardOverviewMockData());
  }

  return request<DashboardOverview>("/dashboard/overview");
}
