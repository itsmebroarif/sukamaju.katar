<template>
  <div class="galeri-page">
    <section class="page-header">
      <div class="container">
        <span class="section-label" v-reveal>{{ t('galeri.pageLabel') }}</span>
        <h1 class="page-title" v-reveal>Galeri <span class="outline-title">Kegiatan</span></h1>
        <p class="page-subtitle" v-reveal>{{ t('galeri.pageSubtitle') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filter-tabs" v-reveal>
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            class="filter-tab"
            :class="{ active: activeTab === tab.id }"
            @click="activeTab = tab.id"
          >{{ tab.label }}</button>
        </div>

        <div class="gallery-grid">
          <button
            v-for="(item, i) in filteredGallery"
            :key="item.title + i"
            type="button"
            class="gallery-item"
            :class="item.size"
            v-reveal="(i % 4) + 1"
            :aria-label="'Buka ' + item.title"
            @click="openLightbox(i)"
          >
            <div class="gallery-placeholder" :style="{ background: item.bg }">
              <span class="gallery-icon" v-html="item.icon"></span>
            </div>
            <div class="gallery-overlay">
              <span class="bento-num">{{ item.category }}</span>
              <h4>{{ item.title }}</h4>
            </div>
          </button>
        </div>
      </div>
    </section>

    <!-- Lightbox -->
    <transition name="modal">
      <div v-if="lightboxOpen" class="lightbox" @click.self="closeLightbox">
        <button class="lightbox-close" type="button" aria-label="Tutup" @click="closeLightbox">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <button class="lightbox-nav prev" type="button" aria-label="Sebelumnya" @click="prevImage">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <div class="lightbox-content">
          <div class="lightbox-placeholder" :style="{ background: currentImage.bg }">
            <span class="gallery-icon large" v-html="currentImage.icon"></span>
          </div>
          <div class="lightbox-info">
            <span class="bento-num">{{ currentImage.category }}</span>
            <h3>{{ currentImage.title }}</h3>
          </div>
        </div>
        <button class="lightbox-nav next" type="button" aria-label="Berikutnya" @click="nextImage">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { ref, computed, watch, onUnmounted } from 'vue'

const { t } = useI18n()

const activeTab = ref('all')
const lightboxOpen = ref(false)
const currentIndex = ref(0)

const tabs = [
  { id: 'all', label: t('galeri.filter.all') },
  { id: 'sosial', label: t('galeri.filter.sosial') },
  { id: 'olahraga', label: t('galeri.filter.olahraga') },
  { id: 'pelatihan', label: 'Pelatihan' },
  { id: 'festival', label: 'Festival' },
  { id: 'organisasi', label: 'Organisasi' }
]

const gallery = [
  { title: 'Gotong Royong', category: 'sosial', bg: 'linear-gradient(135deg, #14130f, #2a251f)', icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#ffe600" stroke-width="1.5"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>', size: 'large' },
  { title: 'Bakti Sosial', category: 'sosial', bg: 'linear-gradient(135deg, #da382b, #8f241c)', icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' },
  { title: 'Turnamen Futsal', category: 'olahraga', bg: 'linear-gradient(135deg, #264f8f, #1a355f)', icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>' },
  { title: 'Pelatihan Desain', category: 'pelatihan', bg: 'linear-gradient(135deg, #ffe600, #caa800)', icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#14130f" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>', size: 'large' },
  { title: 'Festival Pemuda', category: 'festival', bg: 'linear-gradient(135deg, #b8860b, #7a5a06)', icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' },
  { title: 'Musyawarah', category: 'organisasi', bg: 'linear-gradient(135deg, #2a251f, #444444)', icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' },
  { title: 'Donor Darah', category: 'sosial', bg: 'linear-gradient(135deg, #a92a20, #da382b)', icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' },
  { title: 'Bazar UMKM', category: 'festival', bg: 'linear-gradient(135deg, #c2410c, #7c2d12)', icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>' },
  { title: 'Lomba Kemerdekaan', category: 'olahraga', bg: 'linear-gradient(135deg, #0f5f56, #22b859)', icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><path d="M6 9l6 6 6-6"/></svg>', size: 'large' },
  { title: 'Pelatihan Content Creator', category: 'pelatihan', bg: 'linear-gradient(135deg, #1f2d5c, #264f8f)', icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>' },
  { title: 'Dokumentasi UMKM', category: 'organisasi', bg: 'linear-gradient(135deg, #4e342e, #795548)', icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>' },
  { title: 'Volly Ball', category: 'olahraga', bg: 'linear-gradient(135deg, #1a4f7a, #3b82c4)', icon: '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>' }
]

const filteredGallery = computed(() => {
  if (activeTab.value === 'all') return gallery
  return gallery.filter((item) => item.category === activeTab.value)
})

const currentImage = computed(() => filteredGallery.value[currentIndex.value] || gallery[0])

function openLightbox(index) {
  currentIndex.value = index
  lightboxOpen.value = true
  document.documentElement.classList.add('no-scroll')
}

function closeLightbox() {
  lightboxOpen.value = false
  document.documentElement.classList.remove('no-scroll')
}

function nextImage() {
  currentIndex.value = (currentIndex.value + 1) % filteredGallery.value.length
}

function prevImage() {
  currentIndex.value = (currentIndex.value - 1 + filteredGallery.value.length) % filteredGallery.value.length
}

function onKey(e) {
  if (!lightboxOpen.value) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') nextImage()
  if (e.key === 'ArrowLeft') prevImage()
}

watch(activeTab, () => {
  currentIndex.value = 0
})

if (typeof window !== 'undefined') {
  window.addEventListener('keydown', onKey)
}
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  document.documentElement.classList.remove('no-scroll')
})
</script>

<style scoped>
.outline-title {
  color: transparent;
  -webkit-text-stroke: 1.4px var(--text);
}

.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.4rem;
}

.filter-tab {
  padding: 0.52rem 0.85rem;
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--text-2);
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  border: 1px solid var(--border);
  transition: var(--transition-fast);
}

.filter-tab:hover {
  border-color: var(--border-strong);
  color: var(--text);
}

.filter-tab.active {
  background: var(--accent);
  color: var(--accent-fg);
  border-color: transparent;
}

[data-theme='light'] .filter-tab.active {
  background: var(--ink);
  color: var(--acid);
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: clamp(112px, 32vw, 170px);
  grid-auto-flow: dense;
  gap: 0.6rem;
}

.gallery-item {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border-radius: var(--radius-card);
  overflow: hidden;
  border: 1px solid var(--border);
  cursor: pointer;
  transition: transform 0.3s var(--ease), box-shadow 0.3s, border-color 0.3s;
  text-align: left;
}

.gallery-item:hover {
  transform: translateY(-2px);
  border-color: var(--border-strong);
  box-shadow: var(--shadow-3);
}

.gallery-item.large {
  grid-column: span 2;
}

.gallery-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.gallery-icon {
  display: inline-flex;
  opacity: 0.9;
  transition: transform 0.4s var(--ease);
}

.gallery-item:hover .gallery-icon {
  transform: scale(1.08);
}

.gallery-overlay {
  position: absolute;
  inset: auto 0 0 0;
  padding: 1.6rem 0.75rem 0.65rem;
  background: linear-gradient(to top, rgba(10, 9, 7, 0.82), transparent);
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.gallery-overlay .bento-num {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.56rem;
  text-transform: uppercase;
}

.gallery-overlay h4 {
  font-family: var(--font-body);
  font-size: 0.82rem;
  font-weight: 700;
  color: #fff;
  text-transform: none;
  letter-spacing: -0.01em;
  line-height: 1.25;
}

/* Lightbox */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(8, 7, 5, 0.9);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.lightbox-close,
.lightbox-nav {
  position: absolute;
  width: 42px;
  height: 42px;
  border-radius: var(--radius-btn);
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #fff;
  display: grid;
  place-items: center;
  transition: var(--transition-fast);
  z-index: 2;
}

.lightbox-close:hover,
.lightbox-nav:hover {
  background: rgba(255, 255, 255, 0.2);
}

.lightbox-close {
  top: 1rem;
  right: 1rem;
}

.lightbox-nav {
  top: 50%;
  transform: translateY(-50%);
}

.lightbox-nav.prev { left: 0.6rem; }
.lightbox-nav.next { right: 0.6rem; }

.lightbox-content {
  width: 100%;
  max-width: 680px;
}

.lightbox-placeholder {
  border-radius: var(--radius-card);
  aspect-ratio: 16 / 10;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(255, 255, 255, 0.14);
  overflow: hidden;
}

.lightbox-placeholder .gallery-icon.large svg {
  width: 60px;
  height: 60px;
}

.lightbox-info {
  margin-top: 0.85rem;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.lightbox-info .bento-num {
  color: rgba(255, 255, 255, 0.6);
  text-transform: uppercase;
}

.lightbox-info h3 {
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: #fff;
  text-transform: uppercase;
  line-height: 1;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

@media (min-width: 640px) {
  .gallery-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-auto-rows: clamp(120px, 18vw, 190px);
    gap: 0.8rem;
  }
  .gallery-item.large {
    grid-column: span 2;
    grid-row: span 2;
  }
  .gallery-overlay {
    padding: 1.8rem 0.9rem 0.8rem;
  }
  .gallery-overlay h4 {
    font-size: 0.92rem;
  }
  .lightbox-placeholder .gallery-icon.large svg {
    width: 84px;
    height: 84px;
  }
  .lightbox-nav.prev { left: 1.5rem; }
  .lightbox-nav.next { right: 1.5rem; }
  .lightbox-close { top: 1.5rem; right: 1.5rem; }
}

@media (min-width: 960px) {
  .gallery-grid {
    gap: 1rem;
    grid-auto-rows: clamp(140px, 14vw, 200px);
  }
}
</style>
