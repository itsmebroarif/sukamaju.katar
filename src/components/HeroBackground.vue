<template>
  <div class="hero-bg" aria-hidden="true"></div>
</template>

<script>
export default {
  name: 'HeroBackground'
}
</script>

<style scoped>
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
</style>
