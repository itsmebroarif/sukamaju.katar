<template>
  <section class="section section--surface programs-section">
    <div class="container">
      <div class="section-head text-center" v-reveal>
        <span class="section-label">{{ t('programs.label') }}</span>
        <h2 class="section-title">{{ t('programs.title') }}</h2>
        <p class="section-subtitle centered">{{ t('programs.subtitle') }}</p>
      </div>

      <div class="bento programs-bento">
        <article
          v-for="(program, i) in programs"
          :key="i"
          class="card card-hover bento-card program-card"
          :class="'prog-' + (i + 1)"
          v-reveal="i + 1"
        >
          <div class="program-top">
            <span class="bento-num">{{ String(i + 1).padStart(2, '0') }} / PROGRAM</span>
            <span class="chip" :class="program.chip">{{ program.tag }}</span>
          </div>
          <div class="program-icon" :style="{ background: program.bg, color: program.color }" v-html="program.icon"></div>
          <h3>{{ program.title }}</h3>
          <p>{{ program.description }}</p>
          <div class="program-meta">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {{ program.schedule }}
          </div>
        </article>
      </div>

      <div class="text-center programs-cta" v-reveal>
        <router-link to="/kegiatan" class="btn btn-outline">
          {{ t('programs.cta') }}
          <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script>
import { useI18n } from 'vue-i18n'

export default {
  name: 'ProgramsSection',
  setup() {
    const { t } = useI18n()
    return { t }
  },
  data() {
    return {
      programs: [
        {
          title: 'Jumat Bersih',
          tag: 'Rutin',
          chip: 'chip--red',
          description: 'Gotong royong membersihkan lingkungan, fasilitas umum, taman, dan tempat ibadah bersama masyarakat.',
          schedule: 'Minggu pertama setiap bulan',
          bg: 'rgba(218, 56, 43, 0.16)',
          color: '#ff7a6e',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>'
        },
        {
          title: 'Sukamaju Berbagi',
          tag: 'Sosial',
          chip: 'chip--acid',
          description: 'Bakti sosial berupa santunan, pembagian sembako, donor darah, dan bantuan kepada warga yang membutuhkan.',
          schedule: 'Menyesuaikan agenda sosial',
          bg: 'rgba(255, 230, 0, 0.14)',
          color: '#d4be00',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'
        },
        {
          title: 'Pelatihan Pemuda Digital',
          tag: 'Pelatihan',
          chip: 'chip--blue',
          description: 'Pelatihan desain grafis, pemrograman, literasi digital, content creator, dan kewirausahaan berbasis teknologi.',
          schedule: 'Setiap Triwulan',
          bg: 'rgba(38, 79, 143, 0.24)',
          color: '#78a6ea',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
        },
        {
          title: 'Festival Pemuda Sukamaju',
          tag: 'Tahunan',
          chip: 'chip--green',
          description: 'Festival tahunan dengan lomba olahraga, pentas seni, bazar UMKM, dan hiburan masyarakat.',
          schedule: 'Setiap Tahun',
          bg: 'rgba(34, 184, 89, 0.16)',
          color: '#4ade80',
          icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
        }
      ]
    }
  }
}
</script>

<style scoped>
.program-card {
  gap: 0.6rem;
}

.program-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.25rem;
}

.program-icon {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.2rem;
}

.program-card h3 {
  font-family: var(--font-body);
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
  text-transform: none;
}

.program-card p {
  color: var(--text-2);
  font-size: 0.86rem;
  line-height: 1.65;
}

.program-meta {
  margin-top: auto;
  padding-top: 0.65rem;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text-3);
}

.programs-cta {
  margin-top: 1.75rem;
}

/* Bento spans */
.prog-1 { grid-column: 1 / -1; }
.prog-2 { grid-column: span 1; }
.prog-3 { grid-column: span 1; }
.prog-4 { grid-column: 1 / -1; }

@media (min-width: 640px) {
  .prog-1 { grid-column: span 3; }
  .prog-2 { grid-column: span 3; }
  .prog-3 { grid-column: span 3; }
  .prog-4 { grid-column: span 3; }
}

@media (min-width: 960px) {
  .bento.programs-bento {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .prog-1 { grid-column: span 7; }
  .prog-2 { grid-column: span 5; }
  .prog-3 { grid-column: span 5; }
  .prog-4 { grid-column: span 7; }
  .prog-1 h3,
  .prog-4 h3 {
    font-size: 1.25rem;
  }
}
</style>
