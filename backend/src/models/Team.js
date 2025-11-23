const { query } = require('../config/database');

class Team {
  // 获取所有战队
  static async getAll() {
    const sql = `
      SELECT 
        id, name, region, founded, logo, description,
        created_at, updated_at
      FROM teams 
      ORDER BY name
    `;
    return await query(sql);
  }

  // 根据ID获取战队
  static async getById(id) {
    const sql = `
      SELECT 
        id, name, region, founded, logo, description,
        created_at, updated_at
      FROM teams 
      WHERE id = ?
    `;
    const teams = await query(sql, [id]);
    return teams[0] || null;
  }

  // 根据赛区获取战队
  static async getByRegion(region) {
    const sql = `
      SELECT 
        id, name, region, founded, logo, description,
        created_at, updated_at
      FROM teams 
      WHERE region = ?
      ORDER BY name
    `;
    return await query(sql, [region]);
  }

  // 获取战队及其选手信息
  static async getWithPlayers(id) {
    const teamSql = `
      SELECT 
        id, name, region, founded, logo, description,
        created_at, updated_at
      FROM teams 
      WHERE id = ?
    `;
    
    const playersSql = `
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

    const [team, players] = await Promise.all([
      query(teamSql, [id]),
      query(playersSql, [id])
    ]);

    return {
      team: team[0] || null,
      players
    };
  }

  // 创建新战队
  static async create(teamData) {
    const { id, name, region, founded, logo, description } = teamData;
    const sql = `
      INSERT INTO teams (id, name, region, founded, logo, description)
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    const result = await query(sql, [id, name, region, founded, logo, description]);
    return result.insertId;
  }

  // 更新战队信息
  static async update(id, teamData) {
    const { name, region, founded, logo, description } = teamData;
    const sql = `
      UPDATE teams 
      SET name = ?, region = ?, founded = ?, logo = ?, description = ?
      WHERE id = ?
    `;
    const result = await query(sql, [name, region, founded, logo, description, id]);
    return result.affectedRows > 0;
  }

  // 删除战队
  static async delete(id) {
    const sql = 'DELETE FROM teams WHERE id = ?';
    const result = await query(sql, [id]);
    return result.affectedRows > 0;
  }

  // 获取所有赛区
  static async getRegions() {
    const sql = `
      SELECT DISTINCT region 
      FROM teams 
      ORDER BY region
    `;
    const result = await query(sql);
    return result.map(row => row.region);
  }

  // 获取战队统计信息
  static async getStats() {
    const sql = `
      SELECT 
        COUNT(*) as total_teams,
        COUNT(DISTINCT region) as total_regions,
        AVG(founded) as avg_founded_year
      FROM teams
    `;
    const result = await query(sql);
    return result[0];
  }
}

module.exports = Team;