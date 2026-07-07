<template>
  <div class="city-table">
    <div class="city-table__head">
      <span>城市</span>
      <span>设备数</span>
      <span>预警数</span>
    </div>

    <div v-for="item in data" :key="item.city" class="city-table__row">
      <span>{{ item.city }}</span>
      <span>{{ item.devices }}</span>
      <span>{{ item.alerts }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { DashboardCityItem } from "@/modules/dashboard/types/dashboard";

interface Props {
  data: DashboardCityItem[];
}

defineProps<Props>();
</script>
