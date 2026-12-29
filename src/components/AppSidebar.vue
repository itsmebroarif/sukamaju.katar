<template>
  <teleport to="body">
    <transition name="scrim">
      <div v-if="open" class="sidebar-scrim" @click="$emit('close')"></div>
    </transition>
    <aside
      class="sidebar"
      :class="{ open }"
      role="dialog"
      aria-modal="true"
      aria-label="Menu navigasi"
      :aria-hidden="!open"
    >
      <div class="sidebar-head">
        <router-link to="/" class="sidebar-brand" @click="$emit('close')">
          <span class="sidebar-mark">SM</span>
          <span class="sidebar-brand-text">
            Sukamaju<em>.</em>
            <small>{{ t('nav.brandTag') }}</small>
          </span>
        </router-link>
        <button class="sidebar-close" type="button" aria-label="Tutup menu" @click="$emit('close')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <nav class="sidebar-nav" aria-label="Navigasi utama">
        <router-link
          v-for="(item, i) in items"
          :key="item.to"
          :to="item.to"
          class="sidebar-link"
          @click="$emit('close')"
        >
          <span class="sidebar-num">{{ String(i).padStart(2, '0') }}</span>
          <span class="sidebar-label">{{ item.label }}</span>
          <svg class="sidebar-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </router-link>
      </nav>

      <router-link to="/daftar" class="btn btn-primary sidebar-cta" @click="$emit('close')">
        {{ t('nav.join') }} Sekarang
        <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </router-link>

      <div class="sidebar-foot">
        <div class="sidebar-meta">
          <span class="sidebar-meta-label">EMAIL</span>
          <a href="mailto:info@sukamajuhub.id">info@sukamajuhub.id</a>
        </div>
        <div class="sidebar-meta">
          <span class="sidebar-meta-label">WHATSAPP</span>
          <a href="https://wa.me/6285817048266" target="_blank" rel="noopener">0858-1704-8266</a>
        </div>
        <div class="sidebar-tools">
          <button class="sidebar-tool" type="button" @click="$emit('toggle-theme')">
            {{ theme === 'dark' ? 'Mode Terang' : 'Mode Gelap' }}
          </button>
          <button class="sidebar-tool" type="button" @click="toggleLang">
            {{ currentLocale === 'id' ? 'English' : 'Indonesia' }}
          </button>
        </div>
      </div>
    </aside>
  </teleport>
</template>

<script setup>
import { computed, watch, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  open: { type: Boolean, default: false },
  theme: { type: String, default: 'dark' }
})
const emit = defineEmits(['close', 'toggle-theme'])

const route = useRoute()
const { t, locale } = useI18n()

const currentLocale = computed(() => locale.value)
function toggleLang() {
  locale.value = locale.value === 'id' ? 'en' : 'id'
  localStorage.setItem('locale', locale.value)
}

const items = computed(() => [
  { to: '/', label: t('nav.home') },
  { to: '/tentang', label: t('nav.about') },
  { to: '/kegiatan', label: t('nav.activities') },
  { to: '/galeri', label: t('nav.gallery') },
  { to: '/divisi', label: t('nav.divisions') },
  { to: '/kontak', label: t('nav.contact') }
])

function onKey(e) {
  if (e.key === 'Escape' && props.open) emit('close')
}

watch(
  () => props.open,
  (val) => {
    document.documentElement.classList.toggle('no-scroll', val)
    if (val) window.addEventListener('keydown', onKey)
    else window.removeEventListener('keydown', onKey)
  }
)

watch(
  () => route.fullPath,
  () => {
    if (props.open) emit('close')
  }
)

onUnmounted(() => {
  document.documentElement.classList.remove('no-scroll')
  window.removeEventListener('keydown', onKey)
})
</script>

<style scoped>
.sidebar-scrim {
  position: fixed;
  inset: 0;
  z-index: 1390;
  background: var(--overlay);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
}

.sidebar {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 1400;
  width: min(330px, 88vw);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem 1rem 1.25rem;
  background: var(--surface);
  color: var(--text);
  border-right: 1px solid var(--border);
  box-shadow: var(--shadow-3);
  transform: translateX(-104%);
  transition: transform 0.4s var(--ease);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-bottom: calc(1.25rem + env(safe-area-inset-bottom));
}

.sidebar.open {
  transform: translateX(0);
}

.sidebar-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid var(--border);
}

.sidebar-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-width: 0;
}

.sidebar-mark {
  display: inline-grid;
  place-items: center;
  padding: 0.3rem 0.5rem;
  background: var(--accent);
  color: var(--accent-fg);
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  line-height: 1;
  transform: rotate(-3deg);
  flex-shrink: 0;
}

.sidebar-brand-text {
  display: flex;
  flex-direction: column;
  font-family: var(--font-display);
  font-size: 1.15rem;
  line-height: 1.05;
  text-transform: uppercase;
  letter-spacing: 0.01em;
}

.sidebar-brand-text em {
  color: var(--accent);
  font-style: normal;
}

[data-theme='light'] .sidebar-brand-text em {
  color: var(--red);
}

.sidebar-brand-text small {
  font-family: var(--font-mono);
  font-size: 0.54rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  color: var(--text-3);
  text-transform: uppercase;
  margin-top: 0.2rem;
}

.sidebar-close {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-btn);
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--text-2);
  flex-shrink: 0;
  transition: var(--transition-fast);
}

.sidebar-close:hover {
  background: var(--surface-3);
  color: var(--text);
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.82rem 0.75rem;
  border-radius: var(--radius-btn);
  color: var(--text-2);
  font-weight: 600;
  font-size: 0.95rem;
  border: 1px solid transparent;
  transition: var(--transition-fast);
}

.sidebar-link:hover {
  background: var(--surface-2);
  color: var(--text);
}

.sidebar-link.router-link-exact-active {
  background: var(--surface-2);
  color: var(--text);
  border-color: var(--border);
}

.sidebar-link.router-link-exact-active .sidebar-num {
  color: var(--accent-fg);
  background: var(--accent);
}

[data-theme='light'] .sidebar-link.router-link-exact-active .sidebar-num {
  background: var(--ink);
  color: var(--acid);
}

.sidebar-num {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  width: 28px;
  height: 24px;
  display: grid;
  place-items: center;
  border-radius: 4px;
  background: var(--surface-3);
  color: var(--text-3);
  flex-shrink: 0;
  transition: var(--transition-fast);
}

.sidebar-label {
  flex: 1;
}

.sidebar-arrow {
  opacity: 0.4;
  transition: transform 0.25s var(--ease), opacity 0.25s;
}

.sidebar-link:hover .sidebar-arrow {
  opacity: 1;
  transform: translate(2px, -2px);
}

.sidebar-cta {
  width: 100%;
  margin-top: 0.25rem;
}

.sidebar-foot {
  margin-top: auto;
  padding-top: 0.9rem;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.sidebar-meta {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.sidebar-meta-label {
  font-family: var(--font-mono);
  font-size: 0.58rem;
  letter-spacing: 0.1em;
  color: var(--text-3);
}

.sidebar-meta a {
  font-size: 0.82rem;
  color: var(--text-2);
  word-break: break-word;
}

.sidebar-meta a:hover {
  color: var(--accent);
}

[data-theme='light'] .sidebar-meta a:hover {
  color: var(--red);
}

.sidebar-tools {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  margin-top: 0.35rem;
}

.sidebar-tool {
  padding: 0.62rem 0.5rem;
  border-radius: var(--radius-btn);
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text-2);
  font-size: 0.76rem;
  font-weight: 600;
  transition: var(--transition-fast);
}

.sidebar-tool:hover {
  color: var(--text);
  border-color: var(--border-strong);
}

.scrim-enter-active,
.scrim-leave-active {
  transition: opacity 0.3s ease;
}
.scrim-enter-from,
.scrim-leave-to {
  opacity: 0;
}
</style>
