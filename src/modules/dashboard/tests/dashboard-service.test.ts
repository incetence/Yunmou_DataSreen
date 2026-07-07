import { describe, expect, it, vi } from "vitest";
import { getDashboardOverview } from "@/modules/dashboard/services/dashboard-service";
import * as dashboardApi from "@/services/api/dashboard";

describe("dashboard-service", () => {
  it("将原始指标转换为带格式的大屏视图模型", async () => {
    vi.spyOn(dashboardApi, "fetchDashboardOverview").mockResolvedValue({
      title: "云眸数据大屏",
      subtitle: "面向城市视频物联场景的实时感知与联动指挥中心",
      metrics: [
        { key: "devices", title: "在线设备", value: 12840, unit: "台", trend: 5.2 }
      ],
      trend: [],
      cities: [],
      events: [],
      network: [],
      deviceTypes: [],
      categoryStats: [],
      capabilityRadar: [],
      mapNodes: []
    });

    const result = await getDashboardOverview();

    expect(result.metrics[0]?.valueText).toBe("12,840");
  });
});
