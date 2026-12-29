<template>
  <section class="hero">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="container hero-inner">
      <div class="hero-copy">
        <span class="hero-badge">
          <img src="/logo.png" alt="" class="badge-logo" />
          {{ t('hero.badge') }}
        </span>
        <h1 class="hero-title" v-reveal v-html="t('hero.title')"></h1>
        <p class="hero-desc" v-reveal="1">{{ t('hero.description') }}</p>
        <div class="hero-cta" v-reveal="2">
          <router-link to="/daftar" class="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="8.5" cy="7" r="4" />
              <line x1="20" y1="8" x2="20" y2="14" />
              <line x1="23" y1="11" x2="17" y2="11" />
            </svg>
            {{ t('hero.cta.join') }}
          </router-link>
          <router-link to="/kegiatan" class="btn btn-outline">
            {{ t('hero.cta.programs') }}
            <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </router-link>
        </div>
        <div class="hero-meta" v-reveal="3">
          <span>CILODONG, DEPOK · ID</span>
          <span class="hero-meta-dot"></span>
          <span>SEJAK 2026</span>
        </div>
      </div>

      <div class="hero-bento bento" v-reveal="2">
        <div class="card card--accent hero-profile col-full">
          <div class="hero-profile-top">
            <span class="bento-num">PROFIL / 001</span>
            <span class="hero-profile-status"><i></i>AKTIF</span>
          </div>
          <div class="hero-profile-main">
            <img src="/logo.png" alt="Logo Sukamaju Hub" class="hero-profile-logo" />
            <div>
              <h2>Sukamaju Hub</h2>
              <p>Karang Taruna Kelurahan Cilodong — wadah pemuda berkarya, bersatu membangun lingkungan.</p>
            </div>
          </div>
        </div>

        <div v-for="(stat, i) in heroStats" :key="i" class="card hero-stat">
          <span class="hero-stat-icon" v-html="stat.icon"></span>
          <strong class="hero-stat-num">{{ stat.value }}{{ stat.suffix }}</strong>
          <span class="hero-stat-label">{{ stat.label }}</span>
        </div>
      </div>
    </div>

    <div class="hero-marquee" aria-hidden="true">
      <div class="marquee-track">
        <div v-for="g in 2" :key="g" class="marquee-group">
          <span v-for="(word, i) in words" :key="g + '-' + i" class="marquee-item">
            {{ word }} <i>✦</i>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { useI18n } from 'vue-i18n'

export default {
  name: 'HeroSection',
  setup() {
    const { t } = useI18n()
    return { t }
  },
  data() {
    return {
      words: ['GOTONG ROYONG', 'KREATIF', 'BERDAYA', 'KOLABORATIF', 'INSPIRATIF'],
      heroStats: [
        {
          value: 50,
          suffix: '+',
          label: 'Anggota Aktif',
          icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>'
        },
        {
          value: 20,
          suffix: '+',
          label: 'Program Kerja',
          icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
        },
        {
          value: 15,
          suffix: '+',
          label: 'Kolaborasi',
          icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>'
        },
        {
          value: 500,
          suffix: '+',
          label: 'Jam Pengabdian',
          icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>'
        }
      ]
    }
  }
}
</script>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--border);
}

.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(var(--grid-line) 1px, transparent 1px) 0 0 / 46px 46px,
    linear-gradient(90deg, var(--grid-line) 1px, transparent 1px) 0 0 / 46px 46px,
    radial-gradient(ellipse 70% 60% at 85% 0%, rgba(218, 56, 43, 0.2), transparent 65%),
    radial-gradient(ellipse 60% 60% at 0% 100%, rgba(255, 230, 0, 0.1), transparent 65%);
  -webkit-mask-image: linear-gradient(#000 55%, transparent 100%);
  mask-image: linear-gradient(#000 55%, transparent 100%);
}

.hero-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding-block: clamp(1.8rem, 6vw, 4.5rem) clamp(2rem, 6vw, 4rem);
}

.hero-copy {
  min-width: 0;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.7rem 0.35rem 0.35rem;
  border-radius: var(--radius-sm);
  background: var(--surface);
  border: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--text-2);
  margin-bottom: 1.2rem;
}

.badge-logo {
  width: 24px;
  height: 24px;
  object-fit: contain;
  border-radius: 4px;
}

.hero-title {
  font-size: clamp(2.7rem, 10.5vw, 5.4rem);
  line-height: 0.9;
  margin-bottom: 1.1rem;
  letter-spacing: 0.004em;
}

.hero-title :deep(.text-accent) {
  color: var(--accent);
}

[data-theme='light'] .hero-title :deep(.text-accent) {
  color: var(--red);
}

.hero-desc {
  font-size: 0.96rem;
  color: var(--text-2);
  max-width: 500px;
  line-height: 1.75;
  margin-bottom: 1.5rem;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.4rem;
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--text-3);
  text-transform: uppercase;
}

.hero-meta-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent);
}

/* Bento kanan */
.bento.hero-bento {
  align-content: start;
}

.hero-profile {
  padding: 1.1rem;
}

.hero-profile-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.7rem;
  border-bottom: 1px solid rgba(20, 19, 15, 0.18);
}

.card--accent .bento-num {
  color: rgba(20, 19, 15, 0.7);
}

.hero-profile-status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.hero-profile-status i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #14130f;
  animation: statusPulse 2s ease-out infinite;
}

@keyframes statusPulse {
  0% { box-shadow: 0 0 0 0 rgba(20, 19, 15, 0.45); }
  70% { box-shadow: 0 0 0 7px rgba(20, 19, 15, 0); }
  100% { box-shadow: 0 0 0 0 rgba(20, 19, 15, 0); }
}

.hero-profile-main {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding-top: 0.85rem;
}

.hero-profile-logo {
  width: 52px;
  height: 52px;
  object-fit: contain;
  border-radius: var(--radius-sm);
  background: rgba(20, 19, 15, 0.1);
  padding: 0.3rem;
  flex-shrink: 0;
}

.hero-profile-main h2 {
  font-size: clamp(1.5rem, 5vw, 2rem);
  line-height: 0.95;
  margin-bottom: 0.35rem;
}

.hero-profile-main p {
  font-size: 0.8rem;
  line-height: 1.5;
  color: rgba(20, 19, 15, 0.74);
}

.hero-stat {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.9rem;
  background: var(--surface);
}

.hero-stat-icon {
  display: inline-flex;
  color: var(--text-2);
  margin-bottom: 0.15rem;
}

.hero-stat-num {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 4.5vw, 2.1rem);
  font-weight: 400;
  line-height: 0.9;
  color: var(--text);
}

.hero-stat-label {
  font-family: var(--font-mono);
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--text-3);
}

/* Marquee */
.hero-marquee {
  position: relative;
  z-index: 1;
  background: var(--accent);
  color: var(--accent-fg);
  border-top: 1px solid rgba(20, 19, 15, 0.2);
  border-bottom: 1px solid rgba(20, 19, 15, 0.2);
  padding: 0.65rem 0;
  overflow: hidden;
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 26s linear infinite;
}

.marquee-group {
  display: flex;
  flex-shrink: 0;
}

.marquee-item {
  display: inline-flex;
  align-items: center;
  gap: 0.9rem;
  padding-right: 0.9rem;
  white-space: nowrap;
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 3vw, 1.7rem);
  letter-spacing: 0.02em;
  text-transform: uppercase;
  line-height: 1;
}

.marquee-item i {
  font-style: normal;
  font-size: 0.55em;
  opacity: 0.75;
}

@media (min-width: 720px) {
  .bento.hero-bento {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (min-width: 960px) {
  .hero-inner {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    align-items: center;
    gap: clamp(2rem, 5vw, 4rem);
    padding-block: clamp(3rem, 6vw, 5.5rem) clamp(3rem, 6vw, 5rem);
  }
  .bento.hero-bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.9rem;
  }
  .hero-desc {
    font-size: 1.02rem;
  }
  .hero-profile {
    padding: 1.25rem;
  }
  .hero-stat {
    padding: 1.05rem;
  }
  .hero-profile-logo {
    width: 60px;
    height: 60px;
  }
}
</style>
