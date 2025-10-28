<template>
  <div class="contact-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">
          Contáctanos
        </h1>
        <p class="hero-subtitle">
          ¿Tienes alguna pregunta? Nos encantaría escucharte
        </p>
      </div>
    </section>

    <!-- Contact Content -->
    <div class="contact-container">
      <!-- Contact Form -->
      <div class="form-section">
        <div class="contact-form-card">
          <div class="card-header">
            <span class="card-icon">📧</span>
            <h2>Envíanos un Mensaje</h2>
          </div>
          <form @submit.prevent="submitForm" class="contact-form">
            <div class="form-row">
              <div class="form-group">
                <label for="name">Nombre completo *</label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  class="form-input"
                  :class="{ 'error': nameError }"
                  required
                />
                <span v-if="nameError" class="error-text">{{ nameError }}</span>
              </div>
              <div class="form-group">
                <label for="email">Correo electrónico *</label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  class="form-input"
                  :class="{ 'error': emailError }"
                  required
                />
                <span v-if="emailError" class="error-text">{{ emailError }}</span>
              </div>
            </div>
            <div class="form-group">
              <label for="subject">Asunto *</label>
              <input
                id="subject"
                v-model="form.subject"
                type="text"
                class="form-input"
                :class="{ 'error': subjectError }"
                required
              />
              <span v-if="subjectError" class="error-text">{{ subjectError }}</span>
            </div>
            <div class="form-group">
              <label for="message">Mensaje *</label>
              <textarea
                id="message"
                v-model="form.message"
                class="form-textarea"
                :class="{ 'error': messageError }"
                rows="5"
                required
              ></textarea>
              <span v-if="messageError" class="error-text">{{ messageError }}</span>
            </div>
            <div class="form-actions">
              <button
                type="submit"
                :disabled="submitting"
                class="submit-btn"
              >
                {{ submitting ? 'Enviando...' : 'Enviar Mensaje' }}
              </button>
            </div>
          </form>

          <!-- Success/Error Messages -->
          <div v-if="alertMessage" :class="['alert', `alert-${alertType}`]">
            <p>{{ alertMessage }}</p>
            <button @click="alertMessage = ''" class="alert-close">×</button>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="sidebar-section">
        <!-- Contact Info Card -->
        <div class="info-card">
          <div class="card-header">
            <span class="card-icon">ℹ️</span>
            <h2>Información</h2>
          </div>
          <div class="info-list">
            <div v-for="info in contactInfo" :key="info.title" class="info-item">
              <span class="info-icon">{{ info.icon }}</span>
              <div class="info-content">
                <strong>{{ info.title }}</strong>
                <p>{{ info.value }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Social Links Card -->
        <div class="social-card">
          <div class="card-header">
            <span class="card-icon">📱</span>
            <h2>Síguenos</h2>
          </div>
          <div class="social-links">
            <a
              v-for="social in socialMedia"
              :key="social.name"
              :href="social.url"
              target="_blank"
              class="social-link"
              :style="{ backgroundColor: social.color }"
              :title="social.name"
            >
              {{ social.icon }}
            </a>
          </div>
        </div>

        <!-- FAQ Card -->
        <div class="faq-card">
          <div class="card-header">
            <span class="card-icon">❓</span>
            <h2>Preguntas Frecuentes</h2>
          </div>
          <div class="faq-list">
            <div v-for="faq in faqs" :key="faq.question" class="faq-item">
              <button 
                @click="toggleFaq(faq.question)"
                class="faq-question"
                :class="{ 'active': activeFaq === faq.question }"
              >
                {{ faq.question }}
                <span class="faq-toggle">{{ activeFaq === faq.question ? '−' : '+' }}</span>
              </button>
              <div 
                v-show="activeFaq === faq.question"
                class="faq-answer"
              >
                <p>{{ faq.answer }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const submitting = ref(false)
const alertMessage = ref('')
const alertType = ref<'success' | 'error' | 'warning' | 'info'>('success')
const activeFaq = ref('')

// Form validation errors
const nameError = computed(() => {
  if (!form.name || form.name === '') return ''
  return form.name.length < 2 ? 'El nombre debe tener al menos 2 caracteres' : ''
})

const emailError = computed(() => {
  if (!form.email || form.email === '') return ''
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return !emailRegex.test(form.email) ? 'Por favor ingresa un email válido' : ''
})

const subjectError = computed(() => {
  if (!form.subject || form.subject === '') return ''
  return form.subject.length < 5 ? 'El asunto debe tener al menos 5 caracteres' : ''
})

const messageError = computed(() => {
  if (!form.message || form.message === '') return ''
  return form.message.length < 10 ? 'El mensaje debe tener al menos 10 caracteres' : ''
})

const isFormValid = computed(() => {
  return form.name.length >= 2 &&
         /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
         form.subject.length >= 5 &&
         form.message.length >= 10
})

const contactInfo = [
  {
    title: 'Dirección',
    value: 'Madrid, España',
    icon: '📍',
    color: '#ff6b6b'
  },
  {
    title: 'Teléfono',
    value: '+34 123 456 789',
    icon: '📞',
    color: '#4ecdc4'
  },
  {
    title: 'Email',
    value: 'contacto@pokemon.app',
    icon: '📧',
    color: '#45b7d1'
  },
  {
    title: 'Horario',
    value: 'Lun - Vie: 9:00 - 18:00',
    icon: '⏰',
    color: '#96ceb4'
  }
]

const socialMedia = [
  {
    name: 'Twitter',
    url: 'https://twitter.com',
    icon: '🐦',
    color: '#1da1f2'
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com',
    icon: '💼',
    color: '#0077b5'
  },
  {
    name: 'GitHub',
    url: 'https://github.com',
    icon: '🐙',
    color: '#333'
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com',
    icon: '📸',
    color: '#e4405f'
  }
]

const faqs = [
  {
    question: '¿Qué es esta aplicación de Pokemon?',
    answer: 'Es una aplicación web desarrollada con Nuxt.js que consume la API de Pokemon para mostrar información detallada sobre diferentes Pokemon, incluyendo estadísticas, habilidades y evoluciones.'
  },
  {
    question: '¿De dónde viene la información de los Pokemon?',
    answer: 'Toda la información proviene de la PokéAPI, una API RESTful gratuita que contiene datos completos sobre el universo Pokemon.'
  },
  {
    question: '¿Puedo usar esta aplicación comercialmente?',
    answer: 'Esta es una aplicación de demostración con fines educativos. Para uso comercial, consulta los términos de la PokéAPI y las licencias correspondientes.'
  },
  {
    question: '¿Qué tecnologías se usaron?',
    answer: 'La aplicación está construida con Nuxt.js 3, Vue 3, TypeScript, y utiliza rendering del lado del servidor (SSR) para mejor SEO y performance.'
  }
]

const toggleFaq = (question: string) => {
  activeFaq.value = activeFaq.value === question ? '' : question
}

const submitForm = async () => {
  if (!isFormValid.value) {
    alertMessage.value = 'Por favor completa todos los campos correctamente'
    alertType.value = 'error'
    return
  }

  submitting.value = true
  
  try {
    // Simular envío de formulario
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    alertMessage.value = '¡Mensaje enviado correctamente! Te contactaremos pronto.'
    alertType.value = 'success'
    
    // Limpiar formulario
    Object.keys(form).forEach(key => {
      form[key as keyof typeof form] = ''
    })
  } catch (error) {
    alertMessage.value = 'Error al enviar el mensaje. Por favor, inténtalo de nuevo.'
    alertType.value = 'error'
  } finally {
    submitting.value = false
  }
}

const closeAlert = () => {
  alertMessage.value = ''
}

// SEO
useHead({
  title: 'Contacto - Pokédex',
  meta: [
    { name: 'description', content: 'Contáctanos para cualquier pregunta o comentario sobre nuestra aplicación Pokédex. Estamos aquí para ayudarte.' }
  ]
})
</script>

<style scoped>
.contact-page {
  min-height: 100vh;
}

.hero-section {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  padding: 4rem 2rem;
  margin: -2rem -2rem 2rem -2rem;
  border-radius: 0 0 16px 16px;
  color: white;
  text-align: center;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.5rem;
  opacity: 0.9;
  margin: 0;
}

.contact-container {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  padding: 2rem 0;
}

/* Form Section */
.form-section {
  min-height: 100%;
}

.contact-form-card,
.info-card,
.social-card,
.faq-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-bottom: 2rem;
  transition: all 0.3s ease;
}

.contact-form-card:hover,
.info-card:hover,
.social-card:hover,
.faq-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 2rem 2rem 1rem;
  border-bottom: 1px solid #e9ecef;
}

.card-icon {
  font-size: 2rem;
}

.card-header h2 {
  margin: 0;
  color: #2c3e50;
}

.contact-form {
  padding: 2rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #2c3e50;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 0.875rem 1rem;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: #4facfe;
  box-shadow: 0 0 0 3px rgba(79, 172, 254, 0.1);
}

.form-input.error,
.form-textarea.error {
  border-color: #dc3545;
}

.error-text {
  display: block;
  color: #dc3545;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.form-actions {
  text-align: center;
  margin-top: 2rem;
}

.submit-btn {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 200px;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

/* Alert Messages */
.alert {
  padding: 1rem;
  border-radius: 8px;
  margin-top: 1rem;
  position: relative;
}

.alert-success {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.alert-error {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.alert p {
  margin: 0;
}

.alert-close {
  position: absolute;
  top: 0.5rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: inherit;
}

/* Sidebar */
.sidebar-section {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.info-card {
  background: linear-gradient(45deg, #ffecd2 0%, #fcb69f 100%);
}

.social-card {
  background: linear-gradient(45deg, #a8edea 0%, #fed6e3 100%);
}

.faq-card {
  background: linear-gradient(45deg, #d299c2 0%, #fef9d7 100%);
}

/* Info List */
.info-list {
  padding: 2rem;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 8px;
}

.info-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.info-content strong {
  display: block;
  color: #2c3e50;
  margin-bottom: 0.25rem;
}

.info-content p {
  margin: 0;
  color: #6c757d;
}

/* Social Links */
.social-links {
  padding: 2rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  color: white;
  text-decoration: none;
  font-size: 1.5rem;
  transition: all 0.3s ease;
}

.social-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

/* FAQ */
.faq-list {
  padding: 2rem;
}

.faq-item {
  margin-bottom: 1rem;
  border-radius: 8px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.3);
}

.faq-question {
  width: 100%;
  padding: 1rem;
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  color: #2c3e50;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background-color 0.3s ease;
}

.faq-question:hover,
.faq-question.active {
  background: rgba(255, 255, 255, 0.5);
}

.faq-toggle {
  font-size: 1.5rem;
  font-weight: bold;
}

.faq-answer {
  padding: 0 1rem 1rem;
  animation: fadeIn 0.3s ease;
}

.faq-answer p {
  margin: 0;
  color: #6c757d;
  line-height: 1.6;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Responsive Design */
@media (max-width: 1024px) {
  .contact-container {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding: 2rem 1rem;
    margin: -1rem -1rem 2rem -1rem;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-subtitle {
    font-size: 1.25rem;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .card-header,
  .contact-form,
  .info-list,
  .social-links,
  .faq-list {
    padding: 1.5rem;
  }
  
  .submit-btn {
    width: 100%;
    min-width: auto;
  }
}

@media (max-width: 480px) {
  .contact-container {
    gap: 1rem;
  }
  
  .card-header,
  .contact-form,
  .info-list,
  .social-links,
  .faq-list {
    padding: 1rem;
  }
  
  .social-links {
    gap: 0.5rem;
  }
  
  .social-link {
    width: 40px;
    height: 40px;
    font-size: 1.25rem;
  }
}
</style>