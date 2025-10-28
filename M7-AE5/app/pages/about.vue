<template>
  <div class="about-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">
          Acerca de Pokédex
        </h1>
        <p class="hero-subtitle">
          Tu guía completa del mundo Pokémon
        </p>
      </div>
    </section>

    <!-- Main Content -->
    <div class="content-section">
      <!-- Mission and Features Cards -->
      <div class="cards-grid">
        <!-- Mission Card -->
        <div class="content-card">
          <div class="card-header">
            <span class="card-icon">🎯</span>
            <h2>Nuestra Misión</h2>
          </div>
          <div class="card-content">
            <p class="highlight-text">
              Crear la experiencia más completa e intuitiva para explorar el universo Pokémon.
            </p>
            <p>
              Nuestra aplicación está diseñada para entrenadores de todas las edades que buscan 
              información detallada y actualizada sobre sus Pokémon favoritos. Utilizamos las 
              últimas tecnologías web para ofrecer una experiencia rápida, responsive y visualmente atractiva.
            </p>
          </div>
        </div>

        <!-- Features Card -->
        <div class="content-card">
          <div class="card-header">
            <span class="card-icon">⭐</span>
            <h2>Características</h2>
          </div>
          <div class="card-content">
            <ul class="features-list">
              <li v-for="feature in features" :key="feature.title" class="feature-item">
                <span class="feature-icon">{{ feature.icon }}</span>
                <div class="feature-content">
                  <strong>{{ feature.title }}</strong>
                  <p>{{ feature.description }}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Technology Stack -->
      <div class="tech-section">
        <div class="tech-card">
          <div class="card-header">
            <span class="card-icon">💻</span>
            <h2>Tecnologías Utilizadas</h2>
          </div>
          <div class="tech-grid">
            <div v-for="tech in technologies" :key="tech.name" class="tech-item">
              <div class="tech-icon" :style="{ backgroundColor: tech.color }">
                {{ tech.icon }}
              </div>
              <h3>{{ tech.name }}</h3>
              <p>{{ tech.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Statistics -->
      <div class="stats-section">
        <div v-for="stat in statistics" :key="stat.title" class="stats-card">
          <div class="stat-icon">{{ stat.icon }}</div>
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-title">{{ stat.title }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Features data
const features = [
  {
    title: 'Galería Completa',
    description: 'Explora todos los Pokémon disponibles',
    icon: 'mdi-view-grid',
    color: 'primary'
  },
  {
    title: 'Información Detallada',
    description: 'Estadísticas, habilidades y tipos',
    icon: 'mdi-information-outline',
    color: 'secondary'
  },
  {
    title: 'Diseño Responsive',
    description: 'Optimizado para todos los dispositivos',
    icon: 'mdi-responsive',
    color: 'success'
  },
  {
    title: 'Búsqueda Rápida',
    description: 'Encuentra tu Pokémon favorito fácilmente',
    icon: 'mdi-magnify',
    color: 'warning'
  }
]


const technologies = [
  {
    name: 'Nuxt.js',
    description: 'Framework Vue.js para SSR',
    icon: 'mdi-nuxt',
    color: 'green'
  },
  {
    name: 'Vuetify',
    description: 'Librería de componentes UI',
    icon: 'mdi-vuetify',
    color: 'blue'
  },
  {
    name: 'TypeScript',
    description: 'JavaScript con tipos estáticos',
    icon: 'mdi-language-typescript',
    color: 'blue-darken-2'
  },
  {
    name: 'PokéAPI',
    description: 'API REST de Pokémon',
    icon: 'mdi-api',
    color: 'purple'
  }
]

// Statistics data
const statistics = [
  {
    title: 'Pokémon',
    value: '1000+',
    icon: 'mdi-pokeball',
    color: 'primary'
  },
  {
    title: 'Tipos',
    value: '18',
    icon: 'mdi-shape',
    color: 'secondary'
  },
  {
    title: 'Habilidades',
    value: '300+',
    icon: 'mdi-lightning-bolt',
    color: 'warning'
  },
  {
    title: 'Estadísticas',
    value: '6',
    icon: 'mdi-chart-bar',
    color: 'success'
  }
]


useHead({
  title: 'Acerca de - Pokédex',
  meta: [
    { name: 'description', content: 'Conoce más sobre nuestra aplicación Pokédex, las tecnologías utilizadas y nuestra misión de crear la mejor experiencia para explorar el mundo Pokémon.' }
  ]
})
</script>

<style scoped>
.about-page {
  min-height: 100vh;
}

.hero-section {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 50%, #ff9ff3 100%);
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

.content-section {
  padding: 2rem 0;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.content-card,
.tech-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  overflow: hidden;
}

.content-card:hover,
.tech-card:hover {
  transform: translateY(-4px);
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

.card-content {
  padding: 2rem;
}

.highlight-text {
  font-size: 1.25rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.features-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  border-radius: 8px;
  background: #f8f9fa;
  transition: background-color 0.3s ease;
}

.feature-item:hover {
  background: #e9ecef;
}

.feature-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.feature-content {
  flex: 1;
}

.feature-content strong {
  display: block;
  color: #2c3e50;
  margin-bottom: 0.25rem;
}

.feature-content p {
  margin: 0;
  color: #6c757d;
}

/* Technology Section */
.tech-section {
  margin-bottom: 3rem;
}

.tech-card {
  background: linear-gradient(45deg, #f8f9fa 0%, #e9ecef 100%);
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  padding: 2rem;
}

.tech-item {
  text-align: center;
}

.tech-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  font-size: 2rem;
  color: white;
}

.tech-item h3 {
  margin: 0 0 0.5rem;
  color: #2c3e50;
}

.tech-item p {
  margin: 0;
  color: #6c757d;
  font-size: 0.9rem;
}

/* Statistics Section */
.stats-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.stats-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.stats-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

.stat-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.stat-value {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.stat-title {
  font-size: 1.25rem;
  opacity: 0.9;
}

/* Responsive Design */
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
  
  .cards-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .tech-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1.5rem;
  }
  
  .stats-section {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
}

@media (max-width: 480px) {
  .card-header,
  .card-content {
    padding: 1.5rem;
  }
  
  .tech-grid {
    padding: 1.5rem;
  }
  
  .stats-card {
    padding: 1.5rem;
  }
  
  .stat-value {
    font-size: 2rem;
  }
}
</style>