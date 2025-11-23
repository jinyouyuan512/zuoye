import { supabase, TABLES } from '../lib/supabase'
import { Team, Player, Match, Achievement, Region, User, UserFavorite } from '../lib/supabase'

// 战队相关服务
export const teamService = {
  // 获取所有战队
  getAllTeams: async (): Promise<Team[]> => {
    const { data, error } = await supabase
      .from(TABLES.TEAMS)
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // 根据ID获取战队
  getTeamById: async (id: string): Promise<Team | null> => {
    const { data, error } = await supabase
      .from(TABLES.TEAMS)
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  // 根据赛区获取战队
  getTeamsByRegion: async (region: string): Promise<Team[]> => {
    const { data, error } = await supabase
      .from(TABLES.TEAMS)
      .select('*')
      .eq('region', region)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // 创建战队
  createTeam: async (team: Omit<Team, 'id' | 'created_at' | 'updated_at'>): Promise<Team> => {
    const { data, error } = await supabase
      .from(TABLES.TEAMS)
      .insert([team])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // 更新战队
  updateTeam: async (id: string, updates: Partial<Team>): Promise<Team> => {
    const { data, error } = await supabase
      .from(TABLES.TEAMS)
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // 删除战队
  deleteTeam: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from(TABLES.TEAMS)
      .delete()
      .eq('id', id)
    
    if (error) throw error
  }
}

// 选手相关服务
export const playerService = {
  // 获取所有选手
  getAllPlayers: async (): Promise<Player[]> => {
    const { data, error } = await supabase
      .from(TABLES.PLAYERS)
      .select('*, teams(name, region)')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // 根据ID获取选手
  getPlayerById: async (id: string): Promise<Player | null> => {
    const { data, error } = await supabase
      .from(TABLES.PLAYERS)
      .select('*, teams(name, region)')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  // 根据战队获取选手
  getPlayersByTeam: async (teamId: string): Promise<Player[]> => {
    const { data, error } = await supabase
      .from(TABLES.PLAYERS)
      .select('*, teams(name, region)')
      .eq('team_id', teamId)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // 根据位置获取选手
  getPlayersByPosition: async (position: string): Promise<Player[]> => {
    const { data, error } = await supabase
      .from(TABLES.PLAYERS)
      .select('*, teams(name, region)')
      .eq('position', position)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // 获取精选选手
  getFeaturedPlayers: async (): Promise<Player[]> => {
    const { data, error } = await supabase
      .from(TABLES.PLAYERS)
      .select('*, teams(name, region)')
      .eq('featured', true)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // 搜索选手
  searchPlayers: async (query: string): Promise<Player[]> => {
    const { data, error } = await supabase
      .from(TABLES.PLAYERS)
      .select('*, teams(name, region)')
      .or(`name.ilike.%${query}%,real_name.ilike.%${query}%`)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // 创建选手
  createPlayer: async (player: Omit<Player, 'id' | 'created_at' | 'updated_at'>): Promise<Player> => {
    const { data, error } = await supabase
      .from(TABLES.PLAYERS)
      .insert([player])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // 更新选手
  updatePlayer: async (id: string, updates: Partial<Player>): Promise<Player> => {
    const { data, error } = await supabase
      .from(TABLES.PLAYERS)
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // 删除选手
  deletePlayer: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from(TABLES.PLAYERS)
      .delete()
      .eq('id', id)
    
    if (error) throw error
  }
}

// 比赛相关服务
export const matchService = {
  // 获取所有比赛
  getAllMatches: async (): Promise<Match[]> => {
    const { data, error } = await supabase
      .from(TABLES.MATCHES)
      .select(`
        *,
        team1:team1_id(name, region, logo),
        team2:team2_id(name, region, logo)
      `)
      .order('date', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // 根据ID获取比赛
  getMatchById: async (id: string): Promise<Match | null> => {
    const { data, error } = await supabase
      .from(TABLES.MATCHES)
      .select(`
        *,
        team1:team1_id(name, region, logo),
        team2:team2_id(name, region, logo)
      `)
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  // 根据战队获取比赛
  getMatchesByTeam: async (teamId: string): Promise<Match[]> => {
    const { data, error } = await supabase
      .from(TABLES.MATCHES)
      .select(`
        *,
        team1:team1_id(name, region, logo),
        team2:team2_id(name, region, logo)
      `)
      .or(`team1_id.eq.${teamId},team2_id.eq.${teamId}`)
      .order('date', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // 获取近期比赛
  getRecentMatches: async (limit: number = 10): Promise<Match[]> => {
    const { data, error } = await supabase
      .from(TABLES.MATCHES)
      .select(`
        *,
        team1:team1_id(name, region, logo),
        team2:team2_id(name, region, logo)
      `)
      .order('date', { ascending: false })
      .limit(limit)
    
    if (error) throw error
    return data || []
  },

  // 创建比赛
  createMatch: async (match: Omit<Match, 'id' | 'created_at' | 'updated_at'>): Promise<Match> => {
    const { data, error } = await supabase
      .from(TABLES.MATCHES)
      .insert([match])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // 更新比赛
  updateMatch: async (id: string, updates: Partial<Match>): Promise<Match> => {
    const { data, error } = await supabase
      .from(TABLES.MATCHES)
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // 删除比赛
  deleteMatch: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from(TABLES.MATCHES)
      .delete()
      .eq('id', id)
    
    if (error) throw error
  }
}

// 成就相关服务
export const achievementService = {
  // 获取选手成就
  getPlayerAchievements: async (playerId: string): Promise<Achievement[]> => {
    const { data, error } = await supabase
      .from(TABLES.ACHIEVEMENTS)
      .select('*')
      .eq('player_id', playerId)
      .order('year', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // 创建成就
  createAchievement: async (achievement: Omit<Achievement, 'id' | 'created_at'>): Promise<Achievement> => {
    const { data, error } = await supabase
      .from(TABLES.ACHIEVEMENTS)
      .insert([achievement])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // 删除成就
  deleteAchievement: async (id: number): Promise<void> => {
    const { error } = await supabase
      .from(TABLES.ACHIEVEMENTS)
      .delete()
      .eq('id', id)
    
    if (error) throw error
  }
}

// 赛区相关服务
export const regionService = {
  // 获取所有赛区
  getAllRegions: async (): Promise<Region[]> => {
    const { data, error } = await supabase
      .from(TABLES.REGIONS)
      .select('*')
      .order('name', { ascending: true })
    
    if (error) throw error
    return data || []
  }
}

// 用户收藏相关服务
export const favoriteService = {
  // 获取用户收藏
  getUserFavorites: async (userId: number): Promise<UserFavorite[]> => {
    const { data, error } = await supabase
      .from(TABLES.USER_FAVORITES)
      .select(`
        *,
        players:player_id(id, name, position, image),
        teams:team_id(id, name, region, logo)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // 添加收藏
  addFavorite: async (favorite: Omit<UserFavorite, 'id' | 'created_at'>): Promise<UserFavorite> => {
    const { data, error } = await supabase
      .from(TABLES.USER_FAVORITES)
      .insert([favorite])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // 删除收藏
  removeFavorite: async (id: number): Promise<void> => {
    const { error } = await supabase
      .from(TABLES.USER_FAVORITES)
      .delete()
      .eq('id', id)
    
    if (error) throw error
  }
}

// 统计相关服务
export const statsService = {
  // 获取战队数量
  getTeamCount: async (): Promise<number> => {
    const { count, error } = await supabase
      .from(TABLES.TEAMS)
      .select('*', { count: 'exact', head: true })
    
    if (error) throw error
    return count || 0
  },

  // 获取选手数量
  getPlayerCount: async (): Promise<number> => {
    const { count, error } = await supabase
      .from(TABLES.PLAYERS)
      .select('*', { count: 'exact', head: true })
    
    if (error) throw error
    return count || 0
  },

  // 获取比赛数量
  getMatchCount: async (): Promise<number> => {
    const { count, error } = await supabase
      .from(TABLES.MATCHES)
      .select('*', { count: 'exact', head: true })
    
    if (error) throw error
    return count || 0
  },

  // 根据赛区统计选手数量
  getPlayerCountByRegion: async (): Promise<{ region: string; count: number }[]> => {
    const { data, error } = await supabase
      .from(TABLES.TEAMS)
      .select('region, players(count)')
    
    if (error) throw error
    return data || []
  }
}