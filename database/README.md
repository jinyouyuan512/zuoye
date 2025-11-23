# LOL Player Profile Database

这是英雄联盟选手资料网站的数据库设计文档。

## 📊 数据库概览

数据库包含以下主要实体：
- **战队 (Teams)** - 电竞战队信息
- **选手 (Players)** - 职业选手信息  
- **比赛 (Matches)** - 比赛记录和结果
- **成就 (Achievements)** - 选手成就记录
- **赛区 (Regions)** - 赛区信息

## 🗄️ 表结构详解

### 1. teams (战队表)

存储电竞战队的基本信息。

| 字段名 | 类型 | 约束 | 描述 |
|--------|------|------|------|
| id | VARCHAR(50) | PRIMARY KEY | 战队唯一标识符 |
| name | VARCHAR(100) | NOT NULL | 战队名称 |
| region | VARCHAR(50) | NOT NULL | 所属赛区 |
| founded | YEAR | NOT NULL | 成立年份 |
| logo | VARCHAR(10) | DEFAULT '🏆' | 战队图标 (emoji) |
| description | TEXT | | 战队描述 |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新时间 |

**索引:**
- `idx_region` - 按赛区查询优化

### 2. players (选手表)

存储职业选手的详细信息。

| 字段名 | 类型 | 约束 | 描述 |
|--------|------|------|------|
| id | VARCHAR(50) | PRIMARY KEY | 选手唯一标识符 |
| name | VARCHAR(100) | NOT NULL | 选手游戏ID |
| real_name | VARCHAR(100) | NOT NULL | 真实姓名 |
| position | ENUM | NOT NULL | 位置 (Top/Jungle/Mid/ADC/Support) |
| team_id | VARCHAR(50) | FOREIGN KEY | 所属战队ID |
| nationality | VARCHAR(50) | NOT NULL | 国籍 |
| age | TINYINT UNSIGNED | NOT NULL | 年龄 |
| image | VARCHAR(500) | | 头像URL |
| bio | TEXT | | 个人简介 |
| featured | BOOLEAN | DEFAULT FALSE | 是否精选选手 |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新时间 |

**索引:**
- `idx_team` - 按战队查询优化
- `idx_position` - 按位置查询优化
- `idx_featured` - 精选选手查询优化
- `idx_name` - 按姓名查询优化

**外键:**
- `team_id` → `teams.id` (ON DELETE SET NULL)

### 3. matches (比赛表)

存储比赛记录和结果信息。

| 字段名 | 类型 | 约束 | 描述 |
|--------|------|------|------|
| id | VARCHAR(50) | PRIMARY KEY | 比赛唯一标识符 |
| tournament | VARCHAR(100) | NOT NULL | 赛事名称 |
| date | DATE | NOT NULL | 比赛日期 |
| team1_id | VARCHAR(50) | FOREIGN KEY | 战队1 ID |
| team2_id | VARCHAR(50) | FOREIGN KEY | 战队2 ID |
| team1_score | TINYINT UNSIGNED | DEFAULT 0 | 战队1得分 |
| team2_score | TINYINT UNSIGNED | DEFAULT 0 | 战队2得分 |
| result | VARCHAR(100) | | 比赛结果描述 |
| status | ENUM | DEFAULT 'upcoming' | 比赛状态 (upcoming/live/completed) |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新时间 |

**索引:**
- `idx_date` - 按日期查询优化
- `idx_status` - 按状态查询优化
- `idx_tournament` - 按赛事查询优化
- `idx_teams` - 按战队查询优化

**外键:**
- `team1_id` → `teams.id` (ON DELETE CASCADE)
- `team2_id` → `teams.id` (ON DELETE CASCADE)

### 4. player_achievements (选手成就表)

存储选手的成就记录。

| 字段名 | 类型 | 约束 | 描述 |
|--------|------|------|------|
| id | INT | AUTO_INCREMENT PRIMARY KEY | 成就记录ID |
| player_id | VARCHAR(50) | FOREIGN KEY | 选手ID |
| achievement | VARCHAR(200) | NOT NULL | 成就描述 |
| year | YEAR | | 获得年份 |
| tournament | VARCHAR(100) | | 相关赛事 |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

**索引:**
- `idx_player` - 按选手查询优化
- `idx_year` - 按年份查询优化

**外键:**
- `player_id` → `players.id` (ON DELETE CASCADE)

### 5. match_player_stats (比赛选手统计表) - 可选

存储选手在具体比赛中的表现数据。

| 字段名 | 类型 | 约束 | 描述 |
|--------|------|------|------|
| id | INT | AUTO_INCREMENT PRIMARY KEY | 统计记录ID |
| match_id | VARCHAR(50) | FOREIGN KEY | 比赛ID |
| player_id | VARCHAR(50) | FOREIGN KEY | 选手ID |
| team_id | VARCHAR(50) | FOREIGN KEY | 战队ID |
| kills | INT | DEFAULT 0 | 击杀数 |
| deaths | INT | DEFAULT 0 | 死亡数 |
| assists | INT | DEFAULT 0 | 助攻数 |
| cs | INT | DEFAULT 0 | 补刀数 |
| gold | INT | DEFAULT 0 | 金币数 |
| champion | VARCHAR(50) | | 使用英雄 |
| win | BOOLEAN | | 是否获胜 |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

**外键:**
- `match_id` → `matches.id` (ON DELETE CASCADE)
- `player_id` → `players.id` (ON DELETE CASCADE)
- `team_id` → `teams.id` (ON DELETE CASCADE)

### 6. regions (赛区表) - 可选

存储赛区详细信息。

| 字段名 | 类型 | 约束 | 描述 |
|--------|------|------|------|
| id | VARCHAR(50) | PRIMARY KEY | 赛区ID |
| name | VARCHAR(100) | NOT NULL | 赛区名称 |
| code | VARCHAR(10) | UNIQUE NOT NULL | 赛区代码 |
| description | TEXT | | 赛区描述 |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

### 7. users (用户表) - 可选

存储用户信息，用于用户管理和收藏功能。

| 字段名 | 类型 | 约束 | 描述 |
|--------|------|------|------|
| id | INT | AUTO_INCREMENT PRIMARY KEY | 用户ID |
| username | VARCHAR(50) | UNIQUE NOT NULL | 用户名 |
| email | VARCHAR(100) | UNIQUE NOT NULL | 邮箱 |
| password_hash | VARCHAR(255) | NOT NULL | 密码哈希 |
| avatar | VARCHAR(500) | | 头像URL |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新时间 |

### 8. user_favorites (用户收藏表) - 可选

存储用户的收藏记录。

| 字段名 | 类型 | 约束 | 描述 |
|--------|------|------|------|
| id | INT | AUTO_INCREMENT PRIMARY KEY | 收藏记录ID |
| user_id | INT | FOREIGN KEY | 用户ID |
| player_id | VARCHAR(50) | FOREIGN KEY | 选手ID |
| team_id | VARCHAR(50) | FOREIGN KEY | 战队ID |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 创建时间 |

**唯一约束:**
- `unique_user_player` - 用户对选手的唯一收藏
- `unique_user_team` - 用户对战队的唯一收藏

## 🎯 视图 (Views)

### 1. player_details (选手详情视图)

包含选手及其战队信息的完整视图。

```sql
CREATE VIEW player_details AS
SELECT 
    p.id, p.name, p.real_name, p.position, p.team_id, 
    t.name as team_name, t.region as team_region,
    p.nationality, p.age, p.image, p.bio, p.featured,
    p.created_at, p.updated_at
FROM players p
LEFT JOIN teams t ON p.team_id = t.id;
```

### 2. match_details (比赛详情视图)

包含比赛及其战队信息的完整视图。

```sql
CREATE VIEW match_details AS
SELECT 
    m.id, m.tournament, m.date, m.team1_id, m.team2_id,
    t1.name as team1_name, t1.logo as team1_logo,
    t2.name as team2_name, t2.logo as team2_logo,
    m.team1_score, m.team2_score, m.result, m.status,
    m.created_at, m.updated_at
FROM matches m
LEFT JOIN teams t1 ON m.team1_id = t1.id
LEFT JOIN teams t2 ON m.team2_id = t2.id;
```

### 3. team_player_stats (战队选手统计视图)

战队及其选手统计信息视图。

```sql
CREATE VIEW team_player_stats AS
SELECT 
    t.id as team_id, t.name as team_name, t.region,
    COUNT(p.id) as player_count,
    GROUP_CONCAT(DISTINCT p.position) as positions,
    AVG(p.age) as average_age
FROM teams t
LEFT JOIN players p ON t.id = p.team_id
GROUP BY t.id, t.name, t.region;
```

## 📈 数据关系图

```
regions (1) ──── (N) teams
teams (1) ────── (N) players
teams (1) ────── (N) matches (as team1)
teams (1) ────── (N) matches (as team2)
players (1) ──── (N) player_achievements
matches (1) ──── (N) match_player_stats
players (1) ──── (N) match_player_stats
teams (1) ────── (N) match_player_stats

users (1) ────── (N) user_favorites
players (1) ──── (N) user_favorites
teams (1) ────── (N) user_favorites
```

## 🔧 使用说明

### 数据库版本兼容性

本项目支持多种数据库系统：

- **MySQL**: 使用 `schema_mysql.sql` 
- **PostgreSQL**: 使用 `schema_postgresql.sql`
- **SQLite**: 可以适配，需要调整语法

### MySQL使用说明

#### 1. 创建数据库
```sql
CREATE DATABASE lol_player_profile CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE lol_player_profile;
```

#### 2. 执行建表脚本
```bash
# 方法1: 直接执行SQL文件
mysql -u username -p lol_player_profile < database/schema_mysql.sql

# 方法2: 使用后端提供的迁移脚本
cd backend
npm run migrate
```

#### 3. 填充初始数据
```bash
# 如果SQL文件中没有包含数据，使用种子脚本
npm run seed
```

### PostgreSQL使用说明

#### 1. 创建数据库
```sql
CREATE DATABASE lol_player_profile;
\c lol_player_profile;
```

#### 2. 执行建表脚本
```bash
# 使用psql执行SQL文件
psql -U username -d lol_player_profile -f database/schema_postgresql.sql
```

#### 3. 验证安装
```sql
-- 检查表是否创建成功
\dt

-- 检查触发器
\df update_updated_at_column

-- 检查数据
SELECT COUNT(*) FROM teams;
SELECT COUNT(*) FROM players;
SELECT COUNT(*) FROM matches;
```

### 环境配置

#### MySQL配置 (.env)
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=lol_player_profile
DB_USER=root
DB_PASSWORD=your_password
DB_DIALECT=mysql
```

#### PostgreSQL配置 (.env)
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=lol_player_profile
DB_USER=postgres
DB_PASSWORD=your_password
DB_DIALECT=postgres
```

### 4. 备份数据库
```bash
mysqldump -u username -p lol_player_profile > backup.sql
```

### 5. 恢复数据库
```bash
mysql -u username -p lol_player_profile < backup.sql
```

## 📊 性能优化建议

1. **索引优化**
   - 为常用查询字段添加索引
   - 使用复合索引优化多字段查询
   - 定期分析索引使用情况

2. **查询优化**
   - 使用视图简化复杂查询
   - 避免SELECT *，只查询需要的字段
   - 使用LIMIT限制结果集大小

3. **数据归档**
   - 定期归档历史比赛数据
   - 考虑分区表处理大量历史数据

4. **缓存策略**
   - 缓存常用查询结果
   - 使用Redis缓存热点数据

## 🔒 数据安全

1. **访问控制**
   - 使用最小权限原则
   - 定期更新数据库密码
   - 限制数据库访问IP

2. **数据备份**
   - 定期备份数据库
   - 测试备份恢复流程
   - 异地备份重要数据

3. **数据完整性**
   - 使用外键约束保证数据一致性
   - 定期检查数据完整性
   - 实施数据验证规则

## 📝 版本历史

### v1.0.0
- 初始数据库设计
- 基础表结构创建
- 种子数据填充
- 视图和索引优化

## 🤝 贡献指南

1. 修改数据库结构时，请更新此文档
2. 新增表需要包含完整的字段说明
3. 重要修改需要提供迁移脚本
4. 遵循命名规范和最佳实践

## 📞 联系方式

如有数据库相关问题，请联系开发团队。