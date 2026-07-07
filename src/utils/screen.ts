export type ScreenMode = "fit" | "laptop" | "presentation";

export const SCREEN_MODE_STORAGE_KEY = "yunmou-screen-mode";

export function resolveScreenScale(
  mode: ScreenMode,
  viewportWidth: number,
  viewportHeight: number,
  designWidth: number,
  designHeight: number
) {
  const baseScale = Math.min(viewportWidth / designWidth, viewportHeight / designHeight);

  if (mode === "laptop") {
    return Math.min(baseScale * 0.92, 0.96);
  }

  if (mode === "presentation") {
    return baseScale;
  }

  return Math.min(baseScale, 1);
}

export function getScreenModeLabel(mode: ScreenMode) {
  if (mode === "laptop") {
    return "笔记本适配";
  }

  if (mode === "presentation") {
    return "演示模式";
  }

  return "智能适配";
}
