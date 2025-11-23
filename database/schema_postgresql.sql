-- LOL Player Profile Website Database Schema (PostgreSQL Compatible)
-- 创建数据库和表结构

-- 创建数据库（如果需要）
-- CREATE DATABASE lol_player_profile;

-- 使用数据库
-- \c lol_player_profile;

-- 1. 战队表
CREATE TABLE IF NOT EXISTS teams (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    region VARCHAR(50) NOT NULL,
    founded INTEGER NOT NULL, -- PostgreSQL中YEAR类型对应INTEGER
    logo VARCHAR(10) DEFAULT '🏆',
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. 选手表
CREATE TABLE IF NOT EXISTS players (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    real_name VARCHAR(100) NOT NULL,
    position VARCHAR(20) NOT NULL,
    team_id VARCHAR(50) REFERENCES teams(id) ON DELETE SET NULL,
    nationality VARCHAR(50) NOT NULL,
    age SMALLINT NOT NULL,
    image VARCHAR(500),
    bio TEXT,
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT check_player_position CHECK (position IN ('Top', 'Jungle', 'Mid', 'ADC', 'Support')),
    CONSTRAINT check_player_age CHECK (age > 0)
);

-- 3. 比赛表
CREATE TABLE IF NOT EXISTS matches (
    id VARCHAR(50) PRIMARY KEY,
    tournament VARCHAR(100) NOT NULL,
    date DATE NOT NULL,
    team1_id VARCHAR(50) NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
    team2_id VARCHAR(50) NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
    team1_score SMALLINT DEFAULT 0,
    team2_score SMALLINT DEFAULT 0,
    result VARCHAR(100),
    status VARCHAR(20) DEFAULT 'upcoming',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT check_team1_score CHECK (team1_score >= 0),
    CONSTRAINT check_team2_score CHECK (team2_score >= 0),
    CONSTRAINT check_match_status CHECK (status IN ('upcoming', 'live', 'completed')),
    CONSTRAINT check_different_teams CHECK (team1_id != team2_id)
);

-- 4. 选手成就表
CREATE TABLE IF NOT EXISTS player_achievements (
    id SERIAL PRIMARY KEY, -- PostgreSQL中使用SERIAL自增
    player_id VARCHAR(50) NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    achievement VARCHAR(200) NOT NULL,
    year INTEGER, -- PostgreSQL中YEAR类型对应INTEGER
    tournament VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. 比赛选手统计表（可选）
CREATE TABLE IF NOT EXISTS match_player_stats (
    id SERIAL PRIMARY KEY,
    match_id VARCHAR(50) NOT NULL REFERENCES matches(id) ON DELETE CASCADE,
    player_id VARCHAR(50) NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    team_id VARCHAR(50) NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
    kills INTEGER DEFAULT 0,
    deaths INTEGER DEFAULT 0,
    assists INTEGER DEFAULT 0,
    cs INTEGER DEFAULT 0,
    gold INTEGER DEFAULT 0,
    champion VARCHAR(50),
    win BOOLEAN,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT check_kills CHECK (kills >= 0),
    CONSTRAINT check_deaths CHECK (deaths >= 0),
    CONSTRAINT check_assists CHECK (assists >= 0),
    CONSTRAINT check_cs CHECK (cs >= 0),
    CONSTRAINT check_gold CHECK (gold >= 0)
);

-- 6. 赛区表
CREATE TABLE IF NOT EXISTS regions (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(10) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. 用户表
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    avatar VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. 用户收藏表
CREATE TABLE IF NOT EXISTS user_favorites (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    player_id VARCHAR(50) REFERENCES players(id) ON DELETE CASCADE,
    team_id VARCHAR(50) REFERENCES teams(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT check_favorites CHECK (player_id IS NOT NULL OR team_id IS NOT NULL), -- 至少收藏一个
    UNIQUE (user_id, player_id),
    UNIQUE (user_id, team_id)
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_teams_region ON teams(region);
CREATE INDEX IF NOT EXISTS idx_players_team ON players(team_id);
CREATE INDEX IF NOT EXISTS idx_players_position ON players(position);
CREATE INDEX IF NOT EXISTS idx_players_featured ON players(featured);
CREATE INDEX IF NOT EXISTS idx_players_name ON players(name);
CREATE INDEX IF NOT EXISTS idx_matches_date ON matches(date);
CREATE INDEX IF NOT EXISTS idx_matches_status ON matches(status);
CREATE INDEX IF NOT EXISTS idx_matches_tournament ON matches(tournament);
CREATE INDEX IF NOT EXISTS idx_matches_teams ON matches(team1_id, team2_id);
CREATE INDEX IF NOT EXISTS idx_player_achievements_player ON player_achievements(player_id);
CREATE INDEX IF NOT EXISTS idx_player_achievements_year ON player_achievements(year);
CREATE INDEX IF NOT EXISTS idx_match_player_stats ON match_player_stats(match_id, player_id);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_user_favorites_user ON user_favorites(user_id);

-- PostgreSQL触发器函数：自动更新updated_at字段
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 为需要的表创建触发器
CREATE TRIGGER update_teams_updated_at 
    BEFORE UPDATE ON teams 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_players_updated_at 
    BEFORE UPDATE ON players 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_matches_updated_at 
    BEFORE UPDATE ON matches 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- 插入初始数据
INSERT INTO regions (id, name, code, description) VALUES
('lck', 'League of Legends Champions Korea', 'LCK', '韩国顶级联赛'),
('lpl', 'League of Legends Pro League', 'LPL', '中国顶级联赛'),
('lec', 'League of Legends European Championship', 'LEC', '欧洲顶级联赛'),
('lcs', 'League of Legends Championship Series', 'LCS', '北美顶级联赛'),
('pcs', 'Pacific Championship Series', 'PCS', '太平洋赛区联赛'),
('vcs', 'Vietnam Championship Series', 'VCS', '越南赛区联赛')
ON CONFLICT (id) DO NOTHING;

-- 插入战队数据
INSERT INTO teams (id, name, region, founded, logo, description) VALUES
('team:t4', 'T1', 'LCK', 2012, '🏆', 'T1是韩国最具传奇色彩的战队之一，曾多次获得世界冠军。'),
('team:gen', 'Gen.G', 'LCK', 2017, '⚡', 'Gen.G是LCK顶级战队，以强大的团队配合著称。'),
('team:jdg', 'JD Gaming', 'LPL', 2017, '🔥', 'JDG是LPL豪门战队，实力强劲。'),
('team:blg', 'Bilibili Gaming', 'LPL', 2017, '💙', 'BLG是中国新兴强队，近年来表现出色。'),
('team:g2', 'G2 Esports', 'LEC', 2014, '🌟', 'G2是欧洲最成功的战队，以创新打法闻名。'),
('team:tes', 'Top Esports', 'LPL', 2019, '⚔️', 'TES是LPL强队，拥有强大的个人能力。'),
('team:dwg', 'DWG KIA', 'LCK', 2020, '🐉', 'DWG是LCK传统强队，打法凶悍。'),
('team:fnc', 'Fnatic', 'LEC', 2011, '🦊', 'Fnatic是欧洲老牌战队，历史悠久。')
ON CONFLICT (id) DO NOTHING;

-- 插入选手数据
INSERT INTO players (id, name, real_name, position, team_id, nationality, age, image, bio, featured) VALUES
('player:faker', 'Faker', 'Lee Sang-hyeok', 'Mid', 'team:t4', '🇰🇷 韩国', 27, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400', 'Faker被誉为英雄联盟史上最伟大的选手，职业生涯充满传奇。', true),
('player:zeus', 'Zeus', 'Choi Woo-je', 'Top', 'team:t4', '🇰🇷 韩国', 20, 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400', 'T1的新生代上单，以激进的打法和强大的对线能力著称。', true),
('player:keria', 'Keria', 'Ryu Min-seok', 'Support', 'team:t4', '🇰🇷 韩国', 21, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', '天才辅助选手，游走能力出众。', false),
('player:chovy', 'Chovy', 'Jeong Ji-hoon', 'Mid', 'team:gen', '🇰🇷 韩国', 23, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400', '公认的对线之王，个人实力极强的中单选手。', true),
('player:ruler', 'Ruler', 'Park Jae-hyuk', 'ADC', 'team:jdg', '🇰🇷 韩国', 26, 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400', '稳定可靠的ADC选手，团战输出能力出色。', false),
('player:knight', 'Knight', 'Zhuo Ding', 'Mid', 'team:blg', '🇨🇳 中国', 24, 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400', 'LPL顶级中单选手，操作细腻。', false),
('player:bin', 'Bin', 'Chen Ze-Bin', 'Top', 'team:blg', '🇨🇳 中国', 22, 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400', '激进的上单选手，擅长凯瑞型英雄。', false),
('player:caps', 'Caps', 'Rasmus Winther', 'Mid', 'team:g2', '🇩🇰 丹麦', 24, 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400', '欧洲最具统治力的中单选手，打法多变。', true),
('player:the_shy', 'TheShy', 'Kang Seung-rok', 'Top', 'team:tes', '🇰🇷 韩国', 25, 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400', '传奇上单选手，个人能力极强。', false),
('player:jkl', 'JackeyLove', 'Yu Wen-Bo', 'ADC', 'team:tes', '🇨🇳 中国', 23, 'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=400', '激进型ADC选手，操作犀利。', false)
ON CONFLICT (id) DO NOTHING;

-- 插入选手成就数据
INSERT INTO player_achievements (player_id, achievement, year, tournament) VALUES
('player:faker', '世界冠军', 2013, 'World Championship'),
('player:faker', '世界冠军', 2015, 'World Championship'),
('player:faker', '世界冠军', 2016, 'World Championship'),
('player:faker', '世界冠军', 2023, 'World Championship'),
('player:faker', 'MSI冠军', 2016, 'Mid-Season Invitational'),
('player:faker', 'MSI冠军', 2017, 'Mid-Season Invitational'),
('player:zeus', '世界冠军', 2023, 'World Championship'),
('player:chovy', 'LCK冠军', 2022, 'LCK Summer'),
('player:ruler', '世界冠军', 2017, 'World Championship'),
('player:caps', 'MSI冠军', 2019, 'Mid-Season Invitational')
ON CONFLICT DO NOTHING;

-- 插入比赛数据
INSERT INTO matches (id, tournament, date, team1_id, team2_id, team1_score, team2_score, result, status) VALUES
('match:1', '2023 世界总决赛', '2023-11-19', 'team:t4', 'team:gen', 3, 0, 'T1 获胜', 'completed'),
('match:2', 'LCK Spring 2024', '2024-03-15', 'team:t4', 'team:gen', 2, 3, 'Gen.G 获胜', 'completed'),
('match:3', 'LPL Summer 2024', '2024-08-20', 'team:jdg', 'team:blg', 1, 3, 'BLG 获胜', 'completed'),
('match:4', 'MSI 2024', '2024-05-10', 'team:t4', 'team:blg', 0, 0, 'TBD', 'upcoming'),
('match:5', 'LEC Spring 2024', '2024-04-20', 'team:g2', 'team:fnc', 3, 1, 'G2 获胜', 'completed'),
('match:6', 'LCK Summer 2024', '2024-07-15', 'team:gen', 'team:dwg', 3, 2, 'Gen.G 获胜', 'completed')
ON CONFLICT (id) DO NOTHING;

-- 创建视图

-- 选手详情视图（包含战队信息）
CREATE OR REPLACE VIEW player_details AS
SELECT 
    p.id,
    p.name,
    p.real_name,
    p.position,
    p.team_id,
    t.name as team_name,
    t.region as team_region,
    p.nationality,
    p.age,
    p.image,
    p.bio,
    p.featured,
    p.created_at,
    p.updated_at
FROM players p
LEFT JOIN teams t ON p.team_id = t.id;

-- 比赛详情视图（包含战队信息）
CREATE OR REPLACE VIEW match_details AS
SELECT 
    m.id,
    m.tournament,
    m.date,
    m.team1_id,
    t1.name as team1_name,
    t1.logo as team1_logo,
    m.team2_id,
    t2.name as team2_name,
    t2.logo as team2_logo,
    m.team1_score,
    m.team2_score,
    m.result,
    m.status,
    m.created_at,
    m.updated_at
FROM matches m
LEFT JOIN teams t1 ON m.team1_id = t1.id
LEFT JOIN teams t2 ON m.team2_id = t2.id;

-- 战队选手统计视图
CREATE OR REPLACE VIEW team_player_stats AS
SELECT 
    t.id as team_id,
    t.name as team_name,
    t.region,
    COUNT(p.id) as player_count,
    STRING_AGG(DISTINCT p.position, ', ') as positions,
    AVG(p.age) as average_age
FROM teams t
LEFT JOIN players p ON t.id = p.team_id
GROUP BY t.id, t.name, t.region;