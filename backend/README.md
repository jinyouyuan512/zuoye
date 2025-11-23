# LOL Player Profile Backend API

这是英雄联盟选手资料网站的后端API服务，提供完整的选手、战队和比赛数据管理功能。

## 🚀 功能特性

- **战队管理**: 增删改查战队信息，支持赛区分类
- **选手管理**: 完整的选手信息管理，包括成就系统
- **比赛管理**: 比赛数据记录和统计
- **搜索功能**: 支持多条件搜索选手
- **数据统计**: 提供各种统计信息
- **RESTful API**: 标准的REST API设计
- **错误处理**: 完善的错误处理机制
- **安全性**: 包含安全中间件和速率限制

## 📋 技术栈

- **Node.js** - JavaScript运行时
- **Express.js** - Web框架
- **MySQL** - 关系型数据库
- **JWT** - 身份认证（预留）
- **Helmet** - 安全中间件
- **CORS** - 跨域资源共享
- **Morgan** - 请求日志
- **Compression** - 响应压缩
- **Rate Limiting** - 速率限制

## 🛠️ 安装和配置

### 1. 克隆项目
```bash
git clone <repository-url>
cd lol-player-profile-website/backend
```

### 2. 安装依赖
```bash
npm install
```

### 3. 环境配置
复制环境变量模板：
```bash
cp .env.example .env
```

编辑 `.env` 文件，配置数据库连接等信息：
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=lol_player_profile
DB_USER=root
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 4. 数据库设置
确保MySQL服务正在运行，然后创建数据库：
```sql
CREATE DATABASE lol_player_profile CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 5. 运行数据库迁移
```bash
npm run migrate
```

### 6. 填充种子数据（可选）
```bash
npm run seed
```

### 7. 启动服务
```bash
# 开发模式
npm run dev

# 生产模式
npm start
```

## 📚 API文档

### 基础信息
- **基础URL**: `http://localhost:3000`
- **API版本**: `v1`
- **数据格式**: `JSON`

### 通用响应格式
```json
{
  "success": true,
  "data": {},
  "count": 0,
  "message": "操作成功"
}
```

错误响应格式：
```json
{
  "success": false,
  "error": "错误类型",
  "message": "详细错误信息"
}
```

### 主要接口

#### 战队相关
- `GET /api/v1/teams` - 获取所有战队
- `GET /api/v1/teams/:id` - 获取指定战队
- `GET /api/v1/teams/:id/players` - 获取战队选手
- `GET /api/v1/teams/region/:region` - 按赛区获取战队
- `GET /api/v1/teams/regions` - 获取所有赛区
- `POST /api/v1/teams` - 创建战队
- `PUT /api/v1/teams/:id` - 更新战队
- `DELETE /api/v1/teams/:id` - 删除战队

#### 选手相关
- `GET /api/v1/players` - 获取所有选手
- `GET /api/v1/players/:id` - 获取指定选手
- `GET /api/v1/players/featured` - 获取精选选手
- `GET /api/v1/players/search?q=关键词` - 搜索选手
- `GET /api/v1/players/position/:position` - 按位置获取选手
- `GET /api/v1/players/team/:teamId` - 获取战队选手
- `POST /api/v1/players` - 创建选手
- `PUT /api/v1/players/:id` - 更新选手
- `DELETE /api/v1/players/:id` - 删除选手
- `POST /api/v1/players/:id/achievements` - 添加选手成就

#### 比赛相关
- `GET /api/v1/matches` - 获取所有比赛
- `GET /api/v1/matches/:id` - 获取指定比赛
- `GET /api/v1/matches/recent` - 获取近期比赛
- `GET /api/v1/matches/status/:status` - 按状态获取比赛
- `GET /api/v1/matches/team/:teamId` - 获取战队比赛
- `GET /api/v1/matches/tournament/:tournament` - 按赛事获取比赛
- `POST /api/v1/matches` - 创建比赛
- `PUT /api/v1/matches/:id` - 更新比赛
- `PATCH /api/v1/matches/:id/score` - 更新比分
- `DELETE /api/v1/matches/:id` - 删除比赛

#### 统计信息
- `GET /api/v1/teams/stats` - 战队统计
- `GET /api/v1/players/stats` - 选手统计
- `GET /api/v1/matches/stats` - 比赛统计

#### 其他
- `GET /health` - 健康检查
- `GET /` - API信息

## 🗄️ 数据库结构

### 主要表结构

#### teams (战队表)
- `id` - 战队ID (主键)
- `name` - 战队名称
- `region` - 赛区
- `founded` - 成立年份
- `logo` - 战队图标
- `description` - 战队描述

#### players (选手表)
- `id` - 选手ID (主键)
- `name` - 选手名称
- `real_name` - 真实姓名
- `position` - 位置 (Top/Jungle/Mid/ADC/Support)
- `team_id` - 所属战队ID (外键)
- `nationality` - 国籍
- `age` - 年龄
- `image` - 头像URL
- `bio` - 个人简介
- `featured` - 是否精选

#### matches (比赛表)
- `id` - 比赛ID (主键)
- `tournament` - 赛事名称
- `date` - 比赛日期
- `team1_id` - 战队1 ID (外键)
- `team2_id` - 战队2 ID (外键)
- `team1_score` - 战队1得分
- `team2_score` - 战队2得分
- `result` - 比赛结果
- `status` - 比赛状态 (upcoming/live/completed)

#### player_achievements (选手成就表)
- `id` - 成就ID (主键)
- `player_id` - 选手ID (外键)
- `achievement` - 成就描述
- `year` - 获得年份
- `tournament` - 赛事

## 🔧 开发指南

### 项目结构
```
backend/
├── src/
│   ├── app.js              # 应用入口
│   ├── config/
│   │   └── database.js     # 数据库配置
│   ├── controllers/        # 控制器
│   ├── middleware/         # 中间件
│   ├── models/            # 数据模型
│   ├── routes/            # 路由定义
│   └── database/          # 数据库脚本
├── package.json
└── README.md
```

### 添加新功能
1. 在 `models/` 中创建数据模型
2. 在 `controllers/` 中创建控制器
3. 在 `routes/` 中定义路由
4. 在 `app.js` 中注册路由

### 错误处理
项目使用统一的错误处理机制，所有错误都会通过 `errorHandler` 中间件处理。

### 日志记录
使用 Morgan 记录HTTP请求日志，错误信息会输出到控制台。

## 🧪 测试

```bash
# 运行测试
npm test

# 运行测试覆盖率
npm run test:coverage
```

## 🚀 部署

### 生产环境配置
1. 设置环境变量 `NODE_ENV=production`
2. 配置生产数据库连接
3. 使用进程管理器（如 PM2）
4. 配置反向代理（如 Nginx）

### Docker 部署
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 📝 更新日志

### v1.0.0
- 初始版本发布
- 完整的CRUD功能
- 基础的搜索和统计功能
- 完善的错误处理

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 Issue
- 发送邮件
- 项目讨论区

## 🙏 致谢

感谢所有为这个项目做出贡献的开发者和用户！