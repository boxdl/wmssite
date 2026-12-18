<script setup>
import { ref } from 'vue'

const props = defineProps({
  domain: { type: String, default: 'mc.wanys.xyz' },
  ip: { type: String, default: '222.242.112.73' },
  port: { type: String, default: '25565' },
})

const copied = ref('')

async function copy(text, tag) {
  try {
    await navigator.clipboard.writeText(text)
  } catch (e) {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    try { document.execCommand('copy') } catch (e2) {}
    document.body.removeChild(ta)
  }
  copied.value = tag
  setTimeout(() => { copied.value = '' }, 1600)
}
</script>

<template>
  <div class="server-ip">
    <div class="server-ip-row">
      <span class="server-ip-label">服务器地址</span>
      <button class="server-ip-value" type="button" @click="copy(props.domain, 'domain')">
        <span class="server-ip-text">{{ props.domain }}</span>
        <span class="server-ip-copy">{{ copied === 'domain' ? '已复制 ✓' : '复制' }}</span>
      </button>
    </div>
    <div class="server-ip-row">
      <span class="server-ip-label">备用 IP</span>
      <button class="server-ip-value" type="button" @click="copy(props.ip, 'ip')">
        <span class="server-ip-text">{{ props.ip }}</span>
        <span class="server-ip-copy">{{ copied === 'ip' ? '已复制 ✓' : '复制' }}</span>
      </button>
    </div>
    <div class="server-ip-row">
      <span class="server-ip-label">端口</span>
      <button class="server-ip-value" type="button" @click="copy(props.port, 'port')">
        <span class="server-ip-text">{{ props.port }}</span>
        <span class="server-ip-copy">{{ copied === 'port' ? '已复制 ✓' : '复制' }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.server-ip {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin: 18px 0 6px;
}
.server-ip-row {
  display: flex;
  align-items: stretch;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}
.server-ip-label {
  display: flex;
  align-items: center;
  padding: 0 10px;
  border-right: 1px solid var(--vp-c-divider);
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-3);
  font-size: 12px;
  white-space: nowrap;
}
.server-ip-value {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 12px;
  border: 0;
  background: transparent;
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}
.server-ip-value:hover .server-ip-text { color: var(--vp-c-brand-1); }
.server-ip-copy {
  padding: 1px 7px;
  border-radius: 4px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-base);
  font-size: 11px;
  font-weight: 600;
}
</style>
