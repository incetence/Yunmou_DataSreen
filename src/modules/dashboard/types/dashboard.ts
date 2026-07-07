export interface DashboardMetric {
  key: string;
  title: string;
  value: number;
  unit: string;
  trend: number;
}

export interface DashboardTrendPoint {
  label: string;
  value: number;
}

export interface DashboardCityItem {
  city: string;
  devices: number;
  alerts: number;
}

export interface DashboardEventItem {
  id: string;
  title: string;
  location: string;
  level: "高" | "中" | "低";
  time: string;
  status: string;
}

export interface DashboardNetworkItem {
  label: string;
  value: string;
  hint: string;
}

export interface DashboardCategoryItem {
  name: string;
  value: number;
}

export interface DashboardRadarItem {
  name: string;
  value: number;
  max: number;
}

export interface DashboardDeviceTypeItem {
  name: string;
  value: number;
}

export interface DashboardMapNode {
  city: string;
  x: number;
  y: number;
  value: string;
  trend: string;
}

export interface DashboardOverview {
  title: string;
  subtitle: string;
  metrics: DashboardMetric[];
  trend: DashboardTrendPoint[];
  cities: DashboardCityItem[];
  events: DashboardEventItem[];
  network: DashboardNetworkItem[];
  deviceTypes: DashboardDeviceTypeItem[];
  categoryStats: DashboardCategoryItem[];
  capabilityRadar: DashboardRadarItem[];
  mapNodes: DashboardMapNode[];
}
