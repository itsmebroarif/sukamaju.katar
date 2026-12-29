<template>
  <section class="section vision-section">
    <div class="container">
      <div class="section-head" v-reveal>
        <span class="section-label ghost">VISI &amp; MISI</span>
        <h2 class="section-title">Arah Gerak <span class="outline">Kami</span></h2>
      </div>

      <div class="bento vision-bento">
        <div class="card card--accent vision-card" v-reveal>
          <div class="vision-top">
            <span class="bento-num">VISI / 01</span>
            <span class="vision-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
              </svg>
            </span>
          </div>
          <h3>{{ t('vision.title') }}</h3>
          <p>{{ t('vision.text') }}</p>
          <div class="vision-foot">
            <span>SUKAMAJU HUB</span>
            <span>2026 —</span>
          </div>
        </div>

        <div class="card mission-card" v-reveal="1">
          <div class="mission-head">
            <div>
              <span class="bento-num">MISI / 02</span>
              <h3>{{ t('mission.title') }}</h3>
            </div>
            <span class="mission-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </span>
          </div>
          <ol class="mission-list">
            <li v-for="(item, i) in missionItems" :key="i">
              <span class="mission-num">{{ String(i + 1).padStart(2, '0') }}</span>
              <span>{{ item }}</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const { t } = useI18n()

const missionItems = computed(() => [
  t('mission.items.1'),
  t('mission.items.2'),
  t('mission.items.3'),
  t('mission.items.4'),
  t('mission.items.5')
])
</script>

<style scoped>
.vision-card,
.mission-card {
  grid-column: 1 / -1;
}

.vision-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-height: 100%;
}

.vision-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.vision-icon {
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  background: rgba(20, 19, 15, 0.1);
  border: 1px solid rgba(20, 19, 15, 0.16);
}

.vision-card h3 {
  font-size: clamp(1.8rem, 5vw, 2.5rem);
  line-height: 0.95;
}

.vision-card p {
  font-size: 0.92rem;
  line-height: 1.75;
  color: rgba(20, 19, 15, 0.78);
}

.vision-foot {
  margin-top: auto;
  padding-top: 0.85rem;
  border-top: 1px solid rgba(20, 19, 15, 0.2);
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.mission-card {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.mission-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.mission-head h3 {
  font-size: clamp(1.6rem, 4.5vw, 2.1rem);
  line-height: 0.95;
  margin-top: 0.35rem;
}

.mission-icon {
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  background: rgba(218, 56, 43, 0.14);
  color: var(--red);
  border: 1px solid rgba(218, 56, 43, 0.22);
  flex-shrink: 0;
}

.mission-list {
  display: grid;
  gap: 0.5rem;
}

.mission-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 0.65rem 0.75rem;
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  border: 1px solid var(--border);
  font-size: 0.86rem;
  line-height: 1.6;
  color: var(--text-2);
}

.mission-num {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--text);
  background: var(--surface-3);
  border-radius: 4px;
  padding: 0.2rem 0.38rem;
  flex-shrink: 0;
  margin-top: 0.1rem;
}

@media (min-width: 640px) {
  .mission-list {
    grid-template-columns: 1fr 1fr;
  }
  .mission-list li:last-child {
    grid-column: 1 / -1;
  }
}

@media (min-width: 960px) {
  .bento.vision-bento {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .vision-card {
    grid-column: span 5;
  }
  .mission-card {
    grid-column: span 7;
  }
  .mission-list {
    grid-template-columns: 1fr;
  }
  .mission-list li:last-child {
    grid-column: auto;
  }
}
</style>
