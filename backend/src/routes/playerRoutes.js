const express = require('express');
const PlayerController = require('../controllers/playerController');

const router = express.Router();

// 获取所有选手
router.get('/', PlayerController.getAllPlayers);

// 获取选手统计信息
router.get('/stats', PlayerController.getPlayerStats);

// 获取精选选手
router.get('/featured', PlayerController.getFeaturedPlayers);

// 搜索选手
router.get('/search', PlayerController.searchPlayers);

// 根据位置获取选手
router.get('/position/:position', PlayerController.getPlayersByPosition);

// 根据战队获取选手
router.get('/team/:teamId', PlayerController.getPlayersByTeam);

// 创建新选手
router.post('/', PlayerController.createPlayer);

// 根据ID获取选手
router.get('/:id', PlayerController.getPlayerById);

// 添加选手成就
router.post('/:id/achievements', PlayerController.addAchievement);

// 更新选手信息
router.put('/:id', PlayerController.updatePlayer);

// 删除选手
router.delete('/:id', PlayerController.deletePlayer);

module.exports = router;