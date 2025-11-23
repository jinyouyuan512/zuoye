const Team = require('../models/Team');

class TeamController {
  // 获取所有战队
  static async getAllTeams(req, res) {
    try {
      const teams = await Team.getAll();
      res.json({
        success: true,
        data: teams,
        count: teams.length
      });
    } catch (error) {
      console.error('获取战队列表失败:', error);
      res.status(500).json({
        success: false,
        error: '获取战队列表失败',
        message: error.message
      });
    }
  }

  // 根据ID获取战队
  static async getTeamById(req, res) {
    try {
      const { id } = req.params;
      const team = await Team.getById(id);
      
      if (!team) {
        return res.status(404).json({
          success: false,
          error: '战队不存在'
        });
      }

      res.json({
        success: true,
        data: team
      });
    } catch (error) {
      console.error('获取战队详情失败:', error);
      res.status(500).json({
        success: false,
        error: '获取战队详情失败',
        message: error.message
      });
    }
  }

  // 获取战队及其选手信息
  static async getTeamWithPlayers(req, res) {
    try {
      const { id } = req.params;
      const result = await Team.getWithPlayers(id);
      
      if (!result.team) {
        return res.status(404).json({
          success: false,
          error: '战队不存在'
        });
      }

      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('获取战队及选手信息失败:', error);
      res.status(500).json({
        success: false,
        error: '获取战队及选手信息失败',
        message: error.message
      });
    }
  }

  // 根据赛区获取战队
  static async getTeamsByRegion(req, res) {
    try {
      const { region } = req.params;
      const teams = await Team.getByRegion(region);
      
      res.json({
        success: true,
        data: teams,
        count: teams.length
      });
    } catch (error) {
      console.error('获取赛区战队失败:', error);
      res.status(500).json({
        success: false,
        error: '获取赛区战队失败',
        message: error.message
      });
    }
  }

  // 创建新战队
  static async createTeam(req, res) {
    try {
      const teamData = req.body;
      
      // 验证必需字段
      if (!teamData.id || !teamData.name || !teamData.region) {
        return res.status(400).json({
          success: false,
          error: '缺少必需字段: id, name, region'
        });
      }

      const result = await Team.create(teamData);
      
      res.status(201).json({
        success: true,
        message: '战队创建成功',
        data: {
          id: teamData.id,
          insertId: result
        }
      });
    } catch (error) {
      console.error('创建战队失败:', error);
      
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: '战队ID已存在'
        });
      }
      
      res.status(500).json({
        success: false,
        error: '创建战队失败',
        message: error.message
      });
    }
  }

  // 更新战队信息
  static async updateTeam(req, res) {
    try {
      const { id } = req.params;
      const teamData = req.body;
      
      const result = await Team.update(id, teamData);
      
      if (!result) {
        return res.status(404).json({
          success: false,
          error: '战队不存在'
        });
      }

      res.json({
        success: true,
        message: '战队信息更新成功'
      });
    } catch (error) {
      console.error('更新战队失败:', error);
      res.status(500).json({
        success: false,
        error: '更新战队失败',
        message: error.message
      });
    }
  }

  // 删除战队
  static async deleteTeam(req, res) {
    try {
      const { id } = req.params;
      
      const result = await Team.delete(id);
      
      if (!result) {
        return res.status(404).json({
          success: false,
          error: '战队不存在'
        });
      }

      res.json({
        success: true,
        message: '战队删除成功'
      });
    } catch (error) {
      console.error('删除战队失败:', error);
      res.status(500).json({
        success: false,
        error: '删除战队失败',
        message: error.message
      });
    }
  }

  // 获取所有赛区
  static async getRegions(req, res) {
    try {
      const regions = await Team.getRegions();
      
      res.json({
        success: true,
        data: regions,
        count: regions.length
      });
    } catch (error) {
      console.error('获取赛区列表失败:', error);
      res.status(500).json({
        success: false,
        error: '获取赛区列表失败',
        message: error.message
      });
    }
  }

  // 获取战队统计信息
  static async getTeamStats(req, res) {
    try {
      const stats = await Team.getStats();
      
      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      console.error('获取战队统计失败:', error);
      res.status(500).json({
        success: false,
        error: '获取战队统计失败',
        message: error.message
      });
    }
  }
}

module.exports = TeamController;