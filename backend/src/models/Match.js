const { query } = require('../config/database');

class Match {
  // 获取所有比赛
  static async getAll() {
    const sql = `
      SELECT 
        m.id, m.tournament, m.date, m.team1_id, m.team2_id,
        m.team1_score, m.team2_score, m.result, m.status,
        m.created_at, m.updated_at,
        t1.name as team1_name, t1.logo as team1_logo, t1.region as team1_region,
        t2.name as team2_name, t2.logo as team2_logo, t2.region as team2_region
      FROM matches m
      LEFT JOIN teams t1 ON m.team1_id = t1.id
      LEFT JOIN teams t2 ON m.team2_id = t2.id
      ORDER BY m.date DESC, m.created_at DESC
    `;
    return await query(sql);
  }

  // 根据ID获取比赛
  static async getById(id) {
    const sql = `
      SELECT 
        m.id, m.tournament, m.date, m.team1_id, m.team2_id,
        m.team1_score, m.team2_score, m.result, m.status,
        m.created_at, m.updated_at,
        t1.name as team1_name, t1.logo as team1_logo, t1.region as team1_region,
        t2.name as team2_name, t2.logo as team2_logo, t2.region as team2_region
      FROM matches m
      LEFT JOIN teams t1 ON m.team1_id = t1.id
      LEFT JOIN teams t2 ON m.team2_id = t2.id
      WHERE m.id = ?
    `;
    const matches = await query(sql, [id]);
    return matches[0] || null;
  }

  // 获取近期比赛
  static async getRecent(limit = 10) {
    const sql = `
      SELECT 
        m.id, m.tournament, m.date, m.team1_id, m.team2_id,
        m.team1_score, m.team2_score, m.result, m.status,
        t1.name as team1_name, t1.logo as team1_logo,
        t2.name as team2_name, t2.logo as team2_logo
      FROM matches m
      LEFT JOIN teams t1 ON m.team1_id = t1.id
      LEFT JOIN teams t2 ON m.team2_id = t2.id
      ORDER BY m.date DESC, m.created_at DESC
      LIMIT ?
    `;
    return await query(sql, [limit]);
  }

  // 根据状态获取比赛
  static async getByStatus(status) {
    const sql = `
      SELECT 
        m.id, m.tournament, m.date, m.team1_id, m.team2_id,
        m.team1_score, m.team2_score, m.result, m.status,
        t1.name as team1_name, t1.logo as team1_logo,
        t2.name as team2_name, t2.logo as team2_logo
      FROM matches m
      LEFT JOIN teams t1 ON m.team1_id = t1.id
      LEFT JOIN teams t2 ON m.team2_id = t2.id
      WHERE m.status = ?
      ORDER BY m.date ASC
    `;
    return await query(sql, [status]);
  }

  // 根据战队获取比赛
  static async getByTeam(teamId, limit = 20) {
    const sql = `
      SELECT 
        m.id, m.tournament, m.date, m.team1_id, m.team2_id,
        m.team1_score, m.team2_score, m.result, m.status,
        t1.name as team1_name, t1.logo as team1_logo,
        t2.name as team2_name, t2.logo as team2_logo
      FROM matches m
      LEFT JOIN teams t1 ON m.team1_id = t1.id
      LEFT JOIN teams t2 ON m.team2_id = t2.id
      WHERE m.team1_id = ? OR m.team2_id = ?
      ORDER BY m.date DESC
      LIMIT ?
    `;
    return await query(sql, [teamId, teamId, limit]);
  }

  // 根据赛事获取比赛
  static async getByTournament(tournament) {
    const sql = `
      SELECT 
        m.id, m.tournament, m.date, m.team1_id, m.team2_id,
        m.team1_score, m.team2_score, m.result, m.status,
        t1.name as team1_name, t1.logo as team1_logo,
        t2.name as team2_name, t2.logo as team2_logo
      FROM matches m
      LEFT JOIN teams t1 ON m.team1_id = t1.id
      LEFT JOIN teams t2 ON m.team2_id = t2.id
      WHERE m.tournament = ?
      ORDER BY m.date DESC
    `;
    return await query(sql, [tournament]);
  }

  // 创建新比赛
  static async create(matchData) {
    const { 
      id, tournament, date, team1_id, team2_id,
      team1_score, team2_score, result, status 
    } = matchData;
    
    const sql = `
      INSERT INTO matches (
        id, tournament, date, team1_id, team2_id,
        team1_score, team2_score, result, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    const result = await query(sql, [
      id, tournament, date, team1_id, team2_id,
      team1_score || 0, team2_score || 0, result, status || 'upcoming'
    ]);
    
    return result.insertId;
  }

  // 更新比赛信息
  static async update(id, matchData) {
    const { 
      tournament, date, team1_id, team2_id,
      team1_score, team2_score, result, status 
    } = matchData;
    
    const sql = `
      UPDATE matches 
      SET tournament = ?, date = ?, team1_id = ?, team2_id = ?,
          team1_score = ?, team2_score = ?, result = ?, status = ?
      WHERE id = ?
    `;
    
    const result = await query(sql, [
      tournament, date, team1_id, team2_id,
      team1_score, team2_score, result, status, id
    ]);
    
    return result.affectedRows > 0;
  }

  // 更新比赛比分
  static async updateScore(id, team1Score, team2Score, result, status) {
    const sql = `
      UPDATE matches 
      SET team1_score = ?, team2_score = ?, result = ?, status = ?
      WHERE id = ?
    `;
    
    const result = await query(sql, [team1Score, team2Score, result, status, id]);
    return result.affectedRows > 0;
  }

  // 删除比赛
  static async delete(id) {
    const sql = 'DELETE FROM matches WHERE id = ?';
    const result = await query(sql, [id]);
    return result.affectedRows > 0;
  }

  // 获取比赛统计信息
  static async getStats() {
    const sql = `
      SELECT 
        COUNT(*) as total_matches,
        COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_matches,
        COUNT(CASE WHEN status = 'upcoming' THEN 1 END) as upcoming_matches,
        COUNT(CASE WHEN status = 'live' THEN 1 END) as live_matches,
        COUNT(DISTINCT tournament) as total_tournaments
      FROM matches
    `;
    const result = await query(sql);
    return result[0];
  }

  // 获取战队对战记录
  static async getHeadToHead(team1Id, team2Id) {
    const sql = `
      SELECT 
        id, tournament, date, team1_score, team2_score, result, status
      FROM matches
      WHERE (team1_id = ? AND team2_id = ?) OR (team1_id = ? AND team2_id = ?)
      ORDER BY date DESC
    `;
    return await query(sql, [team1Id, team2Id, team2Id, team1Id]);
  }

  // 获取所有赛事
  static async getTournaments() {
    const sql = `
      SELECT DISTINCT tournament
      FROM matches
      ORDER BY tournament
    `;
    const result = await query(sql);
    return result.map(row => row.tournament);
  }
}

module.exports = Match;