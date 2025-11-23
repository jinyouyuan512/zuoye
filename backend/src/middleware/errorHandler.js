const errorHandler = (err, req, res, next) => {
  console.error('错误详情:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    timestamp: new Date().toISOString()
  });

  // 默认错误响应
  let error = {
    success: false,
    error: '服务器内部错误',
    message: process.env.NODE_ENV === 'development' ? err.message : '请求处理失败'
  };

  // MySQL错误处理
  if (err.code) {
    switch (err.code) {
      case 'ER_DUP_ENTRY':
        error = {
          success: false,
          error: '数据重复',
          message: '该记录已存在'
        };
        return res.status(409).json(error);
      
      case 'ER_NO_REFERENCED_ROW_2':
        error = {
          success: false,
          error: '外键约束错误',
          message: '引用的记录不存在'
        };
        return res.status(400).json(error);
      
      case 'ER_ROW_IS_REFERENCED_2':
        error = {
          success: false,
          error: '外键约束错误',
          message: '无法删除，该记录被其他记录引用'
        };
        return res.status(400).json(error);
      
      case 'ER_BAD_NULL_ERROR':
        error = {
          success: false,
          error: '数据验证错误',
          message: '必填字段不能为空'
        };
        return res.status(400).json(error);
      
      case 'ER_NO_SUCH_TABLE':
        error = {
          success: false,
          error: '数据库错误',
          message: '数据表不存在'
        };
        return res.status(500).json(error);
      
      case 'ECONNREFUSED':
        error = {
          success: false,
          error: '数据库连接错误',
          message: '无法连接到数据库'
        };
        return res.status(500).json(error);
    }
  }

  // JWT错误处理
  if (err.name === 'JsonWebTokenError') {
    error = {
      success: false,
      error: '认证错误',
      message: '无效的访问令牌'
    };
    return res.status(401).json(error);
  }

  if (err.name === 'TokenExpiredError') {
    error = {
      success: false,
      error: '认证错误',
      message: '访问令牌已过期'
    };
    return res.status(401).json(error);
  }

  // 验证错误处理
  if (err.name === 'ValidationError') {
    error = {
      success: false,
      error: '数据验证错误',
      message: err.message || '请求数据格式不正确'
    };
    return res.status(400).json(error);
  }

  // 语法错误处理
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    error = {
      success: false,
      error: '请求格式错误',
      message: '请求数据格式不正确'
    };
    return res.status(400).json(error);
  }

  // 根据错误类型设置状态码
  let statusCode = 500;
  if (err.status) {
    statusCode = err.status;
  } else if (err.statusCode) {
    statusCode = err.statusCode;
  }

  res.status(statusCode).json(error);
};

// 404错误处理
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    error: '接口不存在',
    message: `无法找到 ${req.method} ${req.originalUrl} 接口`,
    availableEndpoints: {
      teams: '/api/v1/teams',
      players: '/api/v1/players',
      matches: '/api/v1/matches',
      health: '/health'
    }
  });
};

// 异步错误包装器
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = {
  errorHandler,
  notFoundHandler,
  asyncHandler
};