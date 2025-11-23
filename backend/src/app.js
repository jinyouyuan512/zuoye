require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');

// 导入路由和中间件
const routes = require('./routes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { testConnection } = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

// 安全中间件
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// CORS配置
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = process.env.CORS_ORIGIN 
      ? process.env.CORS_ORIGIN.split(',')
      : ['http://localhost:5173', 'http://localhost:3000'];
    
    // 允许没有origin的请求（如移动应用）
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('不被CORS策略允许'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};

app.use(cors(corsOptions));

// 压缩响应
app.use(compression());

// 请求日志
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('combined'));
}

// 请求体解析
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 速率限制
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15分钟
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // 限制每个IP 100个请求
  message: {
    success: false,
    error: '请求过于频繁',
    message: '您的请求过于频繁，请稍后再试'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api', limiter);

// 信任代理（用于获取真实IP）
app.set('trust proxy', 1);

// 请求时间戳中间件
app.use((req, res, next) => {
  req.timestamp = new Date().toISOString();
  res.setHeader('X-Response-Time', req.timestamp);
  next();
});

// API路由
app.use('/', routes);

// 404处理
app.use(notFoundHandler);

// 错误处理中间件
app.use(errorHandler);

// 启动服务器
async function startServer() {
  try {
    // 测试数据库连接
    const dbConnected = await testConnection();
    if (!dbConnected) {
      console.warn('⚠️  数据库连接失败，某些功能可能无法正常工作');
    }

    // 启动HTTP服务器
    const server = app.listen(PORT, () => {
      console.log(`
🚀 LOL Player Profile API Server Started!

📍 Server: http://localhost:${PORT}
🌍 Environment: ${process.env.NODE_ENV || 'development'}
📊 Database: ${dbConnected ? '✅ Connected' : '❌ Disconnected'}
📚 API Documentation: http://localhost:${PORT}/
🏥 Health Check: http://localhost:${PORT}/health

Available Endpoints:
  • Teams: http://localhost:${PORT}/api/v1/teams
  • Players: http://localhost:${PORT}/api/v1/players  
  • Matches: http://localhost:${PORT}/api/v1/matches

Press Ctrl+C to stop the server
      `);
    });

    // 优雅关闭处理
    const gracefulShutdown = (signal) => {
      console.log(`\n📡 收到 ${signal} 信号，正在优雅关闭服务器...`);
      
      server.close(() => {
        console.log('✅ HTTP服务器已关闭');
        
        // 关闭数据库连接
        const { closePool } = require('./config/database');
        closePool().then(() => {
          console.log('✅ 数据库连接池已关闭');
          process.exit(0);
        }).catch((error) => {
          console.error('❌ 关闭数据库连接时出错:', error);
          process.exit(1);
        });
      });

      // 强制关闭超时
      setTimeout(() => {
        console.error('❌ 强制关闭服务器');
        process.exit(1);
      }, 10000);
    };

    // 监听关闭信号
    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    // 处理未捕获的异常
    process.on('uncaughtException', (error) => {
      console.error('❌ 未捕获的异常:', error);
      gracefulShutdown('uncaughtException');
    });

    process.on('unhandledRejection', (reason, promise) => {
      console.error('❌ 未处理的Promise拒绝:', reason);
      console.error('Promise:', promise);
      gracefulShutdown('unhandledRejection');
    });

    return server;
  } catch (error) {
    console.error('❌ 启动服务器失败:', error);
    process.exit(1);
  }
}

// 如果直接运行此文件，则启动服务器
if (require.main === module) {
  startServer();
}

module.exports = app;