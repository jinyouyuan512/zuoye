import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors());
app.use('*', logger(console.log));

// Create Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Initialize data
async function initializeData() {
  try {
    // Check if data already exists
    const existingPlayers = await kv.getByPrefix('player:');
    if (existingPlayers.length > 0) {
      console.log('Data already initialized');
      return;
    }

    // Initialize teams
    const teams = [
      {
        id: 'team:t4',
        name: 'T1',
        region: 'LCK',
        founded: '2012',
        logo: '🏆',
        description: 'T1是韩国最具传奇色彩的战队之一，曾多次获得世界冠军。'
      },
      {
        id: 'team:gen',
        name: 'Gen.G',
        region: 'LCK',
        founded: '2017',
        logo: '⚡',
        description: 'Gen.G是LCK顶级战队，以强大的团队配合著称。'
      },
      {
        id: 'team:jdg',
        name: 'JD Gaming',
        region: 'LPL',
        founded: '2017',
        logo: '🔥',
        description: 'JDG是LPL豪门战队，实力强劲。'
      },
      {
        id: 'team:blg',
        name: 'Bilibili Gaming',
        region: 'LPL',
        founded: '2017',
        logo: '💙',
        description: 'BLG是中国新兴强队，近年来表现出色。'
      },
      {
        id: 'team:g2',
        name: 'G2 Esports',
        region: 'LEC',
        founded: '2014',
        logo: '🌟',
        description: 'G2是欧洲最成功的战队，以创新打法闻名。'
      }
    ];

    for (const team of teams) {
      await kv.set(team.id, team);
    }

    // Initialize players
    const players = [
      {
        id: 'player:faker',
        name: 'Faker',
        realName: 'Lee Sang-hyeok',
        position: 'Mid',
        teamId: 'team:t4',
        nationality: '🇰🇷 韩国',
        age: 27,
        achievements: ['3x世界冠军', '2x MSI冠军', 'LCK联赛10冠'],
        image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400',
        bio: 'Faker被誉为英雄联盟史上最伟大的选手，职业生涯充满传奇。',
        featured: true
      },
      {
        id: 'player:zeus',
        name: 'Zeus',
        realName: 'Choi Woo-je',
        position: 'Top',
        teamId: 'team:t4',
        nationality: '🇰🇷 韩国',
        age: 20,
        achievements: ['世界冠军', 'LCK联赛冠军'],
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
        bio: 'T1的新生代上单，以激进的打法和强大的对线能力著称。',
        featured: true
      },
      {
        id: 'player:keria',
        name: 'Keria',
        realName: 'Ryu Min-seok',
        position: 'Support',
        teamId: 'team:t4',
        nationality: '🇰🇷 韩国',
        age: 21,
        achievements: ['世界冠军', 'LCK联赛冠军'],
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
        bio: '天才辅助选手，游走能力出众。',
        featured: false
      },
      {
        id: 'player:chovy',
        name: 'Chovy',
        realName: 'Jeong Ji-hoon',
        position: 'Mid',
        teamId: 'team:gen',
        nationality: '🇰🇷 韩国',
        age: 23,
        achievements: ['LCK联赛冠军', '多次最佳选手'],
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
        bio: '公认的对线之王，个人实力极强的中单选手。',
        featured: true
      },
      {
        id: 'player:ruler',
        name: 'Ruler',
        realName: 'Park Jae-hyuk',
        position: 'ADC',
        teamId: 'team:jdg',
        nationality: '🇰🇷 韩国',
        age: 26,
        achievements: ['世界冠军', 'LPL联赛冠军'],
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
        bio: '稳定可靠的ADC选手，团战输出能力出色。',
        featured: false
      },
      {
        id: 'player:knight',
        name: 'Knight',
        realName: 'Zhuo Ding',
        position: 'Mid',
        teamId: 'team:blg',
        nationality: '🇨🇳 中国',
        age: 24,
        achievements: ['LPL联赛冠军', '多次最佳选手'],
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
        bio: 'LPL顶级中单选手，操作细腻。',
        featured: false
      },
      {
        id: 'player:bin',
        name: 'Bin',
        realName: 'Chen Ze-Bin',
        position: 'Top',
        teamId: 'team:blg',
        nationality: '🇨🇳 中国',
        age: 22,
        achievements: ['LPL联赛冠军', '世界赛四强'],
        image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
        bio: '激进的上单选手，擅长凯瑞型英雄。',
        featured: false
      },
      {
        id: 'player:caps',
        name: 'Caps',
        realName: 'Rasmus Winther',
        position: 'Mid',
        teamId: 'team:g2',
        nationality: '🇩🇰 丹麦',
        age: 24,
        achievements: ['MSI冠军', '多次LEC冠军'],
        image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400',
        bio: '欧洲最具统治力的中单选手，打法多变。',
        featured: true
      }
    ];

    for (const player of players) {
      await kv.set(player.id, player);
    }

    // Initialize matches
    const matches = [
      {
        id: 'match:1',
        tournament: '2023 世界总决赛',
        date: '2023-11-19',
        team1Id: 'team:t4',
        team2Id: 'team:gen',
        team1Score: 3,
        team2Score: 0,
        result: 'T1 获胜',
        status: 'completed'
      },
      {
        id: 'match:2',
        tournament: 'LCK Spring 2024',
        date: '2024-03-15',
        team1Id: 'team:t4',
        team2Id: 'team:gen',
        team1Score: 2,
        team2Score: 3,
        result: 'Gen.G 获胜',
        status: 'completed'
      },
      {
        id: 'match:3',
        tournament: 'LPL Summer 2024',
        date: '2024-08-20',
        team1Id: 'team:jdg',
        team2Id: 'team:blg',
        team1Score: 1,
        team2Score: 3,
        result: 'BLG 获胜',
        status: 'completed'
      },
      {
        id: 'match:4',
        tournament: 'MSI 2024',
        date: '2024-05-10',
        team1Id: 'team:t4',
        team2Id: 'team:blg',
        team1Score: 0,
        team2Score: 0,
        result: 'TBD',
        status: 'upcoming'
      }
    ];

    for (const match of matches) {
      await kv.set(match.id, match);
    }

    console.log('Data initialized successfully');
  } catch (error) {
    console.error('Error initializing data:', error);
  }
}

// Initialize data on startup
initializeData();

// Get all teams
app.get('/make-server-4e67719b/teams', async (c) => {
  try {
    const teams = await kv.getByPrefix('team:');
    return c.json({ success: true, data: teams });
  } catch (error) {
    console.error('Error fetching teams:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get team by ID
app.get('/make-server-4e67719b/teams/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const team = await kv.get(`team:${id}`);
    if (!team) {
      return c.json({ success: false, error: 'Team not found' }, 404);
    }
    return c.json({ success: true, data: team });
  } catch (error) {
    console.error('Error fetching team:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get all players
app.get('/make-server-4e67719b/players', async (c) => {
  try {
    const players = await kv.getByPrefix('player:');
    return c.json({ success: true, data: players });
  } catch (error) {
    console.error('Error fetching players:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get player by ID
app.get('/make-server-4e67719b/players/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const player = await kv.get(`player:${id}`);
    if (!player) {
      return c.json({ success: false, error: 'Player not found' }, 404);
    }
    return c.json({ success: true, data: player });
  } catch (error) {
    console.error('Error fetching player:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get featured players
app.get('/make-server-4e67719b/players/featured', async (c) => {
  try {
    const allPlayers = await kv.getByPrefix('player:');
    const featured = allPlayers.filter((p: any) => p.featured);
    return c.json({ success: true, data: featured });
  } catch (error) {
    console.error('Error fetching featured players:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get all matches
app.get('/make-server-4e67719b/matches', async (c) => {
  try {
    const matches = await kv.getByPrefix('match:');
    return c.json({ success: true, data: matches });
  } catch (error) {
    console.error('Error fetching matches:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get match by ID
app.get('/make-server-4e67719b/matches/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const match = await kv.get(`match:${id}`);
    if (!match) {
      return c.json({ success: false, error: 'Match not found' }, 404);
    }
    return c.json({ success: true, data: match });
  } catch (error) {
    console.error('Error fetching match:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Health check
app.get('/make-server-4e67719b/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

Deno.serve(app.fetch);
