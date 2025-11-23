const Match = require('../models/Match');

class MatchController {
  // 获取所有比赛
  static async getAllMatches(req, res) {
    try {
      const matches = await Match.getAll();
      res.json({
        success: true,
        data: matches,
        count: matches.length
      });
    } catch (error) {
      console.error('获取比赛列表失败:', error);
      res.status(500).json({
        success: false,
        error: '获取比赛列表失败',
        message: error.message
      });
    }
  }

  // 根据ID获取比赛
  static async getMatchById(req, res) {
    try {
      const { id } = req.params;
      const match = await Match.getById(id);
      
      if (!match) {
        return res.status(404).json({
          success: false,
          error: '比赛不存在'
        });
      }

      res.json({
        success: true,
        data: match
      });
    } catch (error) {
      console.error('获取比赛详情失败:', error);
      res.status(500).json({
        success: false,
        error: '获取比赛详情失败',
        message: error.message
      });
    }
  }

  // 获取近期比赛
  static async getRecentMatches(req, res) {
    try {
      const limit = parseInt(req.query.limit) || 10;
      const matches = await Match.getRecent(limit);
      
      res.json({
        success: true,
        data: matches,
        count: matches.length
      });
    } catch (error) {
      console.error('获取近期比赛失败:', error);
      res.status(500).json({
        success: false,
        error: '获取近期比赛失败',
        message: error.message
      });
    }
  }

  // 根据状态获取比赛
  static async getMatchesByStatus(req, res) {
    try {
      const { status } = req.params;
      const matches = await Match.getByStatus(status);
      
      res.json({
        success: true,
        data: matches,
        count: matches.length
      });
    } catch (error) {
      console.error('获取状态比赛失败:', error);
      res.status(500).json({
        success: false,
        error: '获取状态比赛失败',
        message: error.message
      });
    }
  }

  // 根据战队获取比赛
  static async getMatchesByTeam(req, res) {
    try {
      const { teamId } = req.params;
      const limit = parseInt(req.query.limit) || 20;
      const matches = await Match.getByTeam(teamId, limit);
      
      res.json({
        success: true,
        data: matches,
        count: matches.length
      });
    } catch (error) {
      console.error('获取战队比赛失败:', error);
      res.status(500).json({
        success: false,
        error: '获取战队比赛失败',
        message: error.message
      });
    }
  }

  // 根据赛事获取比赛
  static async getMatchesByTournament(req, res) {
    try {
      const { tournament } = req.params;
      const matches = await Match.getByTournament(tournament);
      
      res.json({
        success: true,
        data: matches,
        count: matches.length
      });
    } catch (error) {
      console.error('获取赛事比赛失败:', error);
      res.status(500).json({
        success: false,
        error: '获取赛事比赛失败',
        message: error.message
      });
    }
  }

  // 创建新比赛
  static async createMatch(req, res) {
    try {
      const matchData = req.body;
      
      // 验证必需字段
      const requiredFields = ['id', 'tournament', 'date', 'team1_id', 'team2_id'];
      const missingFields = requiredFields.filter(field => !matchData[field]);
      
      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          error: `缺少必需字段: ${missingFields.join(', ')}`
        });
      }

      // 检查是否为同一战队
      if (matchData.team1_id === matchData.team2_id) {
        return res.status(400).json({
          success: false,
          error: '不能为同一战队创建比赛'
        });
      }

      const result = await Match.create(matchData);
      
      res.status(201).json({
        success: true,
        message: '比赛创建成功',
        data: {
          id: matchData.id,
          insertId: result
        }
      });
    } catch (error) {
      console.error('创建比赛失败:', error);
      
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          error: '比赛ID已存在'
        });
      }
      
      res.status(500).json({
        success: false,
        error: '创建比赛失败',
        message: error.message
      });
    }
  }

  // 更新比赛信息
  static async updateMatch(req, res) {
    try {
      const { id } = req.params;
      const matchData = req.body;
      
      // 检查是否为同一战队
      if (matchData.team1_id && matchData.team2_id && matchData.team1_id === matchData.team2_id) {
        return res.status(400).json({
          success: false,
          error: '不能为同一战队创建比赛'
        });
      }
      
      const result = await Match.update(id, matchData);
      
      if (!result) {
        return res.status(404).json({
          success: false,
          error: '比赛不存在'
        });
      }

      res.json({
        success: true,
        message: '比赛信息更新成功'
      });
    } catch (error) {
      console.error('更新比赛失败:', error);
      res.status(500).json({
        success: false,
        error: '更新比赛失败',
        message: error.message
      });
    }
  }

  // 更新比赛比分
  static async updateMatchScore(req, res) {
    try {
      const { id } = req.params;
      const { team1_score, team2_score, result, status } = req.body;
      
      if (team1_score === undefined || team2_score === undefined) {
        return res.status(400).json({
          success: false,
          error: '比分不能为空'
        });
      }

      const matchResult = await Match.updateScore(id, team1_score, team2_score, result, status);
      
      if (!matchResult) {
        return res.status(404).json({
          success: false,
          error: '比赛不存在'
        });
      }

      res.json({
        success: true,
        message: '比赛比分更新成功'
      });
    } catch (error) {
      console.error('更新比赛比分失败:', error);
      res.status(500).json({
        success: false,
        error: '更新比赛比分失败',
        message: error.message
      });
    }
  }

  // 删除比赛
  static async deleteMatch(req, res) {
    try {
      const { id } = req.params;
      
      const result = await Match.delete(id);
      
      if (!result) {
        return res.status(404).json({
          success: false,
          error: '比赛不存在'
        });
      }

      res.json({
        success: true,
        message: '比赛删除成功'
      });
    } catch (error) {
      console.error('删除比赛失败:', error);
      res.status(500).json({
        success: false,
        error: '删除比赛失败',
        message: error.message
      });
    }
  }

  // 获取比赛统计信息
  static async getMatchStats(req, res) {
    try {
      const stats = await Match.getStats();
      
      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      console.error('获取比赛统计失败:', error);
      res.status(500).json({
        success: false,
        error: '获取比赛统计失败',
        message: error.message
      });
    }
  }

  // 获取战队对战记录
  static async getHeadToHead(req, res) {
    try {
      const { team1Id, team2Id } = req.params;
      
      if (team1Id === team2Id) {
        return res.status(400).json({
          success: false,
          error: '不能查询同一战队的对战记录'
        });
      }

      const matches = await Match.getHeadToHead(team1Id, team2Id);
      
      res.json({
        success: true,
        data: matches,
        count: matches.length
      });
    } catch (error) {
      console.error('获取对战记录失败:', error);
      res.status(500).json({
        success: false,
        error: '获取对战记录失败',
        message: error.message
      });
    }
  }

  // 获取所有赛事
  static async getTournaments(req, res) {
    try {
      const tournaments = await Match.getTournaments();
      
      res.json({
        success: true,
        data: tournaments,
        count: tournaments.length
      });
    } catch (error) {
      console.error('获取赛事列表失败:', error);
      res.status(500).json({
        success: false,
        error: '获取赛事列表失败',
        message: error.message
      });
    }
  }
}

module.exports = MatchController;