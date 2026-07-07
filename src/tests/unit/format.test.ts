import { describe, expect, it } from "vitest";
import { formatDateTime, formatNumber, formatPercent } from "@/utils/format";

describe("format", () => {
  it("使用中文格式化数字", () => {
    expect(formatNumber(12840)).toBe("12,840");
  });

  it("格式化百分比文本", () => {
    expect(formatPercent(12.5)).toBe("12.5%");
  });

  it("格式化中文日期时间", () => {
    const text = formatDateTime(new Date("2026-07-07T10:20:30"));
    expect(text).toContain("2026");
  });
});
