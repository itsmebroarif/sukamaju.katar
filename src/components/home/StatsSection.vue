<template>
  <section class="stats-section" ref="sectionEl">
    <div class="container">
      <div class="bento stats-grid">
        <div v-for="(stat, i) in stats" :key="i" class="card card-hover stat-item" v-reveal="i + 1">
          <div class="stat-top">
            <span class="stat-icon" :style="{ background: stat.bg, color: stat.color }" v-html="stat.icon"></span>
            <span class="bento-num">0{{ i + 1 }}</span>
          </div>
          <div class="stat-number">{{ animatedStats[i] || 0 }}{{ stat.suffix }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { useI18n } from 'vue-i18n'

export default {
  name: 'StatsSection',
  setup() {
    const { t } = useI18n()
    return { t }
  },
  data() {
    return {
      animatedStats: [0, 0, 0, 0],
      observer: null,
      stats: [
        {
          value: 50,
          suffix: '+',
          label: 'Total Anggota',
          bg: 'rgba(218, 56, 43, 0.16)',
          color: '#ff7a6e',
          icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
        },
        {
          value: 20,
          suffix: '+',
          label: 'Program Terlaksana',
          bg: 'rgba(255, 230, 0, 0.14)',
          color: '#d4be00',
          icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
        },
        {
          value: 15,
          suffix: '+',
          label: 'Kolaborasi',
          bg: 'rgba(38, 79, 143, 0.24)',
          color: '#78a6ea',
          icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>'
        },
        {
          value: 500,
          suffix: '+',
          label: 'Jam Pengabdian',
          bg: 'rgba(34, 184, 89, 0.16)',
          color: '#4ade80',
          icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>'
        }
      ]
    }
  },
  methods: {
    animateCounters() {
      const el = this.$refs.sectionEl
      if (!el) return
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.runCounters()
              this.observer.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.25 }
      )
      this.observer.observe(el)
    },
    runCounters() {
      this.stats.forEach((stat, i) => {
        let current = 0
        const target = stat.value
        const increment = Math.max(1, Math.ceil(target / 45))
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            current = target
            clearInterval(timer)
          }
          this.animatedStats[i] = current
        }, 28)
      })
    }
  },
  mounted() {
    this.animateCounters()
  },
  beforeUnmount() {
    if (this.observer) this.observer.disconnect()
  }
}
</script>

<style scoped>
.stats-section {
  padding-block: 1.25rem 0.5rem;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.95rem;
}

.stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.stat-icon {
  width: 34px;
  height: 34px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
}

.stat-number {
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 5vw, 2.2rem);
  line-height: 0.9;
  color: var(--text);
}

.stat-label {
  font-family: var(--font-mono);
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--text-3);
}

.stat-item {
  grid-column: span 1;
}

@media (min-width: 640px) {
  .stat-item {
    grid-column: span 3;
  }
}

@media (min-width: 960px) {
  .bento.stats-grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .stat-item {
    grid-column: span 3;
  }
  .stat-item {
    padding: 1.1rem;
  }
}
</style>
