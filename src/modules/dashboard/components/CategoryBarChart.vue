<template>
  <VChart class="chart-box chart-box--compact" :option="chartOption" autoresize />
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { DashboardCategoryItem } from "@/modules/dashboard/types/dashboard";

interface Props {
  data: DashboardCategoryItem[];
}

const props = defineProps<Props>();

const chartOption = computed(() => ({
  tooltip: {
    trigger: "axis",
    axisPointer: {
      type: "shadow"
    },
    backgroundColor: "rgba(7, 20, 38, 0.94)",
    borderColor: "rgba(77, 209, 255, 0.3)",
    textStyle: {
      color: "#e8f7ff"
    }
  },
  grid: {
    top: 12,
    left: 10,
    right: 6,
    bottom: 4,
    containLabel: true
  },
  xAxis: {
    type: "value",
    axisLabel: {
      color: "#8db1ce"
    },
    splitLine: {
      lineStyle: {
        color: "rgba(125, 170, 255, 0.1)"
      }
    }
  },
  yAxis: {
    type: "category",
    data: props.data.map((item) => item.name),
    axisLabel: {
      color: "#d8ecfb"
    },
    axisLine: {
      show: false
    }
  },
  series: [
    {
      type: "bar",
      data: props.data.map((item) => item.value),
      barWidth: 12,
      itemStyle: {
        borderRadius: [0, 8, 8, 0],
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 1,
          y2: 0,
          colorStops: [
            { offset: 0, color: "#188fff" },
            { offset: 1, color: "#34f0ff" }
          ]
        }
      }
    }
  ]
}));
</script>
