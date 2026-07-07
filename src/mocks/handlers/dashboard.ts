import { http, HttpResponse } from "msw";
import { getDashboardOverviewMockData } from "@/mocks/data/dashboard";

export const dashboardHandlers = [
  http.get("/api/dashboard/overview", () =>
    HttpResponse.json(getDashboardOverviewMockData())
  )
];
