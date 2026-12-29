<template>
  <div class="kegiatan-page">
    <section class="page-header">
      <div class="container">
        <span class="section-label" v-reveal>{{ t('kegiatan.pageLabel') }}</span>
        <h1 class="page-title" v-reveal>Program Kerja <span class="outline-title">&amp; Kegiatan</span></h1>
        <p class="page-subtitle" v-reveal>{{ t('kegiatan.pageSubtitle') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="bento programs-bento">
          <article
            v-for="(program, i) in programs"
            :key="i"
            class="card card-hover program-item"
            :class="'prog-' + (i + 1)"
            v-reveal="(i % 4) + 1"
          >
            <div class="program-header">
              <div class="program-icon" :style="{ background: program.bgColor }" v-html="program.icon"></div>
              <div class="program-head-text">
                <span class="bento-num">PROGRAM / 0{{ i + 1 }}</span>
                <h3>{{ program.title }}</h3>
              </div>
            </div>
            <div class="program-meta">
              <span class="program-schedule">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {{ program.schedule }}
              </span>
              <span class="chip" :style="{ background: program.tagBg, color: program.tagColor, borderColor: 'transparent' }">{{ program.tag }}</span>
            </div>
            <p class="program-desc">{{ program.description }}</p>
            <div class="program-highlights">
              <span v-for="(highlight, j) in program.highlights" :key="j" class="highlight-item">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {{ highlight }}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Upcoming Events -->
    <section class="section section--surface">
      <div class="container">
        <div class="section-head" v-reveal>
          <span class="section-label">AGENDA</span>
          <h2 class="section-title">{{ t('kegiatan.upcomingTitle') }}</h2>
          <p class="section-subtitle">Agenda kegiatan yang akan datang dan dapat diikuti oleh seluruh anggota serta masyarakat.</p>
        </div>
        <div class="bento events-bento">
          <div
            v-for="(event, i) in upcomingEvents"
            :key="i"
            class="card card-hover event-card"
            :class="'ev-' + (i + 1)"
            v-reveal="i + 1"
          >
            <div class="event-date">
              <span class="event-day">{{ event.day }}</span>
              <span class="event-month">{{ event.month }}</span>
            </div>
            <div class="event-info">
              <span class="bento-num">AGENDA / 0{{ i + 1 }}</span>
              <h4>{{ event.title }}</h4>
              <p>{{ event.desc }}</p>
              <div class="event-location">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {{ event.location }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const programs = [
  {
    title: 'Jumat Bersih',
    description: 'Program gotong royong membersihkan lingkungan, fasilitas umum, taman, dan tempat ibadah bersama masyarakat. Kegiatan ini menjadi simbol kebersamaan dan kepedulian terhadap kebersihan lingkungan.',
    schedule: 'Minggu pertama setiap bulan',
    tag: 'Rutin',
    tagBg: 'rgba(218, 56, 43, 0.16)',
    tagColor: '#ff7a6e',
    bgColor: 'rgba(218, 56, 43, 0.16)',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ff7a6e" stroke-width="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>',
    highlights: ['Gotong royong bersama masyarakat', 'Pembersihan fasilitas umum', 'Perawatan taman dan ruang publik']
  },
  {
    title: 'Sukamaju Berbagi',
    description: 'Bakti sosial berupa santunan, pembagian sembako, donor darah, dan bantuan kepada warga yang membutuhkan. Menghadirkan kepedulian nyata bagi sesama.',
    schedule: 'Menyesuaikan agenda sosial',
    tag: 'Sosial',
    tagBg: 'rgba(255, 230, 0, 0.16)',
    tagColor: '#d4be00',
    bgColor: 'rgba(255, 230, 0, 0.14)',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#d4be00" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    highlights: ['Santunan dan pembagian sembako', 'Donor darah', 'Bantuan warga kurang mampu']
  },
  {
    title: 'Pelatihan Pemuda Digital',
    description: 'Pelatihan desain grafis, pemrograman, literasi digital, content creator, dan kewirausahaan berbasis teknologi. Mempersiapkan pemuda menghadapi era digital.',
    schedule: 'Setiap Triwulan',
    tag: 'Pelatihan',
    tagBg: 'rgba(38, 79, 143, 0.26)',
    tagColor: '#78a6ea',
    bgColor: 'rgba(38, 79, 143, 0.24)',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#78a6ea" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    highlights: ['Desain grafis & pemrograman', 'Literasi digital', 'Content creator & kewirausahaan']
  },
  {
    title: 'Festival Pemuda Sukamaju',
    description: 'Festival tahunan yang menghadirkan lomba olahraga, pentas seni, bazar UMKM, dan hiburan masyarakat. Puncak kegiatan tahunan Sukamaju Hub.',
    schedule: 'Setiap Tahun',
    tag: 'Tahunan',
    tagBg: 'rgba(34, 184, 89, 0.16)',
    tagColor: '#4ade80',
    bgColor: 'rgba(34, 184, 89, 0.16)',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    highlights: ['Lomba olahraga', 'Pentas seni budaya', 'Bazar UMKM & hiburan']
  }
]

const upcomingEvents = [
  { day: '15', month: 'Agu', title: 'Jumat Bersih Agustus', desc: 'Gotong royong membersihkan lingkungan sekitar Kelurahan Cilodong.', location: 'Kelurahan Cilodong' },
  { day: '20', month: 'Agu', title: 'Pelatihan Desain Grafis', desc: 'Workshop desain grafis menggunakan Canva untuk pemuda.', location: 'Aula Kelurahan' },
  { day: '17', month: 'Agu', title: 'Festival Kemerdekaan', desc: 'Lomba dan pentas seni dalam rangka HUT RI.', location: 'Lapangan Utama' }
]
</script>

<style scoped>
.outline-title {
  color: transparent;
  -webkit-text-stroke: 1.4px var(--text);
}

.program-item {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.program-header {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.program-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.program-head-text h3 {
  font-family: var(--font-body);
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  line-height: 1.25;
  margin-top: 0.2rem;
}

.program-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.program-schedule {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text-3);
}

.program-desc {
  color: var(--text-2);
  line-height: 1.75;
  font-size: 0.88rem;
}

.program-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: auto;
  padding-top: 0.65rem;
  border-top: 1px solid var(--border);
}

.highlight-item {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.36rem 0.6rem;
  border-radius: var(--radius-xs);
  background: var(--surface-2);
  border: 1px solid var(--border);
  font-size: 0.74rem;
  color: var(--text-2);
  line-height: 1.3;
}

.highlight-item svg {
  color: var(--accent);
  flex-shrink: 0;
}

.events-bento {
  align-items: stretch;
}

.event-card {
  grid-column: 1 / -1;
  display: flex;
  gap: 0.9rem;
  align-items: flex-start;
}

.event-date {
  width: 54px;
  height: 60px;
  border-radius: var(--radius-sm);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: var(--accent);
  color: var(--accent-fg);
  flex-shrink: 0;
  border: 1px solid rgba(20, 19, 15, 0.14);
}

[data-theme='light'] .event-date {
  background: var(--ink);
  color: var(--acid);
}

.event-day {
  font-family: var(--font-display);
  font-size: 1.5rem;
  line-height: 0.9;
}

.event-month {
  font-family: var(--font-mono);
  font-size: 0.56rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.event-info {
  min-width: 0;
}

.event-info h4 {
  font-family: var(--font-body);
  font-size: 0.98rem;
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  line-height: 1.3;
  margin: 0.2rem 0 0.3rem;
}

.event-info p {
  color: var(--text-2);
  font-size: 0.85rem;
  line-height: 1.6;
  margin-bottom: 0.5rem;
}

.event-location {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text-3);
}

@media (min-width: 640px) {
  .prog-1, .prog-2, .prog-3, .prog-4 {
    grid-column: span 6;
  }
  .ev-1 { grid-column: span 6; }
  .ev-2 { grid-column: span 3; }
  .ev-3 { grid-column: span 3; }
}

@media (min-width: 960px) {
  .bento.programs-bento,
  .bento.events-bento {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .prog-1 { grid-column: span 7; }
  .prog-2 { grid-column: span 5; }
  .prog-3 { grid-column: span 5; }
  .prog-4 { grid-column: span 7; }
  .ev-1 { grid-column: span 5; }
  .ev-2 { grid-column: span 4; }
  .ev-3 { grid-column: span 3; }
  .program-item {
    padding: clamp(1.3rem, 2.5vw, 1.8rem);
  }
}
</style>
