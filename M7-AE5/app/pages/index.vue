<template>
  <div class="pokemon-gallery">
    <!-- Hero section with gradient background -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">
          Galería Pokémon
        </h1>
        <p class="hero-subtitle">
          Explora el increíble mundo de los Pokémon
        </p>
      </div>
    </section>

    <!-- Loading state -->
    <div v-if="pending" class="loading-state">
      <div class="spinner"></div>
      <p>Cargando Pokémon...</p>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="error-state">
      <div class="error-card">
        <p class="error-message">Error al cargar los Pokémon: {{ error }}</p>
        <button @click="refresh" class="retry-btn">
          Intentar de nuevo
        </button>
      </div>
    </div>

    <!-- Pokemon grid -->
    <div v-else-if="pokemonList" class="pokemon-container">
      <div class="pokemon-grid">
        <div
          v-for="pokemon in pokemonData"
          :key="pokemon.id"
          class="pokemon-card"
          @click="goToPokemon(pokemon.id)"
        >
          <div class="pokemon-image-container">
            <img
              :src="getPokemonImageUrl(pokemon.id)"
              :alt="capitalize(pokemon.name)"
              class="pokemon-image"
              @error="handleImageError"
            />
          </div>
          
          <div class="pokemon-info">
            <h3 class="pokemon-name">
              {{ capitalize(pokemon.name) }}
            </h3>
            
            <p class="pokemon-id">
              #{{ pokemon.id.toString().padStart(3, '0') }}
            </p>

            <div class="pokemon-types">
              <span
                v-for="type in pokemon.types"
                :key="type"
                :style="{ backgroundColor: getTypeColor(type) }"
                class="type-chip"
              >
                {{ type }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Load more button -->
      <div v-if="hasMore" class="load-more-container">
        <button
          @click="loadMore"
          :disabled="loadingMore"
          class="load-more-btn"
        >
          {{ loadingMore ? 'Cargando...' : 'Cargar más Pokémon' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Types for Pokemon API responses
interface PokemonListItem {
  name: string
  url: string
}

interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

interface PokemonType {
  slot: number
  type: {
    name: string
    url: string
  }
}

interface Pokemon {
  id: number
  name: string
  types: PokemonType[]
}

// Composable function
const usePokemonAPI = () => {
  const baseURL = 'https://pokeapi.co/api/v2'

  const fetchPokemonList = async (limit: number = 20, offset: number = 0): Promise<PokemonListResponse> => {
    const response = await fetch(`${baseURL}/pokemon?limit=${limit}&offset=${offset}`)
    return await response.json()
  }

  const fetchPokemon = async (nameOrId: string | number): Promise<Pokemon> => {
    const response = await fetch(`${baseURL}/pokemon/${nameOrId}`)
    return await response.json()
  }

  const getPokemonIdFromUrl = (url: string): number => {
    const matches = url.match(/\/pokemon\/(\d+)\//)
    return matches && matches[1] ? parseInt(matches[1]) : 0
  }

  const getPokemonImageUrl = (id: number): string => {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
  }

  const capitalize = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1)
  }

  const formatPokemonTypes = (types: PokemonType[]): string[] => {
    return types.map(typeObj => capitalize(typeObj.type.name))
  }

  const getTypeColor = (type: string): string => {
    const typeColors: Record<string, string> = {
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
    return typeColors[type.toLowerCase()] || '#68A090'
  }

  return {
    fetchPokemonList,
    fetchPokemon,
    getPokemonIdFromUrl,
    getPokemonImageUrl,
    capitalize,
    formatPokemonTypes,
    getTypeColor
  }
}

// Use the composable
const { 
  fetchPokemonList, 
  fetchPokemon, 
  getPokemonIdFromUrl, 
  getPokemonImageUrl, 
  capitalize,
  formatPokemonTypes,
  getTypeColor 
} = usePokemonAPI()

// Reactive state
const pokemonList = ref<PokemonListResponse | null>(null)
const pokemonData = ref<Array<{
  id: number
  name: string
  types: string[]
}>>([])
const pending = ref(true)
const error = ref<string | null>(null)
const loadingMore = ref(false)
const limit = 20
const offset = ref(0)

// Computed properties
const hasMore = computed(() => {
  return pokemonList.value?.next !== null
})

// Methods
const loadPokemonData = async () => {
  try {
    pending.value = true
    error.value = null
    
    const listData = await fetchPokemonList(limit, offset.value)
    pokemonList.value = listData
    
    // Fetch detailed data for each Pokemon to get types
    const detailedPokemon = await Promise.all(
      listData.results.map(async (pokemon: PokemonListItem) => {
        const id = getPokemonIdFromUrl(pokemon.url)
        try {
          const details = await fetchPokemon(id)
          return {
            id,
            name: pokemon.name,
            types: formatPokemonTypes(details.types)
          }
        } catch (err) {
          console.warn(`Failed to load details for ${pokemon.name}:`, err)
          return {
            id,
            name: pokemon.name,
            types: ['unknown']
          }
        }
      })
    )
    
    pokemonData.value = detailedPokemon
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Error desconocido'
    console.error('Error loading Pokemon:', err)
  } finally {
    pending.value = false
  }
}

const loadMore = async () => {
  try {
    loadingMore.value = true
    offset.value += limit
    
    const listData = await fetchPokemonList(limit, offset.value)
    
    // Update the list data
    pokemonList.value = {
      ...listData,
      results: [...(pokemonList.value?.results || []), ...listData.results]
    }
    
    // Fetch detailed data for new Pokemon
    const newDetailedPokemon = await Promise.all(
      listData.results.map(async (pokemon: PokemonListItem) => {
        const id = getPokemonIdFromUrl(pokemon.url)
        try {
          const details = await fetchPokemon(id)
          return {
            id,
            name: pokemon.name,
            types: formatPokemonTypes(details.types)
          }
        } catch (err) {
          console.warn(`Failed to load details for ${pokemon.name}:`, err)
          return {
            id,
            name: pokemon.name,
            types: ['unknown']
          }
        }
      })
    )
    
    pokemonData.value = [...pokemonData.value, ...newDetailedPokemon]
  } catch (err) {
    console.error('Error loading more Pokemon:', err)
  } finally {
    loadingMore.value = false
  }
}

const goToPokemon = (id: number) => {
  navigateTo(`/pokemon/${id}`)
}

const refresh = () => {
  offset.value = 0
  pokemonData.value = []
  loadPokemonData()
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png'
}

// Initialize data
onMounted(() => {
  loadPokemonData()
})

// SEO
useHead({
  title: 'Galería Pokémon - Pokédex',
  meta: [
    { name: 'description', content: 'Explora una amplia galería de Pokémon con información detallada de cada uno.' }
  ]
})
</script>

<style scoped>
.pokemon-gallery {
  min-height: 100vh;
}

.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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

/* Loading State */
.loading-state {
  text-align: center;
  padding: 4rem 2rem;
}

.spinner {
  width: 64px;
  height: 64px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Error State */
.error-state {
  display: flex;
  justify-content: center;
  padding: 4rem 2rem;
}

.error-card {
  background: #ffebee;
  border: 1px solid #ffcdd2;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  max-width: 400px;
}

.error-message {
  color: #c62828;
  margin-bottom: 1rem;
}

.retry-btn {
  background: #1976d2;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s ease;
}

.retry-btn:hover {
  background: #1565c0;
}

/* Pokemon Grid */
.pokemon-container {
  padding: 2rem 0;
}

.pokemon-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.pokemon-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
}

.pokemon-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.pokemon-image-container {
  background: linear-gradient(45deg, #f5f5f5 0%, #e8e8e8 100%);
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.pokemon-image {
  max-width: 180px;
  max-height: 180px;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.pokemon-card:hover .pokemon-image {
  transform: scale(1.1);
}

.pokemon-info {
  padding: 1.5rem;
  text-align: center;
}

.pokemon-name {
  font-size: 1.5rem;
  font-weight: bold;
  color: #2c3e50;
  margin: 0 0 0.5rem;
}

.pokemon-id {
  font-size: 1rem;
  color: #7f8c8d;
  margin: 0 0 1rem;
  font-weight: 500;
}

.pokemon-types {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.type-chip {
  background: #667eea;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 500;
}

/* Load More */
.load-more-container {
  text-align: center;
}

.load-more-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 200px;
}

.load-more-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.load-more-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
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
  
  .pokemon-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }
}

@media (max-width: 480px) {
  .pokemon-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .load-more-btn {
    width: 100%;
    min-width: auto;
  }
}
</style>