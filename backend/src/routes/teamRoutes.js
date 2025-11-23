const express = require('express');
const TeamController = require('../controllers/teamController');

const router = express.Router();

// 获取所有战队
router.get('/', TeamController.getAllTeams);

// 获取战队统计信息
router.get('/stats', TeamController.getTeamStats);

// 获取所有赛区
router.get('/regions', TeamController.getRegions);

// 根据赛区获取战队
router.get('/region/:region', TeamController.getTeamsByRegion);

// 创建新战队
router.post('/', TeamController.createTeam);

// 根据ID获取战队
router.get('/:id', TeamController.getTeamById);

// 获取战队及其选手信息
router.get('/:id/players', TeamController.getTeamWithPlayers);

// 更新战队信息
router.put('/:id', TeamController.updateTeam);

// 删除战队
router.delete('/:id', TeamController.deleteTeam);

module.exports = router;