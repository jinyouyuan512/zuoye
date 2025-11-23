import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ripagdstsidypbmccprs.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJpcGFnZHN0c2lkeXBibWNjcHJzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MzcwNDEsImV4cCI6MjA3OTAxMzA0MX0.WPfPZI8dfv2ZhcHBtVcagfxAewantnKha9NmmbJjeig'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database tables
export interface Team {
  id: string
  name: string
  region: string
  founded_year: number
  logo_url: string
  description: string
  created_at: string
  updated_at: string
}

export interface Player {
  id: string
  name: string
  real_name: string
  position: 'Top' | 'Jungle' | 'Mid' | 'ADC' | 'Support'
  team_id: string | null
  nationality: string
  age: number
  image: string | null
  bio: string | null
  featured: boolean
  created_at: string
  updated_at: string
}

export interface Match {
  id: string
  tournament: string
  date: string
  team1_id: string
  team2_id: string
  team1_score: number
  team2_score: number
  result: string | null
  status: 'upcoming' | 'live' | 'completed'
  created_at: string
  updated_at: string
}

export interface Achievement {
  id: number
  player_id: string
  achievement: string
  year: number
  tournament: string | null
  created_at: string
}

export interface Region {
  id: number
  name: string
  code: string
  description: string | null
  created_at: string
  updated_at: string
}

export interface User {
  id: number
  username: string
  email: string
  password_hash: string
  role: 'admin' | 'user'
  created_at: string
  updated_at: string
}

export interface UserFavorite {
  id: number
  user_id: number
  player_id: string | null
  team_id: string | null
  created_at: string
}

// Database table names
export const TABLES = {
  TEAMS: 'teams',
  PLAYERS: 'players',
  MATCHES: 'matches',
  ACHIEVEMENTS: 'achievements',
  REGIONS: 'regions',
  USERS: 'users',
  USER_FAVORITES: 'user_favorites',
  MATCH_PLAYER_STATS: 'match_player_stats'
} as const