import { expect, test } from "@playwright/test";

test("首页显示云眸数据大屏标题", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "云眸数据大屏" })).toBeVisible();
  await expect(page.getByText("近七日告警趋势")).toBeVisible();
});
