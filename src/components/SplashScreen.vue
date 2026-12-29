<template>
  <div class="splash" :class="{ 'is-leaving': leaving }" aria-hidden="true" @click="skip">
    <div class="splash-grid"></div>

    <div class="splash-top">
      <span class="splash-brand">
        <span class="splash-mark">SM</span>
        SUKAMAJU HUB
      </span>
      <span class="splash-kicker">KARANG TARUNA — 2026</span>
      <span class="splash-loc">CILODONG, DEPOK · ID</span>
    </div>

    <div class="splash-main">
      <div class="splash-title">
        <span class="splash-line"><span>SUKAMAJU</span></span>
        <span class="splash-line splash-line--outline"><span>HUB</span></span>
        <span class="splash-sub">KARANG TARUNA KELURAHAN CILODONG</span>
      </div>
      <div class="splash-stage">
        <img src="/logo.png" alt="" class="splash-logo" />
      </div>
    </div>

    <div class="splash-bottom">
      <span class="splash-status">
        <span class="splash-dot"></span>
        MEMUAT KOMUNITAS
      </span>
      <span class="splash-count">{{ displayCount }}<em>%</em></span>
    </div>
    <div class="splash-progress">
      <span :style="{ transform: `scaleX(${count / 100})` }"></span>
    </div>
    <div class="splash-ticker">
      <div class="splash-ticker-track">
        <div class="splash-ticker-group">
          <span v-for="n in 2" :key="n">GOTONG ROYONG ✦ KREATIF ✦ BERDAYA ✦ KOLABORATIF ✦ INSPIRATIF ✦</span>
        </div>
        <div class="splash-ticker-group">
          <span v-for="n in 2" :key="'b' + n">GOTONG ROYONG ✦ KREATIF ✦ BERDAYA ✦ KOLABORATIF ✦ INSPIRATIF ✦</span>
        </div>
      </div>
    </div>

    <div class="splash-blinds">
      <i v-for="n in 5" :key="n"></i>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const emit = defineEmits(['done'])

const count = ref(0)
const leaving = ref(false)
const displayCount = computed(() => String(count.value).padStart(3, '0'))

let rafId = null
let startTime = 0
let leaveTimer = null
let doneTimer = null
const DURATION = 1500

function finish() {
  count.value = 100
}

function tick(now) {
  if (!startTime) startTime = now
  const elapsed = now - startTime
  const p = Math.min(1, elapsed / DURATION)
  const eased = 1 - Math.pow(1 - p, 2)
  count.value = Math.round(eased * 100)
  if (p < 1) {
    rafId = requestAnimationFrame(tick)
  } else {
    finish()
    leaveTimer = setTimeout(leave, 140)
  }
}

function leave() {
  if (leaving.value) return
  cancelAnimationFrame(rafId)
  leaving.value = true
  doneTimer = setTimeout(() => {
    emit('done')
  }, 640)
}

function skip() {
  finish()
  leave()
}

onMounted(() => {
  document.documentElement.classList.add('splash-lock')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    finish()
    leaveTimer = setTimeout(leave, 80)
  } else {
    rafId = requestAnimationFrame(tick)
  }
})

onUnmounted(() => {
  cancelAnimationFrame(rafId)
  clearTimeout(leaveTimer)
  clearTimeout(doneTimer)
  document.documentElement.classList.remove('splash-lock')
})
</script>

<style scoped>
.splash {
  position: fixed;
  inset: 0;
  z-index: 2600;
  display: flex;
  flex-direction: column;
  padding: clamp(0.95rem, 2.8vw, 2rem);
  background: #ffe600;
  color: #14130f;
  overflow: hidden;
  isolation: isolate;
  cursor: pointer;
  user-select: none;
}

.splash-grid {
  position: absolute;
  inset: 0;
  z-index: -2;
  background-image:
    linear-gradient(rgba(20, 19, 15, 0.09) 1px, transparent 1px),
    linear-gradient(90deg, rgba(20, 19, 15, 0.09) 1px, transparent 1px);
  background-size: 48px 48px;
  -webkit-mask-image: radial-gradient(at 40% 45%, #000 20%, transparent 82%);
  mask-image: radial-gradient(at 40% 45%, #000 20%, transparent 82%);
}

.splash::before {
  content: '';
  position: absolute;
  top: -14vw;
  right: -12vw;
  width: 62vw;
  height: 62vw;
  max-width: 560px;
  max-height: 560px;
  border-radius: 50%;
  background: #da382b;
  opacity: 0.94;
  z-index: -1;
  animation: blobIn 0.9s cubic-bezier(0.2, 0.75, 0.2, 1) both;
}

.splash::after {
  content: '';
  position: absolute;
  bottom: -18vw;
  left: -10vw;
  width: 46vw;
  height: 46vw;
  max-width: 420px;
  max-height: 420px;
  border: 2px solid #14130f;
  border-radius: 50%;
  opacity: 0.32;
  z-index: -1;
}

.splash-top {
  position: relative;
  z-index: 4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding-bottom: 0.65rem;
  border-bottom: 2px solid #14130f;
  font-family: var(--font-mono);
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  animation: fadeIn 0.5s ease both;
}

.splash-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
}

.splash-mark {
  display: inline-grid;
  place-items: center;
  padding: 0.2rem 0.4rem;
  background: #14130f;
  color: #ffe600;
  border-radius: 3px;
  font-size: 0.7rem;
  line-height: 1;
  letter-spacing: -0.04em;
  transform: rotate(-4deg);
}

.splash-loc {
  display: none;
}

.splash-main {
  position: relative;
  z-index: 2;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.splash-title {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  font-family: var(--font-display);
  font-size: clamp(3.4rem, 18vw, 9.5rem);
  line-height: 0.82;
  text-transform: uppercase;
  letter-spacing: 0.004em;
}

.splash-line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.04em;
  margin-bottom: -0.04em;
}

.splash-line > span {
  display: block;
  transform: translateY(112%) skew(-8deg);
  animation: lineIn 0.8s cubic-bezier(0.2, 0.75, 0.2, 1) both;
}

.splash-line:nth-child(2) > span {
  animation-delay: 0.12s;
}

.splash-line--outline > span {
  color: transparent;
  -webkit-text-stroke: 1.8px #14130f;
}

.splash-sub {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: clamp(0.56rem, 1.7vw, 0.8rem);
  letter-spacing: 0.12em;
  line-height: 1.2;
  margin-top: clamp(0.9rem, 2.6vh, 1.8rem);
  animation: fadeIn 0.7s ease both 0.45s;
  white-space: nowrap;
}

.splash-stage {
  position: absolute;
  right: -0.4rem;
  bottom: 0.2rem;
  width: min(34vw, 150px);
  aspect-ratio: 1;
  padding: 0.3rem;
  background: rgba(20, 19, 15, 0.06);
  border: 2px solid #14130f;
  box-shadow: 6px 6px 0 #14130f;
  transform: rotate(2deg);
  animation: stageIn 0.8s cubic-bezier(0.2, 0.75, 0.2, 1) both 0.25s;
}

.splash-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 4px;
}

.splash-bottom {
  position: relative;
  z-index: 4;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.55rem;
  border-top: 2px solid #14130f;
}

.splash-status {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-mono);
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.splash-dot {
  width: 8px;
  height: 8px;
  background: #14130f;
  animation: blink 0.6s steps(2, jump-none) infinite;
}

.splash-count {
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 7vw, 4.6rem);
  line-height: 0.78;
  letter-spacing: 0.02em;
}

.splash-count em {
  font-family: var(--font-mono);
  font-size: 0.32em;
  font-style: normal;
  font-weight: 700;
  margin-left: 0.1em;
}

.splash-progress {
  position: relative;
  z-index: 4;
  height: 10px;
  margin-top: 0.55rem;
  border: 2px solid #14130f;
  background: rgba(20, 19, 15, 0.12);
}

.splash-progress span {
  display: block;
  height: 100%;
  background: #14130f;
  transform-origin: 0 50%;
  transition: transform 0.12s linear;
}

.splash-ticker {
  position: relative;
  z-index: 4;
  margin-top: 0.55rem;
  padding: 0.3rem 0;
  border-top: 2px solid #14130f;
  border-bottom: 2px solid #14130f;
  overflow: hidden;
  white-space: nowrap;
  font-family: var(--font-mono);
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.14em;
}

.splash-ticker-track {
  display: flex;
  width: max-content;
  animation: marquee 14s linear infinite;
}

.splash-ticker-group {
  display: flex;
  flex-shrink: 0;
}

.splash-ticker-group span {
  padding-right: 1.6rem;
}

/* Blinds exit */
.splash-blinds {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  pointer-events: none;
}

.splash-blinds i {
  display: block;
  background: #14130f;
  transform: scaleY(0);
  transform-origin: bottom;
}

.splash-blinds i:nth-child(2) { background: #1e1a17; }
.splash-blinds i:nth-child(3) { background: #ffe600; }
.splash-blinds i:nth-child(4) { background: #da382b; }
.splash-blinds i:nth-child(5) { background: #14130f; }

.splash.is-leaving .splash-blinds i {
  animation: blindUp 0.56s cubic-bezier(0.75, 0, 0.2, 1) forwards;
}
.splash.is-leaving .splash-blinds i:nth-child(2) { animation-delay: 0.05s; }
.splash.is-leaving .splash-blinds i:nth-child(3) { animation-delay: 0.1s; }
.splash.is-leaving .splash-blinds i:nth-child(4) { animation-delay: 0.15s; }
.splash.is-leaving .splash-blinds i:nth-child(5) { animation-delay: 0.2s; }

.splash.is-leaving .splash-top,
.splash.is-leaving .splash-main,
.splash.is-leaving .splash-bottom,
.splash.is-leaving .splash-progress,
.splash.is-leaving .splash-ticker {
  opacity: 0;
  transform: translateY(-12%);
  transition: opacity 0.35s ease, transform 0.45s cubic-bezier(0.75, 0, 0.2, 1);
}

@keyframes lineIn {
  to { transform: translateY(0) skew(0); }
}
@keyframes stageIn {
  from { opacity: 0; transform: rotate(6deg) translateY(14px); }
  to { opacity: 1; transform: rotate(2deg) translateY(0); }
}
@keyframes blobIn {
  from { transform: scale(0.5); opacity: 0; }
  to { transform: scale(1); opacity: 0.94; }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes blink {
  50% { opacity: 0; }
}
@keyframes blindUp {
  to { transform: scaleY(1); }
}

@media (min-width: 720px) {
  .splash-loc { display: inline; }
  .splash-stage {
    position: relative;
    right: auto;
    bottom: auto;
    width: clamp(180px, 24vw, 300px);
    padding: 0.4rem;
    box-shadow: 9px 9px 0 #14130f;
    flex-shrink: 0;
  }
  .splash-title {
    font-size: clamp(4rem, 13vw, 11rem);
  }
  .splash-sub {
    font-size: clamp(0.66rem, 1.1vw, 0.84rem);
  }
  .splash-top { font-size: 0.66rem; padding-bottom: 0.85rem; }
  .splash-status { font-size: 0.68rem; }
  .splash-ticker { font-size: 0.64rem; padding: 0.34rem 0; }
}
</style>
