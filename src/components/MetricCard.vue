<template>
  <article class="metric-card">
    <header class="metric-card__header">
      <span class="metric-card__title">{{ title }}</span>
      <small class="metric-card__unit">{{ unit }}</small>
    </header>

    <div class="metric-card__value-row">
      <strong class="metric-card__value">{{ value }}</strong>
      <span class="metric-card__signal"></span>
    </div>

    <p class="metric-card__trend" :class="trendClass">
      {{ trendLabel }}
    </p>
  </article>
</template>

<script setup lang="ts">
import { computed } from "vue";

interface Props {
  title: string;
  value: string;
  unit: string;
  trend: number;
}

const props = defineProps<Props>();

const trendLabel = computed(() =>
  props.trend >= 0 ? `较昨日上升 ${props.trend}%` : `较昨日下降 ${Math.abs(props.trend)}%`
);

const trendClass = computed(() =>
  props.trend >= 0 ? "metric-card__trend--up" : "metric-card__trend--down"
);
</script>
