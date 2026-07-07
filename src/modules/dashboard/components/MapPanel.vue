<template>
  <div class="map-panel">
    <div class="map-panel__hud">
      <div class="map-panel__badge">浙江区域态势</div>
      <div class="map-panel__summary">重点城市 {{ nodes.length }} 个</div>
    </div>

    <svg class="map-panel__svg" viewBox="0 0 760 520" aria-label="浙江态势地图">
      <defs>
        <linearGradient id="zhejiang-fill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="rgba(60, 181, 255, 0.72)" />
          <stop offset="100%" stop-color="rgba(22, 74, 138, 0.42)" />
        </linearGradient>
        <linearGradient id="zhejiang-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#7eeaff" />
          <stop offset="100%" stop-color="#5b8dff" />
        </linearGradient>
        <filter id="map-glow">
          <feGaussianBlur stdDeviation="8" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g class="map-panel__base">
        <path
          class="map-panel__coast"
          d="M448 51 L514 74 L559 122 L608 157 L645 220 L654 266 L636 321 L656 370 L637 429 L572 469 L514 461 L474 487 L423 478 L378 451 L334 454 L291 430 L277 383 L236 346 L218 300 L227 245 L205 205 L231 158 L282 131 L316 86 L372 71 Z"
        />
        <path
          class="map-panel__border"
          d="M448 51 L514 74 L559 122 L608 157 L645 220 L654 266 L636 321 L656 370 L637 429 L572 469 L514 461 L474 487 L423 478 L378 451 L334 454 L291 430 L277 383 L236 346 L218 300 L227 245 L205 205 L231 158 L282 131 L316 86 L372 71 Z"
        />
        <path class="map-panel__split" d="M331 108 L358 173 L333 255 L375 337 L360 421" />
        <path class="map-panel__split" d="M431 67 L454 124 L448 207 L502 276 L486 372 L504 456" />
        <path class="map-panel__split" d="M553 124 L528 198 L561 262 L548 346 L581 433" />
        <path class="map-panel__split" d="M250 220 L339 223 L421 195 L522 204 L619 223" />
        <path class="map-panel__split" d="M244 317 L318 302 L420 303 L547 314 L634 342" />
        <path class="map-panel__split" d="M315 400 L403 378 L492 392 L590 416" />

        <path class="map-panel__link" d="M258 121 C324 160, 355 171, 404 171" />
        <path class="map-panel__link" d="M404 171 C469 183, 547 206, 586 245" />
        <path class="map-panel__link" d="M404 171 C416 253, 421 306, 425 394" />
        <path class="map-panel__link" d="M425 394 C490 397, 530 330, 566 285" />
      </g>
    </svg>

    <div class="map-panel__nodes">
      <div
        v-for="node in nodes"
        :key="node.city"
        class="map-panel__node"
        :style="{ left: `${node.x}%`, top: `${node.y}%` }"
      >
        <span class="map-panel__pulse"></span>
        <div class="map-panel__tooltip">
          <strong>{{ node.city }}</strong>
          <small>设备 {{ node.value }}</small>
          <small>趋势 {{ node.trend }}</small>
        </div>
      </div>
    </div>

    <div class="map-panel__legend">
      <div class="map-panel__legend-item">
        <span class="map-panel__legend-dot"></span>
        <small>核心节点</small>
      </div>
      <div class="map-panel__legend-item">
        <span class="map-panel__legend-line"></span>
        <small>联动链路</small>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { DashboardMapNode } from "@/modules/dashboard/types/dashboard";

interface Props {
  nodes: DashboardMapNode[];
}

defineProps<Props>();
</script>
