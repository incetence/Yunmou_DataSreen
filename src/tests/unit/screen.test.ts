import { describe, expect, it } from "vitest";
import { getScreenModeLabel, resolveScreenScale } from "@/utils/screen";

describe("screen", () => {
  it("在智能适配模式下不超过设计稿原始比例", () => {
    expect(resolveScreenScale("fit", 2560, 1440, 1920, 1080)).toBe(1);
  });

  it("在笔记本适配模式下预留额外安全边距", () => {
    expect(resolveScreenScale("laptop", 1920, 1080, 1920, 1080)).toBe(0.92);
  });

  it("在演示模式下允许占满可视区", () => {
    expect(resolveScreenScale("presentation", 2560, 1440, 1920, 1080)).toBeCloseTo(1.333333, 3);
  });

  it("返回正确的模式中文文案", () => {
    expect(getScreenModeLabel("fit")).toBe("智能适配");
    expect(getScreenModeLabel("laptop")).toBe("笔记本适配");
    expect(getScreenModeLabel("presentation")).toBe("演示模式");
  });
});
