<template>
  <section class="panel-section">
    <header class="panel-section__header">
      <h2>{{ title }}</h2>
      <slot name="extra" />
    </header>
    <div class="panel-section__body">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
interface Props {
  title: string;
}

defineProps<Props>();
</script>
