<template>
  <div class="divisi-page">
    <section class="page-header">
      <div class="container">
        <span class="section-label" v-reveal>{{ t('divisi.pageLabel') }}</span>
        <h1 class="page-title" v-reveal>Pengurus <span class="outline-title">&amp; Divisi</span></h1>
        <p class="page-subtitle" v-reveal>{{ t('divisi.pageSubtitle') }}</p>
      </div>
    </section>

    <!-- Pembina -->
    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal>
          <span class="section-label">PEMBINA</span>
          <h2 class="section-title">{{ t('divisi.pembinaTitle') }}</h2>
          <p class="section-subtitle">{{ t('divisi.pembinaSubtitle') }}</p>
        </div>
        <div class="bento pembina-grid">
          <div
            v-for="(group, i) in pembinaGroups"
            :key="i"
            class="card pembina-card"
            v-reveal="i + 1"
          >
            <div class="pembina-head">
              <span class="bento-num">PEMBINA / 0{{ i + 1 }}</span>
              <h3 class="pembina-title">{{ group.division }}</h3>
            </div>
            <div class="pembina-members">
              <div v-for="(member, j) in group.members" :key="j" class="pembina-member">
                <div class="pembina-avatar" :style="{ background: pembinaColors[i % pembinaColors.length] }">
                  {{ getInitials(member.name) }}
                </div>
                <div class="pembina-info">
                  <span class="pembina-name">{{ member.name }}</span>
                  <span class="pembina-role">{{ member.role }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pengurus Harian -->
    <section class="section section--surface">
      <div class="container">
        <div class="section-head" v-reveal>
          <span class="section-label">PENGURUS</span>
          <h2 class="section-title">{{ t('divisi.pengurusTitle') }}</h2>
          <p class="section-subtitle">{{ t('divisi.pengurusSubtitle') }}</p>
        </div>
        <div class="bento pengurus-grid">
          <div
            v-for="(member, i) in pengurusHarian"
            :key="i"
            class="card card-hover pengurus-card"
            v-reveal="(i % 3) + 1"
          >
            <div class="pengurus-avatar" :style="{ background: pengurusColors[i % pengurusColors.length] }">
              {{ getInitials(member.name) }}
            </div>
            <h3>{{ member.name }}</h3>
            <span class="pengurus-role" :style="{ color: roleColors[i % roleColors.length] }">{{ member.role }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Divisi / Bidang -->
    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal>
          <span class="section-label">BIDANG KERJA</span>
          <h2 class="section-title">{{ t('divisi.bidangTitle') }}</h2>
          <p class="section-subtitle">{{ t('divisi.bidangSubtitle') }}</p>
        </div>
        <div class="bento bidang-grid">
          <article
            v-for="(divisi, i) in data.divisions"
            :key="i"
            class="card card-hover bidang-card"
            :class="bidangSpan(i)"
            v-reveal="(i % 3) + 1"
          >
            <div class="bidang-header">
              <div class="bidang-icon" :style="{ background: bidangColors[i % bidangColors.length] }">
                {{ String(i + 1).padStart(2, '0') }}
              </div>
              <div class="bidang-meta">
                <h3>{{ shortenBidang(divisi.name) }}</h3>
                <span class="bidang-count">{{ divisi.members.length }} Anggota</span>
              </div>
            </div>
            <div class="bidang-members">
              <div v-for="(member, j) in divisi.members" :key="j" class="bidang-member">
                <span class="member-name">{{ member.name }}</span>
                <span class="member-role">{{ member.role }}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- MPKT -->
    <section class="section section--surface">
      <div class="container">
        <div class="section-head" v-reveal>
          <span class="section-label">PENASEHAT</span>
          <h2 class="section-title">{{ data.advisory_board.name }}</h2>
          <p class="section-subtitle">{{ t('divisi.mpktSubtitle') }}</p>
        </div>
        <div class="bento mpkt-grid">
          <div
            v-for="(member, i) in data.advisory_board.members"
            :key="i"
            class="card card-hover mpkt-card"
            v-reveal="(i % 3) + 1"
          >
            <div class="mpkt-avatar">{{ getInitials(member.name) }}</div>
            <h4>{{ member.name }}</h4>
            <span class="mpkt-role">{{ member.role }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Prestasi -->
    <section class="section">
      <div class="container">
        <div class="section-head" v-reveal>
          <span class="section-label">PRESTASI</span>
          <h2 class="section-title">{{ t('divisi.prestasiTitle') }}</h2>
          <p class="section-subtitle">{{ t('divisi.prestasiSubtitle') }}</p>
        </div>
        <div class="bento prestasi-grid">
          <div
            v-for="(item, i) in prestasi"
            :key="i"
            class="card prestasi-card"
            v-reveal="i + 1"
          >
            <div class="prestasi-top">
              <span class="prestasi-year" :style="{ background: item.color }">{{ item.year }}</span>
              <span class="chip">{{ item.level }}</span>
            </div>
            <h4>{{ item.title }}</h4>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import divisionData from '@/data/division.json'

const { t } = useI18n()

const data = divisionData

const pembinaColors = ['linear-gradient(135deg, #da382b, #a92a20)', 'linear-gradient(135deg, #264f8f, #1a355f)']
const pengurusColors = [
  'linear-gradient(135deg, #f59e0b, #b45309)',
  'linear-gradient(135deg, #22b859, #12833f)',
  'linear-gradient(135deg, #3b82f6, #264f8f)',
  'linear-gradient(135deg, #8b5cf6, #5b21b6)',
  'linear-gradient(135deg, #da382b, #a92a20)',
  'linear-gradient(135deg, #ec4899, #9d174d)'
]
const roleColors = ['#d4be00', '#4ade80', '#78a6ea', '#b78bf5', '#ff7a6e', '#f472b6']
const bidangColors = [
  'rgba(218, 56, 43, 0.16)',
  'rgba(38, 79, 143, 0.22)',
  'rgba(34, 184, 89, 0.16)',
  'rgba(255, 230, 0, 0.14)',
  'rgba(139, 92, 246, 0.18)',
  'rgba(236, 72, 153, 0.16)',
  'rgba(6, 182, 212, 0.16)',
  'rgba(249, 115, 22, 0.16)'
]
const prestasi = [
  { year: '2026', title: 'Pembentukan & Pelantikan Pengurus', desc: 'Pembentukan resmi dan pelantikan pengurus pertama karang taruna.', level: 'Kelurahan', color: 'var(--accent)' },
  { year: '2026', title: 'Festival Pemuda Sukamaju Perdana', desc: 'Penyelenggaraan festival tahunan pertama dengan partisipasi aktif masyarakat.', level: 'Kelurahan', color: 'var(--red)' }
]

const pembinaGroups = data.leadership.filter((l) => l.division !== 'Pengurus Harian')
const pengurusHarian = data.leadership.find((l) => l.division === 'Pengurus Harian')?.members || []

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

function shortenBidang(name) {
  const prefix = 'Bidang '
  if (name.startsWith(prefix)) return name.slice(prefix.length)
  return name
}

/* Pola bento untuk 8 bidang: 5-4-3 / 3-4-5 / 6-6 */
const spanPattern = ['span-5', 'span-4', 'span-3', 'span-3', 'span-4', 'span-5', 'span-6', 'span-6']
function bidangSpan(i) {
  return spanPattern[i % spanPattern.length]
}
</script>

<style scoped>
.outline-title {
  color: transparent;
  -webkit-text-stroke: 1.4px var(--text);
}

/* Pembina */
.pembina-card {
  grid-column: 1 / -1;
}
.pembina-head {
  margin-bottom: 0.85rem;
  padding-bottom: 0.7rem;
  border-bottom: 1px solid var(--border);
}
.pembina-title {
  font-family: var(--font-body);
  font-size: 1.02rem;
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  margin-top: 0.25rem;
  line-height: 1.3;
}
.pembina-members {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}
.pembina-member {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}
.pembina-avatar {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  color: #fff;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.72rem;
  flex-shrink: 0;
}
.pembina-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.pembina-name {
  font-weight: 600;
  font-size: 0.9rem;
  line-height: 1.35;
}
.pembina-role {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text-3);
}

/* Pengurus Harian */
.pengurus-card {
  grid-column: span 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 1.1rem 0.75rem;
}
.pengurus-avatar {
  width: 52px;
  height: 52px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  color: #fff;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.86rem;
  margin-bottom: 0.35rem;
}
.pengurus-card h3 {
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  line-height: 1.3;
}
.pengurus-role {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  line-height: 1.4;
}

/* Bidang */
.bidang-card {
  grid-column: 1 / -1;
  padding: 1.1rem;
}
.bidang-header {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 0.8rem;
  padding-bottom: 0.7rem;
  border-bottom: 1px solid var(--border);
}
.bidang-icon {
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.7rem;
  color: var(--text);
  flex-shrink: 0;
}
.bidang-meta {
  min-width: 0;
}
.bidang-meta h3 {
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  line-height: 1.3;
  margin-bottom: 0.15rem;
}
.bidang-count {
  font-family: var(--font-mono);
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-3);
}
.bidang-members {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.bidang-member {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.45rem 0.6rem;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
}
.member-name {
  font-size: 0.8rem;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.member-role {
  font-family: var(--font-mono);
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--text-3);
  flex-shrink: 0;
  text-align: right;
}

/* MPKT */
.mpkt-card {
  grid-column: span 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  padding: 1rem 0.7rem;
}
.mpkt-avatar {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  border: 1px solid var(--border);
  display: grid;
  place-items: center;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.68rem;
  color: var(--text-2);
  margin-bottom: 0.3rem;
}
.mpkt-card h4 {
  font-family: var(--font-body);
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  line-height: 1.3;
}
.mpkt-role {
  font-family: var(--font-mono);
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text-3);
  line-height: 1.4;
}

/* Prestasi */
.prestasi-card {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.prestasi-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.prestasi-year {
  display: inline-flex;
  padding: 0.28rem 0.55rem;
  border-radius: var(--radius-xs);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #14130f;
}
.prestasi-card h4 {
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  line-height: 1.35;
}
.prestasi-card p {
  color: var(--text-2);
  font-size: 0.86rem;
  line-height: 1.65;
}

@media (min-width: 640px) {
  .pembina-card {
    grid-column: span 3;
  }
  .pengurus-card {
    grid-column: span 2;
  }
  .bidang-card {
    grid-column: span 3;
  }
  .mpkt-card {
    grid-column: span 2;
  }
  .prestasi-card {
    grid-column: span 3;
  }
}

@media (min-width: 960px) {
  .bento.pembina-grid,
  .bento.pengurus-grid,
  .bento.bidang-grid,
  .bento.mpkt-grid,
  .bento.prestasi-grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .pembina-card {
    grid-column: span 6;
  }
  .pengurus-card {
    grid-column: span 4;
  }
  .bidang-card {
    grid-column: span 4;
  }
  .bidang-card.span-5 { grid-column: span 5; }
  .bidang-card.span-4 { grid-column: span 4; }
  .bidang-card.span-3 { grid-column: span 3; }
  .bidang-card.span-6 { grid-column: span 6; }
  .mpkt-card {
    grid-column: span 4;
  }
  .prestasi-card {
    grid-column: span 6;
    padding: 1.5rem;
  }
}
</style>
