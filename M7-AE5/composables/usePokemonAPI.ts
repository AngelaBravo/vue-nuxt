// Types for Pokemon API responses
export interface PokemonListItem {
  name: string
  url: string
}

export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

export interface PokemonSprite {
  front_default: string
  front_shiny: string
  other: {
    'official-artwork': {
      front_default: string
    }
    home: {
      front_default: string
    }
  }
}

export interface PokemonStat {
  base_stat: number
  effort: number
  stat: {
    name: string
    url: string
  }
}

export interface PokemonType {
  slot: number
  type: {
    name: string
    url: string
  }
}

export interface PokemonAbility {
  ability: {
    name: string
    url: string
  }
  is_hidden: boolean
  slot: number
}

export interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  base_experience: number
  sprites: PokemonSprite
  stats: PokemonStat[]
  types: PokemonType[]
  abilities: PokemonAbility[]
}

export const usePokemonAPI = () => {
  const baseURL = 'https://pokeapi.co/api/v2'

  // Fetch Pokemon list with pagination
  const fetchPokemonList = async (limit: number = 20, offset: number = 0): Promise<PokemonListResponse> => {
    const response = await fetch(`${baseURL}/pokemon?limit=${limit}&offset=${offset}`)
    const data: PokemonListResponse = await response.json()
    return data
  }

  // Fetch individual Pokemon by name or ID
  const fetchPokemon = async (nameOrId: string | number): Promise<Pokemon> => {
    const response = await fetch(`${baseURL}/pokemon/${nameOrId}`)
    const data: Pokemon = await response.json()
    return data
  }

  // Extract Pokemon ID from URL
  const getPokemonIdFromUrl = (url: string): number => {
    const matches = url.match(/\/pokemon\/(\d+)\//)
    return matches ? parseInt(matches[1]) : 0
  }

  // Get Pokemon image URL
  const getPokemonImageUrl = (id: number): string => {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
  }

  // Capitalize first letter
  const capitalize = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1)
  }

  // Format Pokemon types for display
  const formatPokemonTypes = (types: PokemonType[]): string[] => {
    return types.map(typeObj => capitalize(typeObj.type.name))
  }

  // Get type color for UI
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