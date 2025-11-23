require('dotenv').config();
const { query } = require('../config/database');

async function seedDatabase() {
  try {
    console.log('🌱 开始数据库种子数据填充...');
    
    // 检查是否已有数据
    const existingTeams = await query('SELECT COUNT(*) as count FROM teams');
    const existingPlayers = await query('SELECT COUNT(*) as count FROM players');
    
    if (existingTeams[0].count > 0 || existingPlayers[0].count > 0) {
      console.log('⚠️  数据库中已有数据，跳过种子数据填充');
      console.log(`   战队: ${existingTeams[0].count} 个`);
      console.log(`   选手: ${existingPlayers[0].count} 个`);
      return;
    }
    
    // 插入赛区数据
    console.log('📍 插入赛区数据...');
    await query(`
      INSERT INTO regions (id, name, code, description) VALUES
      ('lck', 'League of Legends Champions Korea', 'LCK', '韩国顶级联赛'),
      ('lpl', 'League of Legends Pro League', 'LPL', '中国顶级联赛'),
      ('lec', 'League of Legends European Championship', 'LEC', '欧洲顶级联赛'),
      ('lcs', 'League of Legends Championship Series', 'LCS', '北美顶级联赛'),
      ('pcs', 'Pacific Championship Series', 'PCS', '太平洋赛区联赛'),
      ('vcs', 'Vietnam Championship Series', 'VCS', '越南赛区联赛')
    `);
    
    // 插入战队数据
    console.log('🏆 插入战队数据...');
    await query(`
      INSERT INTO teams (id, name, region, founded, logo, description) VALUES
      ('team:t4', 'T1', 'LCK', 2012, '🏆', 'T1是韩国最具传奇色彩的战队之一，曾多次获得世界冠军。'),
      ('team:gen', 'Gen.G', 'LCK', 2017, '⚡', 'Gen.G是LCK顶级战队，以强大的团队配合著称。'),
      ('team:jdg', 'JD Gaming', 'LPL', 2017, '🔥', 'JDG是LPL豪门战队，实力强劲。'),
      ('team:blg', 'Bilibili Gaming', 'LPL', 2017, '💙', 'BLG是中国新兴强队，近年来表现出色。'),
      ('team:g2', 'G2 Esports', 'LEC', 2014, '🌟', 'G2是欧洲最成功的战队，以创新打法闻名。'),
      ('team:tes', 'Top Esports', 'LPL', 2019, '⚔️', 'TES是LPL强队，拥有强大的个人能力。'),
      ('team:dwg', 'DWG KIA', 'LCK', 2020, '🐉', 'DWG是LCK传统强队，打法凶悍。'),
      ('team:fnc', 'Fnatic', 'LEC', 2011, '🦊', 'Fnatic是欧洲老牌战队，历史悠久。')
    `);
    
    // 插入选手数据
    console.log('👤 插入选手数据...');
    await query(`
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
    `);
    
    // 插入选手成就数据
    console.log('🏅 插入选手成就数据...');
    await query(`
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
    `);
    
    // 插入比赛数据
    console.log('⚔️ 插入比赛数据...');
    await query(`
      INSERT INTO matches (id, tournament, date, team1_id, team2_id, team1_score, team2_score, result, status) VALUES
      ('match:1', '2023 世界总决赛', '2023-11-19', 'team:t4', 'team:gen', 3, 0, 'T1 获胜', 'completed'),
      ('match:2', 'LCK Spring 2024', '2024-03-15', 'team:t4', 'team:gen', 2, 3, 'Gen.G 获胜', 'completed'),
      ('match:3', 'LPL Summer 2024', '2024-08-20', 'team:jdg', 'team:blg', 1, 3, 'BLG 获胜', 'completed'),
      ('match:4', 'MSI 2024', '2024-05-10', 'team:t4', 'team:blg', 0, 0, 'TBD', 'upcoming'),
      ('match:5', 'LEC Spring 2024', '2024-04-20', 'team:g2', 'team:fnc', 3, 1, 'G2 获胜', 'completed'),
      ('match:6', 'LCK Summer 2024', '2024-07-15', 'team:gen', 'team:dwg', 3, 2, 'Gen.G 获胜', 'completed')
    `);
    
    console.log('🎉 种子数据填充完成！');
    
    // 显示统计信息
    const stats = await query(`
      SELECT 
        (SELECT COUNT(*) FROM teams) as teams_count,
        (SELECT COUNT(*) FROM players) as players_count,
        (SELECT COUNT(*) FROM matches) as matches_count,
        (SELECT COUNT(*) FROM player_achievements) as achievements_count
    `);
    
    console.log('📊 数据统计:');
    console.log(`   战队: ${stats[0].teams_count} 个`);
    console.log(`   选手: ${stats[0].players_count} 个`);
    console.log(`   比赛: ${stats[0].matches_count} 场`);
    console.log(`   成就: ${stats[0].achievements_count} 个`);
    
  } catch (error) {
    console.error('❌ 种子数据填充失败:', error);
    process.exit(1);
  }
}

// 如果直接运行此文件，则执行种子数据填充
if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };