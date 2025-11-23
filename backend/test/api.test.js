const request = require('supertest');
const app = require('../src/app');

describe('LOL Player Profile API Tests', () => {
  let server;

  beforeAll(async () => {
    // 启动测试服务器
    server = app.listen(0); // 使用随机端口
  });

  afterAll(async () => {
    // 关闭服务器
    if (server) {
      await new Promise((resolve) => {
        server.close(resolve);
      });
    }
  });

  describe('Health Check', () => {
    test('GET /health should return 200', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('API服务运行正常');
    });
  });

  describe('API Info', () => {
    test('GET / should return API information', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toContain('LOL Player Profile API');
      expect(response.body.endpoints).toBeDefined();
    });
  });

  describe('Teams API', () => {
    test('GET /api/v1/teams should return teams list', async () => {
      const response = await request(app)
        .get('/api/v1/teams')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.count).toBeDefined();
    });

    test('GET /api/v1/teams/regions should return regions list', async () => {
      const response = await request(app)
        .get('/api/v1/teams/regions')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    test('GET /api/v1/teams/stats should return team statistics', async () => {
      const response = await request(app)
        .get('/api/v1/teams/stats')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
      expect(response.body.data.total_teams).toBeDefined();
    });

    test('GET /api/v1/teams/nonexistent should return 404', async () => {
      const response = await request(app)
        .get('/api/v1/teams/nonexistent')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('战队不存在');
    });
  });

  describe('Players API', () => {
    test('GET /api/v1/players should return players list', async () => {
      const response = await request(app)
        .get('/api/v1/players')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.count).toBeDefined();
    });

    test('GET /api/v1/players/featured should return featured players', async () => {
      const response = await request(app)
        .get('/api/v1/players/featured')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    test('GET /api/v1/players/search should require search term', async () => {
      const response = await request(app)
        .get('/api/v1/players/search')
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('搜索关键词不能为空');
    });

    test('GET /api/v1/players/search?q=test should return search results', async () => {
      const response = await request(app)
        .get('/api/v1/players/search?q=test')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.query).toBeDefined();
    });

    test('GET /api/v1/players/stats should return player statistics', async () => {
      const response = await request(app)
        .get('/api/v1/players/stats')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
      expect(response.body.data.total_players).toBeDefined();
      expect(response.body.data.positions).toBeDefined();
    });

    test('GET /api/v1/players/position/Mid should return mid laners', async () => {
      const response = await request(app)
        .get('/api/v1/players/position/Mid')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('Matches API', () => {
    test('GET /api/v1/matches should return matches list', async () => {
      const response = await request(app)
        .get('/api/v1/matches')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.count).toBeDefined();
    });

    test('GET /api/v1/matches/recent should return recent matches', async () => {
      const response = await request(app)
        .get('/api/v1/matches/recent')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    test('GET /api/v1/matches/tournaments should return tournaments list', async () => {
      const response = await request(app)
        .get('/api/v1/matches/tournaments')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    test('GET /api/v1/matches/status/completed should return completed matches', async () => {
      const response = await request(app)
        .get('/api/v1/matches/status/completed')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    test('GET /api/v1/matches/stats should return match statistics', async () => {
      const response = await request(app)
        .get('/api/v1/matches/stats')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
      expect(response.body.data.total_matches).toBeDefined();
    });
  });

  describe('Error Handling', () => {
    test('GET /nonexistent should return 404', async () => {
      const response = await request(app)
        .get('/nonexistent')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('接口不存在');
    });

    test('POST /api/v1/teams without data should return 400', async () => {
      const response = await request(app)
        .post('/api/v1/teams')
        .send({})
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('缺少必需字段');
    });

    test('POST /api/v1/players without data should return 400', async () => {
      const response = await request(app)
        .post('/api/v1/players')
        .send({})
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('缺少必需字段');
    });

    test('POST /api/v1/matches without data should return 400', async () => {
      const response = await request(app)
        .post('/api/v1/matches')
        .send({})
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error).toContain('缺少必需字段');
    });
  });

  describe('CORS Headers', () => {
    test('should include CORS headers', async () => {
      const response = await request(app)
        .get('/api/v1/teams')
        .expect(200);

      expect(response.headers['access-control-allow-origin']).toBeDefined();
    });
  });

  describe('Rate Limiting', () => {
    test('should handle rate limiting', async () => {
      // 这个测试可能需要调整，取决于速率限制配置
      const promises = Array(10).fill().map(() => 
        request(app).get('/api/v1/teams')
      );

      const responses = await Promise.all(promises);
      
      // 至少前几个请求应该成功
      expect(responses[0].status).toBe(200);
      expect(responses[1].status).toBe(200);
    });
  });
});

// 集成测试 - 测试完整的工作流程
describe('Integration Tests', () => {
  test('Complete workflow: create team -> create player -> get player details', async () => {
    // 1. 创建战队
    const teamResponse = await request(app)
      .post('/api/v1/teams')
      .send({
        id: 'team:test',
        name: 'Test Team',
        region: 'LCK',
        founded: 2024,
        logo: '🧪',
        description: 'Test team for integration testing'
      })
      .expect(201);

    expect(teamResponse.body.success).toBe(true);

    // 2. 创建选手
    const playerResponse = await request(app)
      .post('/api/v1/players')
      .send({
        id: 'player:test',
        name: 'TestPlayer',
        real_name: 'Test Player',
        position: 'Mid',
        team_id: 'team:test',
        nationality: '🇺🇸 Test',
        age: 25,
        bio: 'Test player for integration testing'
      })
      .expect(201);

    expect(playerResponse.body.success).toBe(true);

    // 3. 获取选手详情
    const playerDetailsResponse = await request(app)
      .get('/api/v1/players/player:test')
      .expect(200);

    expect(playerDetailsResponse.body.success).toBe(true);
    expect(playerDetailsResponse.body.data.name).toBe('TestPlayer');
    expect(playerDetailsResponse.body.data.team_name).toBe('Test Team');

    // 4. 获取战队选手列表
    const teamPlayersResponse = await request(app)
      .get('/api/v1/teams/team:test/players')
      .expect(200);

    expect(teamPlayersResponse.body.success).toBe(true);
    expect(teamPlayersResponse.body.data.players).toHaveLength(1);
    expect(teamPlayersResponse.body.data.players[0].name).toBe('TestPlayer');

    // 5. 清理测试数据
    await request(app)
      .delete('/api/v1/players/player:test')
      .expect(200);

    await request(app)
      .delete('/api/v1/teams/team:test')
      .expect(200);
  });
});