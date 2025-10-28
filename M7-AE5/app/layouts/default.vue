<template>
  <div class="app-layout">
    <!-- Navigation Header -->
    <header class="nav-header">
      <nav class="navbar">
        <div class="nav-brand">
          <NuxtLink to="/" class="brand-link">
            🎯 Pokédex
          </NuxtLink>
        </div>
        
        <!-- Desktop Navigation -->
        <div class="nav-menu desktop-menu">
          <NuxtLink 
            v-for="item in navigationItems"
            :key="item.title"
            :to="item.to"
            class="nav-link"
          >
            {{ item.icon }} {{ item.title }}
          </NuxtLink>
        </div>

        <!-- Mobile Menu Toggle -->
        <button @click="toggleMobileMenu" class="mobile-toggle">
          ☰
        </button>
      </nav>

      <!-- Mobile Navigation -->
      <div v-if="mobileMenuOpen" class="mobile-menu">
        <NuxtLink 
          v-for="item in navigationItems"
          :key="item.title"
          :to="item.to"
          @click="mobileMenuOpen = false"
          class="mobile-nav-link"
        >
          {{ item.icon }} {{ item.title }}
        </NuxtLink>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-content">
        <p>© {{ currentYear }} Pokédx App. Datos de <a href="https://pokeapi.co/" target="_blank">PokéAPI</a></p>
        <p>Hecho con ❤️ usando Nuxt.js</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const mobileMenuOpen = ref(false)

// Navigation items
const navigationItems = [
  {
    title: 'Inicio',
    to: '/',
    icon: '🏠'
  },
  {
    title: 'Acerca de',
    to: '/about',
    icon: 'ℹ️'
  },
  {
    title: 'Contacto',
    to: '/contact',
    icon: '📧'
  }
]

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

// Current year for footer
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: 'Arial', sans-serif;
}

/* Navigation Header */
.nav-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.nav-brand .brand-link {
  font-size: 1.8rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
  transition: opacity 0.3s ease;
}

.nav-brand .brand-link:hover {
  opacity: 0.8;
}

.desktop-menu {
  display: flex;
  gap: 2rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: all 0.3s ease;
  font-weight: 500;
}

.nav-link:hover,
.nav-link.router-link-active {
  background-color: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.mobile-toggle {
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
}

.mobile-menu {
  display: none;
  background-color: rgba(0, 0, 0, 0.1);
  padding: 1rem 2rem;
  flex-direction: column;
  gap: 0.5rem;
}

.mobile-nav-link {
  color: white;
  text-decoration: none;
  padding: 0.75rem 1rem;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.mobile-nav-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

/* Main Content */
.main-content {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

/* Footer */
.footer {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  text-align: center;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
}

.footer-content p {
  margin: 0.5rem 0;
}

.footer-content a {
  color: white;
  text-decoration: underline;
}

.footer-content a:hover {
  opacity: 0.8;
}

/* Responsive Design */
@media (max-width: 768px) {
  .navbar {
    padding: 1rem;
  }
  
  .desktop-menu {
    display: none;
  }
  
  .mobile-toggle {
    display: block;
  }
  
  .mobile-menu {
    display: flex;
  }
  
  .main-content {
    padding: 1rem;
  }
  
  .nav-brand .brand-link {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .navbar {
    padding: 0.75rem;
  }
  
  .main-content {
    padding: 0.5rem;
  }
  
  .footer {
    padding: 1.5rem;
  }
}
</style>