import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const moduleName = process.argv[2];

if (!moduleName) {
  console.error("请提供模块名，例如：pnpm gen:module device");
  process.exit(1);
}

const moduleRoot = resolve(process.cwd(), "src/modules", moduleName);

if (existsSync(moduleRoot)) {
  console.error(`模块 ${moduleName} 已存在`);
  process.exit(1);
}

["components", "services", "stores", "types", "tests"].forEach((dir) => {
  mkdirSync(resolve(moduleRoot, dir), { recursive: true });
});

writeFileSync(
  resolve(moduleRoot, `${capitalize(moduleName)}Page.vue`),
  `<template>\n  <div>${moduleName} 模块页面</div>\n</template>\n\n<script setup lang="ts">\n</script>\n`
);

console.info(`模块 ${moduleName} 已生成`);

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
