<script setup>
const props = defineProps({
  items: { type: Array, default: () => [] },
})
</script>

<template>
  <div class="stat-row">
    <div v-for="it in props.items" :key="it.label" class="stat-card">
      <div class="stat-value">
        <span class="stat-num">{{ it.value }}</span>
        <span v-if="it.unit" class="stat-unit">{{ it.unit }}</span>
      </div>
      <div class="stat-label">{{ it.label }}</div>
      <div v-if="it.desc" class="stat-desc">{{ it.desc }}</div>
    </div>
  </div>
</template>

<style scoped>
.stat-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
  margin: 20px 0;
}
.stat-card {
  padding: 14px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
  text-align: center;
}
.stat-value {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 3px;
}
.stat-num {
  color: var(--vp-c-brand-1);
  font-size: 26px;
  font-weight: 700;
  line-height: 1.1;
}
.stat-unit {
  color: var(--vp-c-text-3);
  font-size: 13px;
}
.stat-label {
  margin-top: 4px;
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 600;
}
.stat-desc {
  margin-top: 2px;
  color: var(--vp-c-text-3);
  font-size: 12px;
}
</style>
