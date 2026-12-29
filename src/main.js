import { createApp } from 'vue'
import App from './App.vue'
import './registerServiceWorker'
import router from './router'
import store from './store'
import './assets/styles/global.css'
import gsap from 'gsap'
import i18n from './i18n'

const app = createApp(App)
app.use(store)
app.use(router)
app.use(i18n)

/* Reveal saat elemen masuk viewport */
app.directive('reveal', {
  mounted(el, binding) {
    const delay = binding.value || 0
    gsap.set(el, { opacity: 0, y: 26 })
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(el, { opacity: 1, y: 0, duration: 0.65, delay: delay * 0.08, ease: 'power2.out' })
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    )
    observer.observe(el)
  }
})

/* Ripple Material Design untuk tombol & kartu interaktif */
app.directive('ripple', {
  mounted(el) {
    el.classList.add('ripple-host')
    el.addEventListener('pointerdown', (e) => {
      const rect = el.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height) * 1.1
      const span = document.createElement('span')
      span.className = 'ripple'
      span.style.width = span.style.height = `${size}px`
      span.style.left = `${e.clientX - rect.left - size / 2}px`
      span.style.top = `${e.clientY - rect.top - size / 2}px`
      el.appendChild(span)
      span.addEventListener('animationend', () => span.remove())
    })
  }
})

app.mount('#app')
