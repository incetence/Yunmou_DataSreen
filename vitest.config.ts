import { defineConfig, mergeConfig } from "vite";
import baseConfig from "./vite.config";

export default mergeConfig(
  baseConfig({ mode: "test", command: "serve" }),
  defineConfig({
    test: {
      include: [
        "src/**/*.test.ts",
        "src/**/*.spec.ts"
      ],
      coverage: {
        reporter: ["text", "html"],
        include: ["src/**/*.{ts,vue}"]
      }
    }
  })
);
