import { createRouter, createWebHistory } from "vue-router";
import { dashboardRoutes } from "@/modules/dashboard/routes";

const router = createRouter({
  history: createWebHistory(),
  routes: [...dashboardRoutes]
});

export default router;
