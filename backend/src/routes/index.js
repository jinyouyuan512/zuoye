const express = require('express');
const teamRoutes = require('./teamRoutes');
const playerRoutes = require('./playerRoutes');
const matchRoutes = require('./matchRoutes');

const router = express.Router();

// API版本前缀
const API_VERSION = '/api/v1';

// 健康检查
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API服务运行正常',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// 注册路由
router.use(`${API_VERSION}/teams`, teamRoutes);
router.use(`${API_VERSION}/players`, playerRoutes);
router.use(`${API_VERSION}/matches`, matchRoutes);

// API文档路由
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'LOL Player Profile API',
    version: '1.0.0',
    endpoints: {
      teams: `${API_VERSION}/teams`,
      players: `${API_VERSION}/players`,
      matches: `${API_VERSION}/matches`,
      health: '/health'
    },
    documentation: 'https://github.com/your-repo/lol-player-profile-api'
  });
});

// 404处理
router.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: '接口不存在',
    message: `无法找到 ${req.method} ${req.originalUrl} 接口`
  });
});

module.exports = router;