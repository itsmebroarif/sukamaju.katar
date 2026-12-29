<template>
  <teleport to="body">
    <transition name="modal">
      <div v-if="modelValue" class="modal-overlay" @click.self="cancel">
        <div class="modal-container" role="dialog" aria-modal="true" :aria-label="title">
          <div class="modal-header">
            <div class="modal-icon" :style="{ background: iconBg }">
              <slot name="icon">
                <svg v-if="type === 'confirm'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                <svg v-else-if="type === 'success'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16A34A" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563EB" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              </slot>
            </div>
            <h3>{{ title }}</h3>
            <p>{{ message }}</p>
          </div>
          <div v-if="$slots.body" class="modal-body">
            <slot name="body" />
          </div>
          <div class="modal-actions">
            <button v-if="showCancel" type="button" class="btn btn-secondary" @click="cancel">
              {{ cancelText }}
            </button>
            <button type="button" class="btn" :class="confirmClass" @click="confirm">
              {{ confirmText }}
            </button>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script>
export default {
  name: 'AppModal',
  props: {
    modelValue: { type: Boolean, default: false },
    title: { type: String, default: 'Konfirmasi' },
    message: { type: String, default: '' },
    type: { type: String, default: 'confirm' },
    confirmText: { type: String, default: 'Ya, Lanjutkan' },
    cancelText: { type: String, default: 'Batal' },
    showCancel: { type: Boolean, default: true }
  },
  emits: ['update:modelValue', 'confirm', 'cancel'],
  computed: {
    iconBg() {
      if (this.type === 'confirm') return 'rgba(245, 158, 11, 0.14)'
      if (this.type === 'success') return 'rgba(22, 163, 74, 0.14)'
      return 'rgba(37, 99, 235, 0.14)'
    },
    confirmClass() {
      return 'btn-primary'
    }
  },
  methods: {
    confirm() {
      this.$emit('confirm')
      this.$emit('update:modelValue', false)
    },
    cancel() {
      this.$emit('cancel')
      this.$emit('update:modelValue', false)
    }
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: var(--overlay);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 16px;
}

.modal-container {
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  width: 100%;
  max-width: 400px;
  box-shadow: var(--shadow-3);
  overflow: hidden;
}

.modal-header {
  padding: 24px 22px 0;
  text-align: center;
}

.modal-icon {
  width: 50px;
  height: 50px;
  border-radius: var(--radius-card);
  display: grid;
  place-items: center;
  margin: 0 auto 14px;
}

.modal-header h3 {
  font-family: var(--font-body);
  font-size: 1.12rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  text-transform: none;
  line-height: 1.3;
  margin-bottom: 0.4rem;
}

.modal-header p {
  color: var(--text-2);
  font-size: 0.86rem;
  line-height: 1.6;
}

.modal-body {
  padding: 0 22px;
}

.modal-actions {
  display: flex;
  gap: 0.5rem;
  padding: 20px 22px 22px;
  justify-content: flex-end;
}

.modal-actions .btn {
  flex: 1;
}

/* Transition */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.22s ease;
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: transform 0.25s var(--ease), opacity 0.25s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-container {
  transform: scale(0.94) translateY(14px);
  opacity: 0;
}

.modal-leave-to .modal-container {
  transform: scale(0.97) translateY(8px);
  opacity: 0;
}
</style>
