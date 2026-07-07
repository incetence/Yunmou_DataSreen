import type { RouteRecordRaw } from "vue-router";
import DashboardPage from "@/modules/dashboard/DashboardPage.vue";

export const dashboardRoutes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "dashboard",
    component: DashboardPage
  }
];
