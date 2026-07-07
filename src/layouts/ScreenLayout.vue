<template>
  <div class="screen-shell" :data-mode="screenMode">
    <div class="screen-shell__viewport">
      <div class="screen-layout" :style="layoutStyle">
        <div class="screen-layout__backdrop screen-layout__backdrop--left"></div>
        <div class="screen-layout__backdrop screen-layout__backdrop--right"></div>

        <header class="screen-layout__header">
          <div class="screen-layout__headline">
            <p class="screen-layout__eyebrow">YunmouScreen</p>
            <h1>{{ title }}</h1>
            <p class="screen-layout__description">云眸城市视频物联感知中心</p>
          </div>

          <div class="screen-layout__meta">
            <div class="screen-layout__meta-card">
              <span class="screen-layout__meta-label">运行模式</span>
              <strong>{{ apiModeText }}</strong>
            </div>

            <div class="screen-layout__meta-card">
              <span class="screen-layout__meta-label">当前时间</span>
              <strong>{{ currentTime }}</strong>
            </div>

            <div class="screen-layout__meta-card screen-layout__meta-card--mode">
              <span class="screen-layout__meta-label">显示模式</span>
              <strong>{{ screenModeLabel }}</strong>
              <div class="screen-layout__mode-switch">
                <button
                  v-for="mode in modes"
                  :key="mode.value"
                  type="button"
                  class="screen-layout__mode-button"
                  :class="{ 'screen-layout__mode-button--active': screenMode === mode.value }"
                  @click="changeMode(mode.value)"
                >
                  {{ mode.label }}
                </button>
              </div>
            </div>
          </div>
        </header>

        <nav class="screen-layout__nav">
          <button
            v-for="item in menu"
            :key="item.key"
            type="button"
            class="screen-layout__nav-item"
          >
            {{ item.label }}
          </button>
        </nav>

        <main class="screen-layout__content">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { appConfig } from "@/config/app";
import { dashboardMenu } from "@/config/menu";
import { formatDateTime } from "@/utils/format";
import {
  getScreenModeLabel,
  resolveScreenScale,
  SCREEN_MODE_STORAGE_KEY,
  type ScreenMode
} from "@/utils/screen";

interface Props {
  title: string;
}

defineProps<Props>();

const DESIGN_WIDTH = 1920;
const DESIGN_HEIGHT = 1080;

const menu = dashboardMenu;
const currentTime = ref(formatDateTime(new Date()));
const scale = ref(1);
const screenMode = ref<ScreenMode>("fit");

const modes: Array<{ value: ScreenMode; label: string }> = [
  { value: "fit", label: "智能适配" },
  { value: "laptop", label: "笔记本适配" },
  { value: "presentation", label: "演示模式" }
];

const apiModeText = computed(() =>
  appConfig.apiMode === "mock" ? "模拟数据" : "真实接口"
);

const screenModeLabel = computed(() => getScreenModeLabel(screenMode.value));

const layoutStyle = computed(() => ({
  width: `${DESIGN_WIDTH}px`,
  height: `${DESIGN_HEIGHT}px`,
  transform: `scale(${scale.value})`
}));

let timer: number | undefined;

function updateScale() {
  scale.value = resolveScreenScale(
    screenMode.value,
    window.innerWidth,
    window.innerHeight,
    DESIGN_WIDTH,
    DESIGN_HEIGHT
  );
}

function changeMode(mode: ScreenMode) {
  screenMode.value = mode;
  window.localStorage.setItem(SCREEN_MODE_STORAGE_KEY, mode);
  updateScale();
}

onMounted(() => {
  const storedMode = window.localStorage.getItem(SCREEN_MODE_STORAGE_KEY) as ScreenMode | null;

  if (storedMode === "fit" || storedMode === "laptop" || storedMode === "presentation") {
    screenMode.value = storedMode;
  }

  updateScale();
  window.addEventListener("resize", updateScale);

  timer = window.setInterval(() => {
    currentTime.value = formatDateTime(new Date());
  }, 1000);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", updateScale);

  if (timer) {
    window.clearInterval(timer);
  }
});
</script>
