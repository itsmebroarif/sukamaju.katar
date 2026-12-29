<template>
  <section class="section about-section">
    <div class="container">
      <div class="bento about-bento">
        <div class="card about-main" v-reveal>
          <span class="section-label">{{ t('about.label') }}</span>
          <h2 class="about-title">{{ t('about.title') }}</h2>
          <p class="about-text">{{ t('about.description1') }}</p>
          <p class="about-text">{{ t('about.description2') }}</p>
          <ul class="about-checks">
            <li v-for="(key, i) in checkKeys" :key="key">
              <span class="check-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              {{ t('about.checks.' + key) }}
            </li>
          </ul>
          <router-link to="/tentang" class="btn btn-primary about-cta">
            {{ t('about.cta') }}
            <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </router-link>
        </div>

        <div class="card card--accent about-side" v-reveal="1">
          <span class="bento-num">EST. 2026 · CILODONG</span>
          <div class="about-side-year">2026</div>
          <div class="about-side-body">
            <h3>Tempat Pemuda Bertumbuh</h3>
            <p>Kolaborasi, gotong royong, dan karya nyata untuk Kelurahan Cilodong.</p>
          </div>
          <div class="about-side-motto">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
            Together We Grow, Together We Inspire.
          </div>
        </div>

        <div
          v-for="(stat, i) in stats"
          :key="stat.key"
          class="card about-stat"
          v-reveal="i + 1"
        >
          <span class="about-stat-icon" :style="{ background: stat.bg, color: stat.color }" v-html="stat.icon"></span>
          <strong>{{ stat.value }}</strong>
          <span class="about-stat-label">{{ t('about.stats.' + stat.key) }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { useI18n } from 'vue-i18n'

export default {
  name: 'AboutSection',
  setup() {
    const { t } = useI18n()
    return { t }
  },
  data() {
    return {
      checkKeys: ['social', 'entrepreneurship', 'digital'],
      stats: [
        {
          value: '50+',
          key: 'members',
          bg: 'rgba(218, 56, 43, 0.16)',
          color: '#ff7a6e',
          icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>'
        },
        {
          value: '20+',
          key: 'programs',
          bg: 'rgba(255, 230, 0, 0.14)',
          color: '#d4be00',
          icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
        },
        {
          value: '15+',
          key: 'collaborations',
          bg: 'rgba(38, 79, 143, 0.22)',
          color: '#78a6ea',
          icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>'
        },
        {
          value: '500+',
          key: 'hours',
          bg: 'rgba(34, 184, 89, 0.16)',
          color: '#4ade80',
          icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'
        }
      ]
    }
  }
}
</script>

<style scoped>
.about-main {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.about-title {
  font-size: clamp(1.9rem, 5.5vw, 3rem);
  line-height: 0.96;
}

.about-text {
  color: var(--text-2);
  line-height: 1.75;
  font-size: 0.92rem;
}

.about-checks {
  display: grid;
  gap: 0.55rem;
  margin-top: 0.35rem;
  width: 100%;
}

.about-checks li {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 500;
  font-size: 0.88rem;
  color: var(--text);
}

.check-icon {
  width: 22px;
  height: 22px;
  border-radius: 5px;
  background: var(--accent);
  color: var(--accent-fg);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

[data-theme='light'] .check-icon {
  background: var(--ink);
  color: var(--acid);
}

.about-cta {
  margin-top: 0.65rem;
}

.about-side {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  overflow: hidden;
}

.about-side-year {
  font-family: var(--font-display);
  font-size: clamp(3.4rem, 13vw, 5.4rem);
  line-height: 0.82;
  letter-spacing: 0.01em;
  margin-top: 0.25rem;
}

.about-side-body h3 {
  font-family: var(--font-body);
  font-size: 1rem;
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  margin-bottom: 0.25rem;
  line-height: 1.3;
}

.about-side-body p {
  font-size: 0.85rem;
  line-height: 1.55;
  color: rgba(20, 19, 15, 0.74);
}

.about-side-motto {
  margin-top: auto;
  padding-top: 0.8rem;
  border-top: 1px solid rgba(20, 19, 15, 0.2);
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  line-height: 1.5;
}

.about-stat {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.95rem;
}

.about-stat-icon {
  width: 34px;
  height: 34px;
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.2rem;
}

.about-stat strong {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.6rem, 5vw, 2.2rem);
  line-height: 0.9;
  color: var(--text);
  display: block;
}

.about-stat-label {
  font-family: var(--font-mono);
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--text-3);
}

/* Bentuk bento */
.about-main,
.about-side {
  grid-column: 1 / -1;
}
.about-stat {
  grid-column: span 1;
}

@media (min-width: 640px) {
  .about-stat {
    grid-column: span 3;
  }
}

@media (min-width: 960px) {
  .bento.about-bento {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .about-main {
    grid-column: span 7;
  }
  .about-side {
    grid-column: span 5;
  }
  .about-stat {
    grid-column: span 3;
  }
}
</style>
