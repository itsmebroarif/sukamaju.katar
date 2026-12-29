<template>
  <section class="section section--surface testimonials-section">
    <div class="container">
      <div class="section-head text-center" v-reveal>
        <span class="section-label">{{ t('testimonials.label') }}</span>
        <h2 class="section-title">{{ t('testimonials.title') }}</h2>
        <p class="section-subtitle centered">{{ t('testimonials.subtitle') }}</p>
      </div>

      <div class="bento testimonials-bento">
        <figure
          v-for="(item, i) in testimonials"
          :key="i"
          class="card card-hover testimonial-card"
          v-reveal="i + 1"
        >
          <div class="testi-top">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <span class="bento-num">TESTIMONI / 0{{ i + 1 }}</span>
          </div>
          <blockquote class="testi-text">{{ item.text }}</blockquote>
          <figcaption class="testi-author">
            <div class="author-avatar" :style="{ background: item.bg }">{{ item.initials }}</div>
            <div>
              <strong>{{ item.name }}</strong>
              <span>{{ item.role }}</span>
            </div>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script>
import { useI18n } from 'vue-i18n'

export default {
  name: 'TestimonialsSection',
  setup() {
    const { t } = useI18n()
    return { t }
  },
  data() {
    return {
      testimonials: [
        {
          text: 'Kehadiran Sukamaju Hub memberikan energi baru bagi lingkungan. Pemuda menjadi lebih aktif, kreatif, dan mampu berkolaborasi dengan masyarakat.',
          name: 'Bapak Ahmad',
          role: 'Tokoh Masyarakat',
          initials: 'BA',
          bg: 'linear-gradient(135deg, #da382b, #a92a20)'
        },
        {
          text: 'Saya belajar banyak mengenai kepemimpinan, kerja sama tim, dan pengabdian kepada masyarakat. Sukamaju Hub menjadi tempat terbaik untuk berkembang.',
          name: 'Siti Rahma',
          role: 'Anggota Karang Taruna',
          initials: 'SR',
          bg: 'linear-gradient(135deg, #f0d400, #caa800)'
        }
      ]
    }
  }
}
</script>

<style scoped>
.testimonial-card {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin: 0;
}

.testi-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  color: var(--red);
}

.testi-text {
  font-size: 0.94rem;
  line-height: 1.75;
  color: var(--text-2);
  margin: 0;
}

.testi-author {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-top: auto;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border);
}

.author-avatar {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  color: #fff;
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.74rem;
  flex-shrink: 0;
}

.testi-author strong {
  display: block;
  font-size: 0.88rem;
  font-weight: 700;
  line-height: 1.3;
}

.testi-author span {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text-3);
}

.testimonial-card {
  grid-column: 1 / -1;
}

@media (min-width: 640px) {
  .testimonial-card {
    grid-column: span 3;
  }
}

@media (min-width: 960px) {
  .bento.testimonials-bento {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .testimonial-card {
    grid-column: span 6;
    padding: clamp(1.4rem, 3vw, 2rem);
  }
  .testi-text {
    font-size: 1rem;
  }
}
</style>
