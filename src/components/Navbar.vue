<template>
  <header class="topbar" :class="{ scrolled: isScrolled }">
    <div class="scroll-progress" aria-hidden="true">
      <span :style="{ transform: `scaleX(${progress})` }"></span>
    </div>
    <div class="container topbar-inner">
      <router-link to="/" class="brand" aria-label="Sukamaju Hub — Beranda">
        <span class="brand-mark">SM</span>
        <span class="brand-text">
          Sukamaju
          <small>{{ t('nav.brandTag') }}</small>
        </span>
      </router-link>

      <nav class="nav-desktop" aria-label="Navigasi utama">
        <router-link to="/" class="nav-link">{{ t('nav.home') }}</router-link>
        <router-link to="/tentang" class="nav-link">{{ t('nav.about') }}</router-link>
        <router-link to="/kegiatan" class="nav-link">{{ t('nav.activities') }}</router-link>
        <router-link to="/galeri" class="nav-link">{{ t('nav.gallery') }}</router-link>
        <router-link to="/divisi" class="nav-link">{{ t('nav.divisions') }}</router-link>
        <router-link to="/kontak" class="nav-link">{{ t('nav.contact') }}</router-link>
      </nav>

      <div class="topbar-actions">
        <button
          class="icon-btn lang-btn"
          type="button"
          :title="currentLocale === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'"
          @click="toggleLang"
        >
          {{ currentLocale === 'id' ? 'EN' : 'ID' }}
        </button>
        <button
          class="icon-btn"
          type="button"
          :title="theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'"
          :aria-label="theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'"
          @click="$emit('toggle-theme')"
        >
          <svg v-if="theme === 'dark'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          <svg v-else width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>
        <router-link to="/daftar" class="btn btn-primary btn-sm topbar-cta">
          {{ t('nav.join') }}
          <svg class="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </router-link>
        <button
          class="menu-btn"
          type="button"
          :class="{ open: sidebarOpen }"
          :aria-expanded="sidebarOpen"
          aria-label="Buka menu navigasi"
          @click="$emit('open-sidebar')"
        >
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  theme: { type: String, default: 'dark' },
  sidebarOpen: { type: Boolean, default: false }
})
defineEmits(['toggle-theme', 'open-sidebar'])

const { t, locale } = useI18n()
const currentLocale = ref(locale.value)
watch(locale, (v) => (currentLocale.value = v))

function toggleLang() {
  const next = locale.value === 'id' ? 'en' : 'id'
  locale.value = next
  localStorage.setItem('locale', next)
}

const isScrolled = ref(false)
const progress = ref(0)

function handleScroll() {
  const y = window.scrollY || 0
  isScrolled.value = y > 16
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, y / max) : 0
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleScroll)
})
</script>

<style scoped>
.topbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--navbar-height);
  z-index: 1000;
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid transparent;
  transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.topbar.scrolled {
  background: color-mix(in srgb, var(--bg) 94%, transparent);
  border-bottom-color: var(--border);
  box-shadow: var(--shadow-1);
}

.scroll-progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  pointer-events: none;
  overflow: hidden;
}

.scroll-progress span {
  display: block;
  height: 100%;
  background: var(--accent);
  transform-origin: 0 50%;
  will-change: transform;
}

[data-theme='light'] .scroll-progress span {
  background: var(--red);
}

.topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  height: 100%;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 0;
  flex-shrink: 0;
}

.brand-mark {
  display: inline-grid;
  place-items: center;
  padding: 0.3rem 0.46rem;
  background: var(--accent);
  color: var(--accent-fg);
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
  transform: rotate(-4deg);
}

[data-theme='light'] .brand-mark {
  background: var(--ink);
  color: var(--acid);
}

.brand-text {
  display: flex;
  flex-direction: column;
  font-family: var(--font-display);
  font-size: 1.02rem;
  line-height: 1.05;
  text-transform: uppercase;
  letter-spacing: 0.01em;
  color: var(--text);
  white-space: nowrap;
}

.brand-text em {
  font-style: normal;
  color: var(--accent);
  margin-left: 1px;
}

[data-theme='light'] .brand-text em {
  color: var(--red);
}

.brand-text small {
  display: none;
  font-family: var(--font-mono);
  font-size: 0.52rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  color: var(--text-3);
  text-transform: uppercase;
  margin-top: 0.18rem;
}

.nav-desktop {
  display: none;
  align-items: center;
  gap: 2px;
}

.nav-link {
  padding: 0.45rem 0.72rem;
  border-radius: var(--radius-sm);
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--text-2);
  transition: var(--transition-fast);
}

.nav-link:hover {
  color: var(--text);
  background: var(--surface-2);
}

.nav-link.router-link-exact-active {
  color: var(--text);
  background: var(--surface-2);
  font-weight: 600;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
}

.icon-btn {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-btn);
  color: var(--text-2);
  background: transparent;
  border: 1px solid transparent;
  transition: var(--transition-fast);
}

.icon-btn:hover {
  color: var(--text);
  background: var(--surface-2);
  border-color: var(--border);
}

.lang-btn {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.topbar-cta {
  display: none;
}

.menu-btn {
  width: 40px;
  height: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border-radius: var(--radius-btn);
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.menu-btn span {
  display: block;
  width: 17px;
  height: 2px;
  background: var(--text);
  border-radius: 2px;
  transition: var(--transition-fast);
}

.menu-btn:hover {
  border-color: var(--border-strong);
}

.menu-btn.open span:first-child {
  transform: translateY(3.5px) rotate(45deg);
}

.menu-btn.open span:last-child {
  transform: translateY(-3.5px) rotate(-45deg);
}

@media (min-width: 480px) {
  .brand-text small {
    display: block;
  }
  .topbar-cta {
    display: inline-flex;
    margin-left: 0.25rem;
  }
}

@media (min-width: 960px) {
  .nav-desktop {
    display: flex;
  }
  .menu-btn {
    display: none;
  }
  .brand-text {
    font-size: 1.12rem;
  }
  .brand-mark {
    font-size: 0.78rem;
    padding: 0.34rem 0.5rem;
  }
}
</style>
