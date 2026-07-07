<template>
  <VChart class="chart-box chart-box--compact" :option="chartOption" autoresize />
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { DashboardDeviceTypeItem } from "@/modules/dashboard/types/dashboard";

interface Props {
  data: DashboardDeviceTypeItem[];
}

const props = defineProps<Props>();

const chartOption = computed(() => ({
  tooltip: {
    trigger: "item",
    backgroundColor: "rgba(7, 20, 38, 0.94)",
    borderColor: "rgba(77, 209, 255, 0.3)",
    textStyle: {
      color: "#e8f7ff"
    }
  },
  legend: {
    bottom: 0,
    icon: "circle",
    textStyle: {
      color: "#98bedb"
    }
  },
  series: [
    {
      type: "pie",
      radius: ["48%", "72%"],
      center: ["50%", "44%"],
      avoidLabelOverlap: false,
      label: {
        show: false
      },
      labelLine: {
        show: false
      },
      itemStyle: {
        borderColor: "#05101d",
        borderWidth: 3
      },
      data: [
        { value: props.data[0]?.value, name: props.data[0]?.name, itemStyle: { color: "#2fe2ff" } },
        { value: props.data[1]?.value, name: props.data[1]?.name, itemStyle: { color: "#5d8bff" } },
        { value: props.data[2]?.value, name: props.data[2]?.name, itemStyle: { color: "#3fe0a7" } },
        { value: props.data[3]?.value, name: props.data[3]?.name, itemStyle: { color: "#ffb454" } }
      ]
    }
  ],
  graphic: [
    {
      type: "text",
      left: "center",
      top: "34%",
      style: {
        text: "设备类型",
        fill: "#8fb9d7",
        fontSize: 14
      }
    },
    {
      type: "text",
      left: "center",
      top: "44%",
      style: {
        text: "12,840",
        fill: "#f5fbff",
        fontSize: 24,
        fontWeight: 700
      }
    }
  ]
}));
</script>
