import './style.css'
import Lenis from 'lenis'
import { gsap } from 'gsap'

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// Scroll Reveal Animation
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
}

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target) // Only animate once
    }
  })
}, observerOptions)

document.querySelectorAll('[data-scroll]').forEach(el => {
  observer.observe(el)
})

// Parallax Effect for Hero
const heroBg = document.querySelector('.hero-bg img')
if (heroBg) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY
    if (scrollY < window.innerHeight) {
      gsap.to(heroBg, {
        y: scrollY * 0.5,
        ease: 'none',
        duration: 0
      })
    }
  })
}

// Header Scroll Effect
const header = document.querySelector('header')
let lastScroll = 0

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY

  if (currentScroll > 100) {
    header.classList.add('scrolled')
  } else {
    header.classList.remove('scrolled')
  }

  lastScroll = currentScroll
})

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute('href'))
    if (target) {
      lenis.scrollTo(target, {
        offset: -100,
        duration: 1.5
      })
    }
  })
})

// Google Sheets Form Integration
// IMPORTANT: Replace this URL with your deployed Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwpg-ipuB8Vcteozu-yLUunxcd175Rh5OmIGHZMatCrXO3BO7HXgzYvAHzQ0FRwPUr-/exec'

const contactForm = document.getElementById('contactForm')
const submitBtn = document.getElementById('submitBtn')
const formMessage = document.getElementById('formMessage')

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault()

    // Get form data
    const formData = new FormData(contactForm)
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      company: formData.get('company') || 'N/A',
      budget: formData.get('budget') || 'Not specified',
      service: formData.get('service'),
      message: formData.get('message'),
      timestamp: new Date().toISOString()
    }

    // Show loading state
    submitBtn.disabled = true
    submitBtn.querySelector('.btn-text').style.display = 'none'
    submitBtn.querySelector('.btn-loading').style.display = 'inline'
    formMessage.style.display = 'none'

    try {
      // Send to Google Sheets
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Important for Google Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      })

      // Show success message
      formMessage.textContent = 'Thank you! We\'ll get back to you within 24 hours.'
      formMessage.className = 'form-message success'
      formMessage.style.display = 'block'

      // Reset form
      contactForm.reset()

      // Track submission (optional - you can add analytics here)
      console.log('Form submitted successfully:', data)

    } catch (error) {
      console.error('Form submission error:', error)
      formMessage.textContent = 'Something went wrong. Please try again or email us directly.'
      formMessage.className = 'form-message error'
      formMessage.style.display = 'block'
    } finally {
      // Reset button state
      submitBtn.disabled = false
      submitBtn.querySelector('.btn-text').style.display = 'inline'
      submitBtn.querySelector('.btn-loading').style.display = 'none'
    }
  })
}

console.log('AP Devotion - Custom Software Development')
