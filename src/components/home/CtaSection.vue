<template>
  <section class="cta-section">
    <div class="container">
      <div class="cta-card" v-reveal>
        <div class="cta-grid" aria-hidden="true"></div>
        <div class="cta-content">
          <span class="section-label">GABUNG SEKARANG</span>
          <h2>{{ t('cta.title') }}</h2>
          <p>{{ t('cta.description') }}</p>
          <div class="cta-btns">
            <router-link to="/daftar" class="btn btn-acid">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
              {{ t('cta.join') }}
            </router-link>
            <router-link to="/galeri" class="btn btn-ghost">{{ t('cta.viewAll') }}</router-link>
          </div>
        </div>
        <div class="cta-stamp" aria-hidden="true">
          <span>SM</span>
          <small>EST.<br />2026</small>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { useI18n } from 'vue-i18n'

export default {
  name: 'CtaSection',
  setup() {
    const { t } = useI18n()
    return { t }
  }
}
</script>

<style scoped>
.cta-section {
  padding-block: clamp(1.5rem, 4vw, 3rem) clamp(3.4rem, 8vw, 6rem);
}

.cta-card {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background:
    radial-gradient(ellipse 70% 90% at 100% 0%, rgba(218, 56, 43, 0.5), transparent 60%),
    radial-gradient(ellipse 60% 80% at 0% 100%, rgba(255, 230, 0, 0.18), transparent 60%),
    #14130f;
  color: #f7f4ee;
  padding: clamp(1.5rem, 6vw, 3.5rem);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: var(--shadow-3);
}

.cta-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
  background-size: 44px 44px;
  -webkit-mask-image: radial-gradient(at 70% 30%, #000 10%, transparent 75%);
  mask-image: radial-gradient(at 70% 30%, #000 10%, transparent 75%);
  pointer-events: none;
}

.cta-content {
  position: relative;
  z-index: 1;
  max-width: 560px;
}

.cta-content h2 {
  font-size: clamp(2rem, 6.5vw, 3.4rem);
  line-height: 0.95;
  color: #f7f4ee;
  margin-bottom: 0.8rem;
}

.cta-content p {
  font-size: 0.95rem;
  line-height: 1.7;
  color: rgba(247, 244, 238, 0.72);
  margin-bottom: 1.4rem;
}

.cta-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.cta-stamp {
  display: none;
  position: absolute;
  right: clamp(1.5rem, 5vw, 3.5rem);
  top: 50%;
  transform: translateY(-50%) rotate(5deg);
  width: 132px;
  height: 132px;
  border-radius: var(--radius-card);
  background: var(--acid);
  color: #14130f;
  border: 2px solid #14130f;
  box-shadow: 7px 7px 0 rgba(0, 0, 0, 0.4);
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
  z-index: 1;
}

.cta-stamp span {
  font-family: var(--font-display);
  font-size: 2.8rem;
  line-height: 0.85;
}

.cta-stamp small {
  font-family: var(--font-mono);
  font-size: 0.56rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-align: center;
  line-height: 1.3;
}

@media (min-width: 720px) {
  .cta-stamp {
    display: flex;
  }
  .cta-content {
    padding-right: 150px;
  }
}
</style>
