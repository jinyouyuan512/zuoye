const express = require('express');
const MatchController = require('../controllers/matchController');

const router = express.Router();

// 获取所有比赛
router.get('/', MatchController.getAllMatches);

// 获取比赛统计信息
router.get('/stats', MatchController.getMatchStats);

// 获取近期比赛
router.get('/recent', MatchController.getRecentMatches);

// 获取所有赛事
router.get('/tournaments', MatchController.getTournaments);

// 根据状态获取比赛
router.get('/status/:status', MatchController.getMatchesByStatus);

// 根据战队获取比赛
router.get('/team/:teamId', MatchController.getMatchesByTeam);

// 根据赛事获取比赛
router.get('/tournament/:tournament', MatchController.getMatchesByTournament);

// 获取战队对战记录
router.get('/head-to-head/:team1Id/:team2Id', MatchController.getHeadToHead);

// 创建新比赛
router.post('/', MatchController.createMatch);

// 根据ID获取比赛
router.get('/:id', MatchController.getMatchById);

// 更新比赛信息
router.put('/:id', MatchController.updateMatch);

// 更新比赛比分
router.patch('/:id/score', MatchController.updateMatchScore);

// 删除比赛
router.delete('/:id', MatchController.deleteMatch);

module.exports = router;