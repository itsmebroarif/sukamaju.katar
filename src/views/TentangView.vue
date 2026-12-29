<template>
  <div class="tentang-page">
    <section class="page-header">
      <div class="container">
        <span class="section-label" v-reveal>{{ t('tentang.pageLabel') }}</span>
        <h1 class="page-title" v-reveal>Secara Singkat, <span class="outline-title">Tentang Kami</span></h1>
        <p class="page-subtitle" v-reveal>{{ t('tentang.pageSubtitle') }}</p>
      </div>
    </section>

    <!-- Sejarah -->
    <section class="section">
      <div class="container">
        <div class="bento story-bento">
          <div class="card story-content" v-reveal>
            <span class="bento-num">SEJARAH / 01</span>
            <h2>{{ t('tentang.sejarah.title') }}</h2>
            <p>{{ t('tentang.sejarah.p1') }}</p>
            <p>{{ t('tentang.sejarah.p2') }}</p>
            <p>{{ t('tentang.sejarah.p3') }}</p>
          </div>
          <div class="story-side">
            <div class="card card--accent story-year-card" v-reveal="1">
              <span class="bento-num">TAHUN BERDIRI</span>
              <div class="story-year">2026</div>
              <p>Kelurahan Cilodong, Kecamatan Sukamaju</p>
            </div>
            <div class="card card--ink story-motto-card" v-reveal="2">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              <p class="story-motto">Together We Grow, Together We Inspire.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Visi Misi -->
    <section class="section section--surface">
      <div class="container">
        <div class="section-head" v-reveal>
          <span class="section-label">VISI &amp; MISI</span>
          <h2 class="section-title">{{ t('tentang.visiTitle') }}</h2>
          <p class="section-subtitle">Panduan dan arah organisasi dalam mewujudkan pemuda yang aktif, kreatif, dan berdaya guna.</p>
        </div>
        <div class="bento vm-bento">
          <div class="card vm-card visi-card" v-reveal>
            <div class="vm-icon vm-icon--acid">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
              </svg>
            </div>
            <span class="bento-num">VISI / 02</span>
            <h3>{{ t('tentang.visiTitle') }}</h3>
            <p>{{ t('tentang.visiText') }}</p>
          </div>
          <div class="card vm-card misi-card" v-reveal="1">
            <div class="vm-icon vm-icon--red">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <span class="bento-num">MISI / 03</span>
            <h3>{{ t('tentang.misiTitle') }}</h3>
            <ol class="misi-list">
              <li v-for="(item, i) in misi" :key="i">
                <span class="misi-num">{{ String(i + 1).padStart(2, '0') }}</span>
                <span>{{ item }}</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <!-- Fokus Kegiatan -->
    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal>
          <span class="section-label">FOKUS / 04</span>
          <h2 class="section-title">{{ t('tentang.fokusTitle') }}</h2>
          <p class="section-subtitle">Berbagai bidang kegiatan yang menjadi prioritas Sukamaju Hub dalam mengembangkan potensi pemuda.</p>
        </div>
        <div class="bento focus-bento">
          <div
            v-for="(focus, i) in fokusKegiatan"
            :key="i"
            class="card card-hover bento-card focus-card"
            :class="'focus-' + (i + 1)"
            v-reveal="(i % 3) + 1"
          >
            <div class="focus-top">
              <div class="focus-icon" :style="{ background: focus.bgColor }" v-html="focus.icon"></div>
              <span class="bento-num">0{{ i + 1 }}</span>
            </div>
            <h4>{{ focus.title }}</h4>
            <p>{{ focus.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const { t } = useI18n()

const misi = computed(() => [
  t('tentang.misi[0]'),
  t('tentang.misi[1]'),
  t('tentang.misi[2]'),
  t('tentang.misi[3]'),
  t('tentang.misi[4]')
])

const fokusKegiatan = [
  { title: 'Kegiatan Sosial', desc: 'Program bakti sosial, santunan, donor darah, dan kepedulian terhadap warga yang membutuhkan.', bgColor: 'rgba(218, 56, 43, 0.16)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ff7a6e" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' },
  { title: 'Pendidikan', desc: 'Pelatihan keterampilan, literasi digital, workshop, dan program peningkatan kapasitas pemuda.', bgColor: 'rgba(38, 79, 143, 0.24)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#78a6ea" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>' },
  { title: 'Olahraga', desc: 'Turnamen dan kegiatan olahraga bersama untuk menjaga kesehatan dan membangun kebersamaan.', bgColor: 'rgba(34, 184, 89, 0.16)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>' },
  { title: 'Seni Budaya', desc: 'Pelestarian dan pengembangan seni budaya lokal melalui pentas seni dan festival.', bgColor: 'rgba(255, 230, 0, 0.14)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4be00" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>' },
  { title: 'Kewirausahaan', desc: 'Pengembangan UMKM, pelatihan kewirausahaan, dan pemberdayaan ekonomi pemuda.', bgColor: 'rgba(147, 51, 234, 0.18)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b78bf5" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>' },
  { title: 'Transformasi Digital', desc: 'Pemanfaatan teknologi untuk pelayanan, komunikasi, dan pengembangan organisasi.', bgColor: 'rgba(20, 184, 166, 0.16)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5fd4c4" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>' }
]
</script>

<style scoped>
.outline-title {
  color: transparent;
  -webkit-text-stroke: 1.4px var(--text);
}

/* Sejarah */
.story-content {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  grid-column: 1 / -1;
}
.story-content h2 {
  font-size: clamp(1.8rem, 5vw, 2.6rem);
  line-height: 0.95;
}
.story-content p {
  color: var(--text-2);
  line-height: 1.8;
  font-size: 0.92rem;
}
.story-side {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-width: 0;
}
.story-year-card {
  flex: 1;
}
.story-year {
  font-family: var(--font-display);
  font-size: clamp(3.4rem, 13vw, 5.6rem);
  line-height: 0.82;
  margin: 0.25rem 0 0.5rem;
}
.story-year-card p {
  font-size: 0.82rem;
  line-height: 1.5;
  color: rgba(20, 19, 15, 0.74);
}
.story-motto-card {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  color: var(--acid);
}
.story-motto {
  font-family: var(--font-display);
  font-size: 1.15rem;
  line-height: 1.15;
  text-transform: uppercase;
  color: var(--cream) !important;
  letter-spacing: 0.01em;
}

/* Visi Misi */
.vm-card {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}
.vm-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
}
.vm-icon--acid {
  background: rgba(255, 230, 0, 0.14);
  color: #d4be00;
}
.vm-icon--red {
  background: rgba(218, 56, 43, 0.16);
  color: #ff7a6e;
}
.vm-card h3 {
  font-size: clamp(1.6rem, 4.5vw, 2.1rem);
  line-height: 0.95;
}
.visi-card p {
  color: var(--text-2);
  line-height: 1.75;
  font-size: 0.92rem;
}
.misi-list {
  display: grid;
  gap: 0.5rem;
  margin-top: 0.2rem;
}
.misi-list li {
  display: flex;
  gap: 0.65rem;
  align-items: flex-start;
  padding: 0.65rem 0.75rem;
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--text-2);
  line-height: 1.6;
  font-size: 0.86rem;
}
.misi-num {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 700;
  color: var(--text);
  background: var(--surface-3);
  border-radius: 4px;
  padding: 0.2rem 0.38rem;
  flex-shrink: 0;
  margin-top: 0.1rem;
}

/* Fokus */
.focus-card {
  grid-column: 1 / -1;
}
.focus-2,
.focus-3,
.focus-4,
.focus-5 {
  grid-column: span 1;
}
.focus-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.focus-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  display: flex;
  align-items: center;
  justify-content: center;
}
.focus-card h4 {
  font-family: var(--font-body);
  font-size: 0.98rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
  text-transform: none;
}
.focus-card p {
  color: var(--text-2);
  font-size: 0.85rem;
  line-height: 1.6;
}

@media (min-width: 640px) {
  .focus-card,
  .focus-2,
  .focus-3,
  .focus-4,
  .focus-5 {
    grid-column: span 2;
  }
}

@media (min-width: 960px) {
  .bento.story-bento,
  .bento.vm-bento,
  .bento.focus-bento {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .story-content {
    grid-column: span 7;
  }
  .story-side {
    grid-column: span 5;
  }
  .visi-card {
    grid-column: span 5;
  }
  .misi-card {
    grid-column: span 7;
  }
  .focus-card {
    grid-column: span 4;
  }
  .focus-4 {
    grid-column: span 5;
  }
  .focus-5 {
    grid-column: span 4;
  }
  .focus-6 {
    grid-column: span 3;
  }
}
</style>
