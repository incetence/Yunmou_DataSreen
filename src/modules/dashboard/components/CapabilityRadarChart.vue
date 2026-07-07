<template>
  <VChart class="chart-box chart-box--compact" :option="chartOption" autoresize />
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { DashboardRadarItem } from "@/modules/dashboard/types/dashboard";

interface Props {
  data: DashboardRadarItem[];
}

const props = defineProps<Props>();

const chartOption = computed(() => ({
  tooltip: {
    backgroundColor: "rgba(7, 20, 38, 0.94)",
    borderColor: "rgba(77, 209, 255, 0.3)",
    textStyle: {
      color: "#e8f7ff"
    }
  },
  radar: {
    radius: "62%",
    splitNumber: 4,
    axisName: {
      color: "#cce9ff"
    },
    splitLine: {
      lineStyle: {
        color: "rgba(118, 175, 220, 0.18)"
      }
    },
    splitArea: {
      areaStyle: {
        color: ["rgba(7, 24, 43, 0.4)", "rgba(7, 24, 43, 0.15)"]
      }
    },
    axisLine: {
      lineStyle: {
        color: "rgba(118, 175, 220, 0.18)"
      }
    },
    indicator: props.data.map((item) => ({
      name: item.name,
      max: item.max
    }))
  },
  series: [
    {
      type: "radar",
      data: [
        {
          value: props.data.map((item) => item.value),
          areaStyle: {
            color: "rgba(48, 221, 255, 0.22)"
          },
          lineStyle: {
            color: "#35e0ff",
            width: 2
          },
          itemStyle: {
            color: "#9cf7ff"
          }
        }
      ]
    }
  ]
}));
</script>
