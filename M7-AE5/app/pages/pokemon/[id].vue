<template>
  <div class="pokemon-detail-page">
    <!-- Back button -->
    <div class="back-button-container">
      <button @click="$router.back()" class="back-btn">
        <span class="back-icon">←</span>
        Volver a la galería
      </button>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="loading-container">
      <div class="loading-spinner"></div>
      <p>Cargando información del Pokémon...</p>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="error-container">
      <div class="error-alert">
        <h3>❌ Error</h3>
        <p>{{ error }}</p>
        <button @click="fetchPokemon" class="retry-btn">
          Intentar de nuevo
        </button>
      </div>
    </div>

    <!-- Pokemon details -->
    <div v-else-if="pokemon" class="pokemon-details">
      <!-- Hero section with Pokemon image -->
      <div class="pokemon-hero">
        <div class="hero-content">
          <div class="pokemon-image-section">
            <div class="pokemon-main-image">
              <img
                :src="getPokemonImageUrl(pokemon.id)"
                :alt="capitalize(pokemon.name)"
                @error="handleImageError"
              />
            </div>
          </div>
          
          <div class="pokemon-basic-info">
            <h1 class="pokemon-title">{{ capitalize(pokemon.name) }}</h1>
            <p class="pokemon-number">#{{ pokemon.id.toString().padStart(3, '0') }}</p>
            
            <div class="pokemon-types">
              <span
                v-for="type in pokemon.types"
                :key="type.type.name"
                :style="{ backgroundColor: getTypeColor(type.type.name) }"
                class="type-chip"
              >
                {{ capitalize(type.type.name) }}
              </span>
            </div>
            
            <div class="pokemon-physical-info">
              <div class="info-grid">
                <div class="info-card">
                  <div class="info-icon">📏</div>
                  <h4>Altura</h4>
                  <p class="info-value">{{ pokemon.height / 10 }} m</p>
                </div>
                <div class="info-card">
                  <div class="info-icon">⚖️</div>
                  <h4>Peso</h4>
                  <p class="info-value">{{ pokemon.weight / 10 }} kg</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats section -->
      <div class="pokemon-stats-section">
        <h2 class="section-title">📊 Estadísticas Base</h2>
        <div class="stats-container">
          <div
            v-for="stat in pokemon.stats"
            :key="stat.stat.name"
            class="stat-item"
          >
            <div class="stat-info">
              <span class="stat-name">{{ getStatName(stat.stat.name) }}</span>
              <span class="stat-value">{{ stat.base_stat }}</span>
            </div>
            <div class="stat-bar-container">
              <div 
                class="stat-bar"
                :style="{ 
                  width: (stat.base_stat / 200 * 100) + '%',
                  backgroundColor: getStatColor(stat.base_stat)
                }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Abilities section -->
      <div class="pokemon-abilities-section">
        <h2 class="section-title">⚡ Habilidades</h2>
        <div class="abilities-container">
          <div
            v-for="ability in pokemon.abilities"
            :key="ability.ability.name"
            class="ability-card"
          >
            <h3>{{ capitalize(ability.ability.name.replace('-', ' ')) }}</h3>
            <p v-if="ability.is_hidden" class="hidden-ability">Habilidad oculta</p>
          </div>
        </div>
      </div>

      <!-- Moves section (showing first 8) -->
      <div class="pokemon-moves-section">
        <h2 class="section-title">🥊 Movimientos Principales</h2>
        <div class="moves-container">
          <div
            v-for="move in pokemon.moves.slice(0, 8)"
            :key="move.move.name"
            class="move-chip"
          >
            {{ capitalize(move.move.name.replace('-', ' ')) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface PokemonType {
  slot: number
  type: {
    name: string
    url: string
  }
}

interface PokemonStat {
  base_stat: number
  effort: number
  stat: {
    name: string
    url: string
  }
}

interface PokemonAbility {
  ability: {
    name: string
    url: string
  }
  is_hidden: boolean
  slot: number
}

interface PokemonMove {
  move: {
    name: string
    url: string
  }
}

interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  types: PokemonType[]
  stats: PokemonStat[]
  abilities: PokemonAbility[]
  moves: PokemonMove[]
}

const route = useRoute()
const router = useRouter()

const pokemon = ref<Pokemon | null>(null)
const loading = ref(true)
const error = ref('')

const pokemonId = computed(() => {
  const id = route.params.id
  return Array.isArray(id) ? id[0] : id
})

const fetchPokemon = async () => {
  if (!pokemonId.value) return
  
  loading.value = true
  error.value = ''
  
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId.value}`)
    
    if (!response.ok) {
      throw new Error('Pokémon no encontrado')
    }
    
    const data = await response.json()
    pokemon.value = data
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Error desconocido'
  } finally {
    loading.value = false
  }
}

const getPokemonImageUrl = (id: number): string => {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}

const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

const getTypeColor = (type: string): string => {
  const typeColors: { [key: string]: string } = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC'
  }
  return typeColors[type] || '#68A090'
}

const getStatName = (statName: string): string => {
  const statNames: { [key: string]: string } = {
    hp: 'HP',
    attack: 'Ataque',
    defense: 'Defensa',
    'special-attack': 'Ataque Esp.',
    'special-defense': 'Defensa Esp.',
    speed: 'Velocidad'
  }
  return statNames[statName] || statName
}

const getStatColor = (value: number): string => {
  if (value >= 100) return '#4caf50'
  if (value >= 70) return '#ff9800'
  if (value >= 50) return '#ffeb3b'
  return '#f44336'
}

const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = 'https://via.placeholder.com/300x300?text=No+Image'
}

// SEO
useHead({
  title: computed(() => pokemon.value ? `${capitalize(pokemon.value.name)} - Pokédx` : 'Cargando - Pokédex'),
  meta: [
    {
      name: 'description',
      content: computed(() => 
        pokemon.value 
          ? `Información detallada sobre ${capitalize(pokemon.value.name)}: estadísticas, habilidades y movimientos.`
          : 'Cargando información del Pokémon...'
      )
    }
  ]
})

// Fetch Pokemon data on component mount
onMounted(() => {
  fetchPokemon()
})

// Watch for route changes
watch(() => route.params.id, () => {
  fetchPokemon()
})
</script>

<style scoped>
.pokemon-detail-page {
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.back-button-container {
  margin-bottom: 2rem;
}

.back-btn {
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50px;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.back-btn:hover {
  background: white;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.back-icon {
  font-size: 1.2rem;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  color: white;
}

.loading-spinner {
  width: 60px;
  height: 60px;
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top: 4px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
}

.error-alert {
  background: rgba(255, 255, 255, 0.95);
  padding: 2rem;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  max-width: 400px;
}

.error-alert h3 {
  color: #d32f2f;
  margin-bottom: 1rem;
}

.retry-btn {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 1rem;
  transition: transform 0.3s ease;
}

.retry-btn:hover {
  transform: translateY(-2px);
}

.pokemon-details {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
}

.pokemon-hero {
  background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%);
  padding: 3rem 2rem;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.pokemon-image-section {
  text-align: center;
}

.pokemon-main-image {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  padding: 2rem;
  display: inline-block;
}

.pokemon-main-image img {
  width: 300px;
  height: 300px;
  object-fit: contain;
}

.pokemon-basic-info {
  color: #2c3e50;
}

.pokemon-title {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
}

.pokemon-number {
  font-size: 1.5rem;
  opacity: 0.7;
  margin-bottom: 2rem;
}

.pokemon-types {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
}

.type-chip {
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  color: white;
  font-weight: bold;
  font-size: 1.1rem;
  text-transform: capitalize;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.info-card {
  background: rgba(255, 255, 255, 0.8);
  padding: 1.5rem;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.info-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.info-card h4 {
  margin: 0.5rem 0;
  color: #555;
}

.info-value {
  font-size: 1.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0;
}

/* Sections */
.pokemon-stats-section,
.pokemon-abilities-section,
.pokemon-moves-section {
  padding: 3rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-size: 2rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 2rem;
  text-align: center;
}

/* Stats */
.stats-container {
  display: grid;
  gap: 1rem;
}

.stat-item {
  background: rgba(255, 255, 255, 0.8);
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.stat-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.stat-name {
  font-weight: 600;
  color: #555;
}

.stat-value {
  font-weight: bold;
  color: #2c3e50;
}

.stat-bar-container {
  background: #e0e0e0;
  border-radius: 10px;
  height: 8px;
  overflow: hidden;
}

.stat-bar {
  height: 100%;
  border-radius: 10px;
  transition: width 0.5s ease;
}

/* Abilities */
.abilities-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.ability-card {
  background: rgba(255, 255, 255, 0.8);
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.ability-card h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.hidden-ability {
  color: #9c27b0;
  font-weight: 600;
  font-style: italic;
  margin: 0;
}

/* Moves */
.moves-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}

.move-chip {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  padding: 1rem;
  border-radius: 12px;
  text-align: center;
  font-weight: 600;
  text-transform: capitalize;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.move-chip:hover {
  transform: translateY(-2px);
}

/* Responsive Design */
@media (max-width: 768px) {
  .pokemon-detail-page {
    padding: 1rem;
  }

  .hero-content {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }

  .pokemon-main-image img {
    width: 250px;
    height: 250px;
  }

  .pokemon-title {
    font-size: 2rem;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .pokemon-stats-section,
  .pokemon-abilities-section,
  .pokemon-moves-section {
    padding: 2rem 1rem;
  }
}

@media (max-width: 480px) {
  .pokemon-main-image img {
    width: 200px;
    height: 200px;
  }

  .pokemon-title {
    font-size: 1.5rem;
  }

  .moves-container {
    grid-template-columns: 1fr;
  }
}
</style>