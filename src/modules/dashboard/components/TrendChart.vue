<template>
  <VChart class="chart-box chart-box--trend" :option="chartOption" autoresize />
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { DashboardTrendPoint } from "@/modules/dashboard/types/dashboard";

interface Props {
  data: DashboardTrendPoint[];
}

const props = defineProps<Props>();

const chartOption = computed(() => ({
  tooltip: {
    trigger: "axis",
    backgroundColor: "rgba(7, 20, 38, 0.94)",
    borderColor: "rgba(77, 209, 255, 0.3)",
    textStyle: {
      color: "#e8f7ff"
    }
  },
  grid: {
    top: 26,
    left: 10,
    right: 10,
    bottom: 6,
    containLabel: true
  },
  xAxis: {
    type: "category",
    data: props.data.map((item) => item.label),
    axisLine: {
      lineStyle: {
        color: "rgba(104, 154, 201, 0.45)"
      }
    },
    axisLabel: {
      color: "#91b8d8"
    }
  },
  yAxis: {
    type: "value",
    axisLabel: {
      color: "#91b8d8"
    },
    splitLine: {
      lineStyle: {
        color: "rgba(125, 170, 255, 0.12)"
      }
    }
  },
  series: [
    {
      data: props.data.map((item) => item.value),
      type: "line",
      smooth: true,
      symbol: "circle",
      symbolSize: 8,
      areaStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: "rgba(35, 218, 255, 0.35)" },
            { offset: 1, color: "rgba(35, 218, 255, 0.02)" }
          ]
        }
      },
      lineStyle: {
        width: 3,
        color: "#2ee2ff"
      },
      itemStyle: {
        color: "#86f5ff",
        borderColor: "#0a1626",
        borderWidth: 2
      }
    }
  ]
}));
</script>
