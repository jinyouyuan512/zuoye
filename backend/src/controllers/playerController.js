const Player = require('../models/Player');

class PlayerController {
  // 获取所有选手
  static async getAllPlayers(req, res) {
    try {
      const players = await Player.getAll();
      res.json({
        success: true,
        data: players,
        count: players.length
      });
    } catch (error) {
      console.error('获取选手列表失败:', error);
      res.status(500).json({
        success: false,
        error: '获取选手列表失败',
        message: error.message
      });
    }
  }

  // 根据ID获取选手
  static async getPlayerById(req, res) {
    try {
      const { id } = req.params;
      const player = await Player.getById(id);
      
      if (!player) {
        return res.status(404).json({
          success: false,
          error: '选手不存在'
        });
      }

      // 获取选手成就
      const achievements = await Player.getAchievements(id);
      
      res.json({
        success: true,
        data: {
          ...player,
          achievements
        }
      });
    } catch (error) {
      console.error('获取选手详情失败:', error);
      res.status(500).json({
        success: false,
        error: '获取选手详情失败',
        message: error.message
      });
    }
  }

  // 获取精选选手
  static async getFeaturedPlayers(req, res) {
    try {
      const players = await Player.getFeatured();
      res.json({
        success: true,
        data: players,
        count: players.length
      });
    } catch (error) {
      console.error('获取精选选手失败:', error);
      res.status(500).json({
        success: false,
        error: '获取精选选手失败',
        message: error.message
      });
    }
  }

  // 根据位置获取选手
  static async getPlayersByPosition(req, res) {
    try {
      const { position } = req.params;
      const players = await Player.getByPosition(position);
      
      res.json({
        success: true,
        data: players,
        count: players.length
      });
    } catch (error) {
      console.error('获取位置选手失败:', error);
      res.status(500).json({
        success: false,
        error: '获取位置选手失败',
        message: error.message
      });
    }
  }

  // 根据战队获取选手
  static async getPlayersByTeam(req, res) {
    try {
      const { teamId } = req.params;
      const players = await Player.getByTeam(teamId);
      
      res.json({
        success: true,
        data: players,
        count: players.length
      });
    } catch (error) {
      console.error('获取战队选手失败:', error);
      res.status(500).json({
        success: false,
        error: '获取战队选手失败',
        message: error.message
      });
    }
  }

  // 搜索选手
  static async searchPlayers(req, res) {
    try {
      const { 
        q: searchTerm, 
        position, 
        team_id: teamId 
      } = req.query;

      if (!searchTerm) {
        return res.status(400).json({
          success: false,
          error: '搜索关键词不能为空'
        });
      }

      const players = await Player.search(searchTerm, position, teamId);
      
      res.json({
        success: true,
        data: players,
        count: players.length,
        query: {
          searchTerm,
          position,
          teamId
        }
      });
    } catch (error) {
      console.error('搜索选手失败:', error);
      res.status(500).json({
        success: false,
        error: '搜索选手失败',
        message: error.message
      });
    }
  }

  // 创建新选手
  static async createPlayer(req, res) {
    try {
      const playerData = req.body;
      
      // 验证必需字段
      const requiredFields = ['id', 'name', 'real_name', 'position', 'nationality', 'age'];
      const missingFields = requiredFields.filter(field => !playerData[field]);
      
      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          error: `缺少必需字段: ${missingFields.join(', ')}`
        });
      }

      const result = await Player.create(playerData);
      
      res.status(201).json({
        success: true,
        message: '选手创建成功',
        data: {
          id: playerData.id,
          insertId: result
        }
      });
    } catch (error) {
      console.error('创建选手失败:', error);
      
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: '选手ID已存在'
        });
      }
      
      res.status(500).json({
        success: false,
        error: '创建选手失败',
        message: error.message
      });
    }
  }

  // 更新选手信息
  static async updatePlayer(req, res) {
    try {
      const { id } = req.params;
      const playerData = req.body;
      
      const result = await Player.update(id, playerData);
      
      if (!result) {
        return res.status(404).json({
          success: false,
          error: '选手不存在'
        });
      }

      res.json({
        success: true,
        message: '选手信息更新成功'
      });
    } catch (error) {
      console.error('更新选手失败:', error);
      res.status(500).json({
        success: false,
        error: '更新选手失败',
        message: error.message
      });
    }
  }

  // 删除选手
  static async deletePlayer(req, res) {
    try {
      const { id } = req.params;
      
      const result = await Player.delete(id);
      
      if (!result) {
        return res.status(404).json({
          success: false,
          error: '选手不存在'
        });
      }

      res.json({
        success: true,
        message: '选手删除成功'
      });
    } catch (error) {
      console.error('删除选手失败:', error);
      res.status(500).json({
        success: false,
        error: '删除选手失败',
        message: error.message
      });
    }
  }

  // 添加选手成就
  static async addAchievement(req, res) {
    try {
      const { id } = req.params;
      const achievementData = req.body;
      
      // 验证必需字段
      if (!achievementData.achievement) {
        return res.status(400).json({
          success: false,
          error: '成就内容不能为空'
        });
      }

      const result = await Player.addAchievement(id, achievementData);
      
      res.status(201).json({
        success: true,
        message: '成就添加成功',
        data: {
          id: result
        }
      });
    } catch (error) {
      console.error('添加成就失败:', error);
      res.status(500).json({
        success: false,
        error: '添加成就失败',
        message: error.message
      });
    }
  }

  // 获取选手统计信息
  static async getPlayerStats(req, res) {
    try {
      const stats = await Player.getStats();
      const positionStats = await Player.getPositionStats();
      
      res.json({
        success: true,
        data: {
          ...stats,
          positions: positionStats
        }
      });
    } catch (error) {
      console.error('获取选手统计失败:', error);
      res.status(500).json({
        success: false,
        error: '获取选手统计失败',
        message: error.message
      });
    }
  }
}

module.exports = PlayerController;