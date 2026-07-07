import { fetchDashboardOverview } from "@/services/api/dashboard";
import type {
  DashboardMetric,
  DashboardOverview
} from "@/modules/dashboard/types/dashboard";
import { formatNumber } from "@/utils/format";

export interface DashboardMetricViewModel extends Omit<DashboardMetric, "value"> {
  valueText: string;
}

export interface DashboardOverviewViewModel extends Omit<DashboardOverview, "metrics"> {
  metrics: DashboardMetricViewModel[];
}

export async function getDashboardOverview(): Promise<DashboardOverviewViewModel> {
  const overview = await fetchDashboardOverview();

  return {
    ...overview,
    metrics: overview.metrics.map((metric) => ({
      ...metric,
      valueText: formatNumber(metric.value)
    }))
  };
}
