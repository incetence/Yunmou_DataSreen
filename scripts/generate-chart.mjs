import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const chartName = process.argv[2];

if (!chartName) {
  console.error("请提供图表名，例如：pnpm gen:chart DeviceTrend");
  process.exit(1);
}

const componentsDir = resolve(process.cwd(), "src/components/charts");
mkdirSync(componentsDir, { recursive: true });

writeFileSync(
  resolve(componentsDir, `${chartName}.vue`),
  `<template>\n  <VChart class="chart-box" :option="option" autoresize />\n</template>\n\n<script setup lang="ts">\nconst option = {};\n</script>\n`
);

console.info(`图表组件 ${chartName} 已生成`);
