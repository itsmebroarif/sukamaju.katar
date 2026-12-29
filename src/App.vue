<template>
  <div id="app" :data-theme="theme">
    <SplashScreen v-if="showSplash" @done="onSplashDone" />
    <Navbar
      :theme="theme"
      :sidebar-open="sidebarOpen"
      @toggle-theme="toggleTheme"
      @open-sidebar="sidebarOpen = true"
    />
    <AppSidebar
      :open="sidebarOpen"
      :theme="theme"
      @close="sidebarOpen = false"
      @toggle-theme="toggleTheme"
    />
    <main id="main">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in" @before-enter="beforeEnter" @enter="enter" @leave="leave">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <FooterSection />
    <BackToTop />

    <!-- Tombol menu mengapung: tetap bisa membuka sidebar di mobile walau sudah scroll jauh -->
    <button
      v-if="!showSplash && !sidebarOpen"
      class="sidebar-fab"
      type="button"
      aria-label="Buka menu navigasi"
      title="Menu"
      @click="sidebarOpen = true"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    </button>
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import AppSidebar from './components/AppSidebar.vue'
import SplashScreen from './components/SplashScreen.vue'
import FooterSection from './components/FooterSection.vue'
import BackToTop from './components/BackToTop.vue'
import gsap from 'gsap'

export default {
  name: 'App',
  components: { Navbar, AppSidebar, SplashScreen, FooterSection, BackToTop },
  data() {
    const splashShown = sessionStorage.getItem('sm-splash-shown') === '1'
    return {
      theme: localStorage.getItem('theme') || 'dark',
      showSplash: !splashShown,
      sidebarOpen: false
    }
  },
  methods: {
    toggleTheme() {
      this.theme = this.theme === 'dark' ? 'light' : 'dark'
      localStorage.setItem('theme', this.theme)
    },
    onSplashDone() {
      this.showSplash = false
      sessionStorage.setItem('sm-splash-shown', '1')
      document.documentElement.classList.remove('splash-lock')
    },
    beforeEnter(el) {
      gsap.set(el, { opacity: 0, y: 24 })
    },
    enter(el, done) {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: 'power2.out',
        onComplete: done
      })
    },
    leave(el, done) {
      gsap.to(el, {
        opacity: 0,
        y: -16,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: done
      })
    }
  },
  watch: {
    theme(val) {
      document.documentElement.setAttribute('data-theme', val)
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', val === 'dark' ? '#14130f' : '#f2eee4')
    }
  },
  mounted() {
    document.documentElement.setAttribute('data-theme', this.theme)
    if (this.showSplash) {
      // splash-lock sudah ditambahkan oleh SplashScreen
    }
  }
}
</script>

<style>
.page-enter-active,
.page-leave-active {
  will-change: opacity, transform;
}

.sidebar-fab {
  position: fixed;
  left: 16px;
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  z-index: 950;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: var(--accent);
  color: var(--accent-fg);
  border: 1px solid rgba(20, 19, 15, 0.12);
  box-shadow: var(--shadow-2), var(--shadow-acid);
  transition: transform 0.25s var(--ease), box-shadow 0.25s;
}

.sidebar-fab:hover {
  transform: translateY(-2px);
}

.sidebar-fab:active {
  transform: scale(0.96);
}

[data-theme='light'] .sidebar-fab {
  background: var(--ink);
  color: var(--acid);
}

@media (min-width: 960px) {
  .sidebar-fab {
    display: none;
  }
}
</style>
