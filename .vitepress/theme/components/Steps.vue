<script setup>
const props = defineProps({
  steps: { type: Array, default: () => [] },
})
</script>

<template>
  <div class="step-row">
    <div v-for="(s, i) in props.steps" :key="i" class="step-card">
      <div class="step-no">{{ String(i + 1).padStart(2, '0') }}</div>
      <div class="step-title">{{ s.title }}</div>
      <div class="step-desc">{{ s.desc }}</div>
      <code v-if="s.code" class="step-code">{{ s.code }}</code>
    </div>
  </div>
</template>

<style scoped>
.step-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
  margin: 18px 0 10px;
}
.step-card {
  position: relative;
  padding: 18px 16px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}
.step-no {
  display: inline-block;
  margin-bottom: 8px;
  padding: 0 8px;
  border-radius: 5px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  font-weight: 700;
}
.step-title {
  color: var(--vp-c-text-1);
  font-size: 16px;
  font-weight: 600;
}
.step-desc {
  margin-top: 6px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.65;
}
.step-code {
  display: inline-block;
  margin-top: 10px;
  padding: 2px 8px;
  border-radius: 5px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-1);
  font-size: 13px;
}
</style>
