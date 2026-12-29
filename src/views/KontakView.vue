<template>
  <div class="kontak-page">
    <section class="page-header">
      <div class="container">
        <span class="section-label" v-reveal>{{ t('kontak.pageLabel') }}</span>
        <h1 class="page-title" v-reveal>Kontak <span class="outline-title">&amp; Lokasi</span></h1>
        <p class="page-subtitle" v-reveal>{{ t('kontak.pageSubtitle') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="bento kontak-bento">
          <!-- Contact Info -->
          <div class="card contact-info" v-reveal>
            <span class="bento-num">INFO / 01</span>
            <h2>{{ t('kontak.infoTitle') }}</h2>
            <p>{{ t('kontak.infoDesc') }}</p>

            <div class="info-cards">
              <div class="info-card">
                <div class="info-icon" style="background: rgba(255, 230, 0, 0.14); color: var(--accent);">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <h4>Sekretariat</h4>
                  <p>Kelurahan Cilodong, Kecamatan Sukamaju</p>
                </div>
              </div>

              <div class="info-card">
                <div class="info-icon" style="background: rgba(31, 170, 83, 0.16); color: #4ade80;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <h4>WhatsApp</h4>
                  <a href="https://wa.me/6285817048266" target="_blank" rel="noopener">0858-1704-8266</a>
                </div>
              </div>

              <div class="info-card">
                <div class="info-icon" style="background: rgba(218, 56, 43, 0.16); color: #ff7a6e;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:info@sukamajuhub.id">info@sukamajuhub.id</a>
                </div>
              </div>

              <div class="info-card">
                <div class="info-icon" style="background: rgba(38, 79, 143, 0.24); color: #78a6ea;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
                </div>
                <div>
                  <h4>Instagram</h4>
                  <a href="https://instagram.com/sukamajuhub" target="_blank" rel="noopener">@sukamajuhub</a>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="card contact-form-wrapper" v-reveal="1">
            <div class="form-head">
              <div>
                <span class="bento-num">PESAN / 02</span>
                <h3>{{ t('kontak.formTitle') }}</h3>
              </div>
              <span v-if="hasDraft" class="chip chip--acid draft-chip" title="Data form disimpan di perangkat ini">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                Draft tersimpan
              </span>
            </div>
            <p>{{ t('kontak.formDesc') }}</p>
            <form @submit.prevent="sendToWhatsApp" class="contact-form">
              <div class="field">
                <label for="name">{{ t('kontak.formName') }} <span class="req">*</span></label>
                <input
                  type="text"
                  id="name"
                  :value="form.name"
                  @input="setField('name', $event.target.value)"
                  placeholder="Masukkan nama lengkap"
                  required
                />
              </div>
              <div class="field">
                <label for="phone">{{ t('kontak.formPhone') }}</label>
                <input
                  type="tel"
                  id="phone"
                  :value="form.phone"
                  @input="setField('phone', $event.target.value)"
                  placeholder="08xxxxxxxxxx"
                />
              </div>
              <div class="field">
                <label for="subject">{{ t('kontak.formSubject') }} <span class="req">*</span></label>
                <select id="subject" :value="form.subject" @change="setField('subject', $event.target.value)" required>
                  <option value="">Pilih subjek</option>
                  <option value="Umum">Pertanyaan Umum</option>
                  <option value="Keanggotaan">Keanggotaan</option>
                  <option value="Kerjasama">Kerjasama</option>
                  <option value="Donasi">Donasi</option>
                  <option value="Pengaduan">Pengaduan</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
              <div class="field">
                <label for="message">{{ t('kontak.formMessage') }} <span class="req">*</span></label>
                <textarea
                  id="message"
                  :value="form.message"
                  @input="setField('message', $event.target.value)"
                  rows="5"
                  placeholder="Tulis pesan Anda..."
                  required
                ></textarea>
              </div>
              <button type="submit" class="btn btn-whatsapp btn-block">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                {{ t('kontak.formBtn') }}
              </button>
              <p class="draft-note">{{ t('kontak.draftNote') }}</p>
            </form>
          </div>
        </div>

        <!-- Google Maps -->
        <div class="map-section" v-reveal>
          <div class="section-head">
            <span class="section-label">LOKASI</span>
            <h3 class="map-title">{{ t('kontak.mapTitle') }}</h3>
          </div>
          <div class="card map-card">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7!2d106.8!3d-6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNnPCsDEyJzAwLjAiUyAxMDbCsDQ4JzAwLjAiRQ!5e0!3m2!1sid!2sid!4v1"
              width="100%"
              height="320"
              style="border:0; display:block;"
              allowfullscreen
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Lokasi Sekretariat Sukamaju Hub"
            ></iframe>
          </div>
        </div>

        <!-- Social Media -->
        <div class="social-section" v-reveal>
          <div class="section-head">
            <span class="section-label">MEDIA SOSIAL</span>
            <h3 class="map-title">{{ t('kontak.socialTitle') }}</h3>
            <p class="section-subtitle">{{ t('kontak.socialDesc') }}</p>
          </div>
          <div class="bento social-grid">
            <a href="https://instagram.com/sukamaju.katar" target="_blank" rel="noopener" class="card card-hover social-card">
              <div class="social-icon" style="background: linear-gradient(135deg, #833AB4, #FD1D1D, #FCAF45);">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="12" cy="12" r="5" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1.5" fill="#fff"/></svg>
              </div>
              <div>
                <h4>Instagram</h4>
                <span>@sukamaju.katar</span>
              </div>
              <svg class="social-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
            </a>
            <a href="https://wa.me/6285817048266" target="_blank" rel="noopener" class="card card-hover social-card">
              <div class="social-icon" style="background: #1faa53;">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <div>
                <h4>WhatsApp</h4>
                <span>0858-1704-8266</span>
              </div>
              <svg class="social-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>

    <AppModal
      v-model="showConfirmModal"
      :title="t('kontak.modalTitle') || 'Kirim Pesan?'"
      :message="t('kontak.modalMsg') || 'Pesan akan dikirim ke WhatsApp Sukamaju Hub. Lanjutkan?'"
      :confirm-text="t('common.ya_kirim')"
      @confirm="actuallySend"
    />

    <AppToast
      :visible="showToast"
      :loading="toastLoading"
      :title="toastTitle"
      :message="toastMessage"
      :type="toastType"
    />
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
import AppModal from '@/components/AppModal.vue'
import AppToast from '@/components/AppToast.vue'

const { t } = useI18n()
const store = useStore()

const form = computed(() => store.state.forms.contact)
const hasDraft = computed(() => store.getters['forms/hasContactDraft'])

function setField(key, value) {
  store.commit('forms/SET_CONTACT_FIELD', { key, value })
}

const showConfirmModal = ref(false)
const showToast = ref(false)
const toastLoading = ref(false)
const toastTitle = ref('')
const toastMessage = ref('')
const toastType = ref('success')

function sendToWhatsApp() {
  showConfirmModal.value = true
}

function actuallySend() {
  showConfirmModal.value = false
  toastLoading.value = true
  showToast.value = true

  const phone = '6285817048266'
  const text = `*Pesan dari Website Sukamaju Hub*

*Nama:* ${form.value.name}
*No. WhatsApp:* ${form.value.phone || '-'}
*Subjek:* ${form.value.subject}

*Pesan:*
${form.value.message}

---
Dikirim melalui form kontak website`
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`

  setTimeout(() => {
    window.open(url, '_blank')
    toastLoading.value = false
    toastTitle.value = t('kontak.toastTitle') || 'Terkirim!'
    toastMessage.value = t('kontak.toastMsg') || 'Pesan Anda akan dibuka di WhatsApp.'
    toastType.value = 'success'
    setTimeout(() => {
      showToast.value = false
      store.commit('forms/RESET_CONTACT')
    }, 2500)
  }, 1800)
}
</script>

<style scoped>
.outline-title {
  color: transparent;
  -webkit-text-stroke: 1.4px var(--text);
}

/* Bento kontak */
.contact-info,
.contact-form-wrapper {
  grid-column: 1 / -1;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.contact-info h2 {
  font-size: clamp(1.7rem, 5vw, 2.3rem);
  line-height: 0.95;
}

.contact-info > p {
  color: var(--text-2);
  font-size: 0.9rem;
  line-height: 1.7;
  margin-bottom: 0.3rem;
}

.info-cards {
  display: grid;
  gap: 0.55rem;
  margin-top: 0.2rem;
}

.info-card {
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  padding: 0.75rem;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  transition: var(--transition-fast);
}

.info-card:hover {
  border-color: var(--border-strong);
}

.info-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.info-card h4 {
  font-family: var(--font-body);
  font-size: 0.86rem;
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  margin-bottom: 0.12rem;
}

.info-card p,
.info-card a {
  font-size: 0.8rem;
  color: var(--text-2);
  line-height: 1.45;
  word-break: break-word;
}

.info-card a:hover {
  color: var(--accent);
}

[data-theme='light'] .info-card a:hover {
  color: var(--red);
}

.contact-form-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.form-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.6rem;
  flex-wrap: wrap;
}

.form-head h3 {
  font-family: var(--font-body);
  font-size: 1.15rem;
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  margin-top: 0.25rem;
  line-height: 1.3;
}

.draft-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  text-transform: none;
  letter-spacing: 0.01em;
  font-size: 0.64rem;
}

.contact-form-wrapper > p {
  color: var(--text-2);
  font-size: 0.86rem;
  line-height: 1.6;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin-top: 0.35rem;
}

.contact-form textarea {
  min-height: 112px;
}

.draft-note {
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.03em;
  color: var(--text-3);
  text-align: center;
}

/* Map */
.map-section {
  margin-top: clamp(1.75rem, 4vw, 3rem);
}

.map-title {
  font-size: clamp(1.6rem, 4.5vw, 2.1rem);
  line-height: 0.95;
  margin-bottom: 0.6rem;
}

.card.map-card {
  padding: 0.4rem;
  overflow: hidden;
}

.map-card iframe {
  border-radius: var(--radius-sm);
  width: 100%;
  min-height: 280px;
  filter: grayscale(0.15);
}

/* Social */
.social-section {
  margin-top: clamp(1.75rem, 4vw, 3rem);
}

.social-card {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.95rem;
}

.social-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.social-card h4 {
  font-family: var(--font-body);
  font-size: 0.94rem;
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  margin-bottom: 0.1rem;
}

.social-card span {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: var(--text-3);
}

.social-arrow {
  margin-left: auto;
  color: var(--text-3);
  transition: transform 0.25s var(--ease), color 0.25s;
  flex-shrink: 0;
}

.social-card:hover .social-arrow {
  transform: translate(2px, -2px);
  color: var(--text);
}

@media (min-width: 640px) {
  .social-card {
    grid-column: span 3;
  }
  .map-card iframe {
    min-height: 340px;
  }
}

@media (min-width: 960px) {
  .bento.kontak-bento,
  .bento.social-grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .contact-info {
    grid-column: span 5;
  }
  .contact-form-wrapper {
    grid-column: span 7;
    padding: clamp(1.4rem, 2.5vw, 2rem);
  }
  .contact-form-wrapper .contact-form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.85rem;
  }
  .contact-form-wrapper .contact-form .field:nth-of-type(3),
  .contact-form-wrapper .contact-form .field:nth-of-type(4),
  .contact-form-wrapper .contact-form .btn,
  .contact-form-wrapper .contact-form .draft-note {
    grid-column: 1 / -1;
  }
  .social-card {
    grid-column: span 6;
    padding: 1.25rem;
  }
  .map-card iframe {
    min-height: 400px;
  }
}
</style>
