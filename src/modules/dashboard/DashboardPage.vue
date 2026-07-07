<template>
  <ScreenLayout :title="pageTitle">
    <div class="dashboard-page">
      <div v-if="store.loading" class="dashboard-page__state">正在加载云眸大屏数据...</div>

      <div v-else-if="store.errorMessage" class="dashboard-page__state dashboard-page__state--error">
        {{ store.errorMessage }}
      </div>

      <template v-else-if="store.overview">
        <section class="dashboard-stage">
          <div class="dashboard-stage__topbar">
            <div class="dashboard-stage__title">
              <p>实时总览</p>
              <h2>{{ store.overview.title }}</h2>
              <span>{{ store.overview.subtitle }}</span>
            </div>

            <div class="dashboard-stage__chips">
              <span>全域设备接入</span>
              <span>实时事件联动</span>
              <span>智能研判辅助</span>
            </div>
          </div>

          <div class="dashboard-page__metrics">
            <MetricCard
              v-for="metric in store.overview.metrics"
              :key="metric.key"
              :title="metric.title"
              :value="metric.valueText"
              :unit="metric.unit"
              :trend="metric.trend"
            />
          </div>

          <div class="dashboard-stage__main">
            <section class="dashboard-column dashboard-column--left">
              <PanelSection title="告警走势">
                <TrendChart :data="store.overview.trend" />
              </PanelSection>

              <PanelSection title="设备类型占比">
                <DeviceTypeChart :data="store.overview.deviceTypes" />
              </PanelSection>
            </section>

            <section class="dashboard-column dashboard-column--center">
              <PanelSection title="核心链路态势">
                <div class="situation-board">
                  <div
                    v-for="item in store.overview.network"
                    :key="item.label"
                    class="situation-board__card"
                  >
                    <span>{{ item.label }}</span>
                    <strong>{{ item.value }}</strong>
                    <small>{{ item.hint }}</small>
                  </div>
                </div>
              </PanelSection>

              <PanelSection title="浙江区域态势地图">
                <MapPanel :nodes="store.overview.mapNodes" />
              </PanelSection>
            </section>

            <section class="dashboard-column dashboard-column--right">
              <PanelSection title="场景覆盖强度">
                <CategoryBarChart :data="store.overview.categoryStats" />
              </PanelSection>

              <PanelSection title="平台能力雷达">
                <CapabilityRadarChart :data="store.overview.capabilityRadar" />
              </PanelSection>

              <PanelSection title="实时联动事件">
                <div class="event-feed">
                  <article
                    v-for="event in store.overview.events"
                    :key="event.id"
                    class="event-feed__item"
                  >
                    <div class="event-feed__level" :data-level="event.level">{{ event.level }}</div>
                    <div class="event-feed__content">
                      <h3>{{ event.title }}</h3>
                      <p>{{ event.location }}</p>
                    </div>
                    <div class="event-feed__meta">
                      <strong>{{ event.time }}</strong>
                      <span>{{ event.status }}</span>
                    </div>
                  </article>
                </div>
              </PanelSection>
            </section>
          </div>
        </section>
      </template>
    </div>
  </ScreenLayout>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import ScreenLayout from "@/layouts/ScreenLayout.vue";
import MetricCard from "@/components/MetricCard.vue";
import PanelSection from "@/components/PanelSection.vue";
import TrendChart from "@/modules/dashboard/components/TrendChart.vue";
import DeviceTypeChart from "@/modules/dashboard/components/DeviceTypeChart.vue";
import CategoryBarChart from "@/modules/dashboard/components/CategoryBarChart.vue";
import CapabilityRadarChart from "@/modules/dashboard/components/CapabilityRadarChart.vue";
import MapPanel from "@/modules/dashboard/components/MapPanel.vue";
import { useDashboardStore } from "@/modules/dashboard/stores/dashboard";

const store = useDashboardStore();
const pageTitle = computed(() => store.overview?.title || "云眸数据大屏");

onMounted(() => {
  store.loadOverview();
});
</script>
