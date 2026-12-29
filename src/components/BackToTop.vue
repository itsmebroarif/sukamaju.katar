<template>
  <transition name="fade">
    <button v-if="show" type="button" class="back-to-top" aria-label="Kembali ke atas" title="Kembali ke atas" @click="scrollToTop">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  </transition>
</template>

<script>
export default {
  name: 'BackToTop',
  data() {
    return { show: false }
  },
  methods: {
    handleScroll() {
      this.show = window.scrollY > 400
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll, { passive: true })
  },
  unmounted() {
    window.removeEventListener('scroll', this.handleScroll)
  }
}
</script>

<style scoped>
.back-to-top {
  position: fixed;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  right: 16px;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--surface-2);
  color: var(--text);
  border: 1px solid var(--border-strong);
  display: grid;
  place-items: center;
  box-shadow: var(--shadow-2);
  z-index: 900;
  transition: var(--transition);
}

.back-to-top:hover {
  background: var(--accent);
  color: var(--accent-fg);
  border-color: transparent;
  transform: translateY(-2px);
}

[data-theme='light'] .back-to-top:hover {
  background: var(--ink);
  color: var(--acid);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s, transform 0.25s var(--ease);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (min-width: 900px) {
  .back-to-top {
    right: 24px;
    bottom: 24px;
    width: 48px;
    height: 48px;
  }
}
</style>
