<template>
  <teleport to="body">
    <transition name="toast">
      <div v-if="visible" class="toast-overlay">
        <div class="toast-container" role="status" aria-live="polite">
          <div v-if="loading" class="toast-spinner">
            <div class="spinner"></div>
          </div>
          <div v-else class="toast-icon" :class="type">
            <svg v-if="type === 'success'" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            <svg v-else width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
          </div>
          <h4>{{ loading ? 'Mengirim ke WhatsApp...' : title }}</h4>
          <p>{{ message }}</p>
          <div v-if="loading" class="toast-progress">
            <div class="progress-bar"></div>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script>
export default {
  name: 'AppToast',
  props: {
    visible: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    title: { type: String, default: '' },
    message: { type: String, default: '' },
    type: { type: String, default: 'success' }
  }
}
</script>

<style scoped>
.toast-overlay {
  position: fixed;
  inset: 0;
  background: var(--overlay);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 16px;
}

.toast-container {
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 28px 24px;
  text-align: center;
  box-shadow: var(--shadow-3);
  max-width: 340px;
  width: 100%;
}

.toast-spinner {
  margin: 0 auto 16px;
}

.spinner {
  width: 44px;
  height: 44px;
  border: 4px solid var(--surface-3);
  border-top-color: var(--whatsapp);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto;
}

.toast-icon {
  width: 50px;
  height: 50px;
  border-radius: var(--radius-card);
  display: grid;
  place-items: center;
  margin: 0 auto 14px;
}

.toast-icon.success {
  background: rgba(22, 163, 74, 0.14);
  color: #4ade80;
}

.toast-icon.error {
  background: rgba(218, 56, 43, 0.14);
  color: #ff7a6e;
}

.toast-container h4 {
  font-family: var(--font-body);
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  text-transform: none;
  margin-bottom: 0.35rem;
}

.toast-container p {
  color: var(--text-2);
  font-size: 0.85rem;
  line-height: 1.6;
}

.toast-progress {
  margin-top: 16px;
  height: 4px;
  background: var(--surface-3);
  border-radius: 2px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: var(--whatsapp);
  border-radius: 2px;
  animation: progress 2s ease-in-out;
}

@keyframes progress {
  0% { width: 0%; }
  50% { width: 70%; }
  100% { width: 100%; }
}

/* Transition */
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.28s ease;
}

.toast-enter-active .toast-container,
.toast-leave-active .toast-container {
  transition: transform 0.28s var(--ease), opacity 0.28s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
}

.toast-enter-from .toast-container {
  transform: scale(0.9) translateY(10px);
  opacity: 0;
}

.toast-leave-to .toast-container {
  transform: scale(0.95) translateY(6px);
  opacity: 0;
}
</style>
