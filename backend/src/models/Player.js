const { query } = require('../config/database');

class Player {
  // 获取所有选手
  static async getAll() {
    const sql = `
      SELECT 
        p.id, p.name, p.real_name, p.position, p.team_id, 
        p.nationality, p.age, p.image, p.bio, p.featured,
        p.created_at, p.updated_at,
        t.name as team_name,
        t.region as team_region
      FROM players p
      LEFT JOIN teams t ON p.team_id = t.id
      ORDER BY p.name
    `;
    return await query(sql);
  }

  // 根据ID获取选手
  static async getById(id) {
    const sql = `
      SELECT 
        p.id, p.name, p.real_name, p.position, p.team_id, 
        p.nationality, p.age, p.image, p.bio, p.featured,
        p.created_at, p.updated_at,
        t.name as team_name,
        t.region as team_region,
        t.logo as team_logo
      FROM players p
      LEFT JOIN teams t ON p.team_id = t.id
      WHERE p.id = ?
    `;
    const players = await query(sql, [id]);
    return players[0] || null;
  }

  // 获取精选选手
  static async getFeatured() {
    const sql = `
      SELECT 
        p.id, p.name, p.real_name, p.position, p.team_id, 
        p.nationality, p.age, p.image, p.bio, p.featured,
        t.name as team_name,
        t.region as team_region
      FROM players p
      LEFT JOIN teams t ON p.team_id = t.id
      WHERE p.featured = true
      ORDER BY p.name
    `;
    return await query(sql);
  }

  // 根据位置获取选手
  static async getByPosition(position) {
    const sql = `
      SELECT 
        p.id, p.name, p.real_name, p.position, p.team_id, 
        p.nationality, p.age, p.image, p.bio, p.featured,
        t.name as team_name,
        t.region as team_region
      FROM players p
      LEFT JOIN teams t ON p.team_id = t.id
      WHERE p.position = ?
      ORDER BY p.name
    `;
    return await query(sql, [position]);
  }

  // 根据战队获取选手
  static async getByTeam(teamId) {
    const sql = `
      SELECT 
        id, name, real_name, position, nationality, 
        age, image, bio, featured
      FROM players 
      WHERE team_id = ?
      ORDER BY 
        CASE position 
          WHEN 'Top' THEN 1
          WHEN 'Jungle' THEN 2
          WHEN 'Mid' THEN 3
          WHEN 'ADC' THEN 4
          WHEN 'Support' THEN 5
        END
    `;
    return await query(sql, [teamId]);
  }

  // 搜索选手
  static async search(searchTerm, position = null, teamId = null) {
    let sql = `
      SELECT 
        p.id, p.name, p.real_name, p.position, p.team_id, 
        p.nationality, p.age, p.image, p.bio, p.featured,
        t.name as team_name,
        t.region as team_region
      FROM players p
      LEFT JOIN teams t ON p.team_id = t.id
      WHERE (p.name LIKE ? OR p.real_name LIKE ?)
    `;
    
    const params = [`%${searchTerm}%`, `%${searchTerm}%`];

    if (position && position !== 'all') {
      sql += ' AND p.position = ?';
      params.push(position);
    }

    if (teamId) {
      sql += ' AND p.team_id = ?';
      params.push(teamId);
    }

    sql += ' ORDER BY p.name';
    
    return await query(sql, params);
  }

  // 创建新选手
  static async create(playerData) {
    const { 
      id, name, real_name, position, team_id, 
      nationality, age, image, bio, featured 
    } = playerData;
    
    const sql = `
      INSERT INTO players (
        id, name, real_name, position, team_id, 
        nationality, age, image, bio, featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const result = await query(sql, [
      id, name, real_name, position, team_id, 
      nationality, age, image, bio, featured || false
    ]);
    
    return result.insertId;
  }

  // 更新选手信息
  static async update(id, playerData) {
    const { 
      name, real_name, position, team_id, 
      nationality, age, image, bio, featured 
    } = playerData;
    
    const sql = `
      UPDATE players 
      SET name = ?, real_name = ?, position = ?, team_id = ?, 
          nationality = ?, age = ?, image = ?, bio = ?, featured = ?
      WHERE id = ?
    `;
    
    const result = await query(sql, [
      name, real_name, position, team_id, 
      nationality, age, image, bio, featured, id
    ]);
    
    return result.affectedRows > 0;
  }

  // 删除选手
  static async delete(id) {
    const sql = 'DELETE FROM players WHERE id = ?';
    const result = await query(sql, [id]);
    return result.affectedRows > 0;
  }

  // 获取选手成就
  static async getAchievements(playerId) {
    const sql = `
      SELECT achievement, year, tournament
      FROM player_achievements
      WHERE player_id = ?
      ORDER BY year DESC
    `;
    return await query(sql, [playerId]);
  }

  // 添加选手成就
  static async addAchievement(playerId, achievementData) {
    const { achievement, year, tournament } = achievementData;
    const sql = `
      INSERT INTO player_achievements (player_id, achievement, year, tournament)
      VALUES (?, ?, ?, ?)
    `;
    const result = await query(sql, [playerId, achievement, year, tournament]);
    return result.insertId;
  }

  // 获取选手统计信息
  static async getStats() {
    const sql = `
      SELECT 
        COUNT(*) as total_players,
        COUNT(DISTINCT team_id) as players_with_teams,
        COUNT(DISTINCT position) as total_positions,
        AVG(age) as avg_age,
        COUNT(CASE WHEN featured = true THEN 1 END) as featured_players
      FROM players
    `;
    const result = await query(sql);
    return result[0];
  }

  // 获取各位置选手数量
  static async getPositionStats() {
    const sql = `
      SELECT position, COUNT(*) as count
      FROM players
      GROUP BY position
      ORDER BY count DESC
    `;
    return await query(sql);
  }
}

module.exports = Player;