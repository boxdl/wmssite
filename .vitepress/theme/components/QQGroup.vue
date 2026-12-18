<script setup>
const props = defineProps({
  qq: { type: String, default: '681752696' },
})
</script>

<template>
  <div class="qq-group-banner">
    <div class="qq-icon">💬</div>
    <div class="qq-text">
      <span class="qq-label">QQ 群（白名单申请、组队、答疑）：</span>
      <button class="qq-number" type="button" @click="copyQQ">
        <span>{{ props.qq }}</span>
        <span class="qq-copy">{{ copied ? '已复制 ✓' : '点击复制' }}</span>
      </button>
      <span class="qq-desc">进群看公告申请白名单，未加群无法进服</span>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return { copied: false }
  },
  methods: {
    async copyQQ() {
      try {
        await navigator.clipboard.writeText(this.qq)
      } catch (e) {
        const ta = document.createElement('textarea')
        ta.value = this.qq
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        try { document.execCommand('copy') } catch (e2) {}
        document.body.removeChild(ta)
      }
      this.copied = true
      setTimeout(() => { this.copied = false }, 1600)
    }
  }
}
</script>

<style scoped>
.qq-group-banner {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 20px auto;
  padding: 16px 20px;
  max-width: 800px;
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(0, 147, 253, 0.12), rgba(0, 147, 253, 0.04));
  box-shadow: 0 4px 20px rgba(0, 147, 253, 0.15);
}
.qq-icon {
  font-size: 28px;
  flex-shrink: 0;
}
.qq-text {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  min-width: 0;
}
.qq-label {
  color: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .5px;
}
.qq-number {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 8px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono);
  font-size: 20px;
  font-weight: 800;
  cursor: pointer;
  width: fit-content;
  transition: background 0.2s, transform 0.2s;
}
.qq-number:hover {
  background: var(--vp-c-brand-1);
  color: white;
  transform: scale(1.02);
}
.qq-copy {
  font-size: 11px;
  font-weight: 700;
  opacity: 0.8;
}
.qq-desc {
  color: var(--vp-c-text-2);
  font-size: 12px;
}
@media (max-width: 640px) {
  .qq-group-banner { flex-direction: column; text-align: center; }
  .qq-number { font-size: 18px; }
}
</style>