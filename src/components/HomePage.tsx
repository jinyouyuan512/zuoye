import { useEffect, useState } from 'react';
import { Trophy, Calendar, ArrowRight, TrendingUp, Users, Target } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { playerService, matchService, teamService, statsService } from '../services/supabaseService';
import { Player, Match, Team } from '../lib/supabase';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HomePage() {
  const [featuredPlayers, setFeaturedPlayers] = useState<Player[]>([]);
  const [recentMatches, setRecentMatches] = useState<Match[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalTeams: 0,
    totalPlayers: 0,
    totalMatches: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch featured players
      const playersData = await playerService.getFeaturedPlayers();
      setFeaturedPlayers(playersData.slice(0, 4)); // 限制显示4个精选选手

      // Fetch teams
      const teamsData = await teamService.getAllTeams();
      setTeams(teamsData);

      // Fetch recent matches
      const matchesData = await matchService.getRecentMatches(4); // 获取最近4场比赛
      setRecentMatches(matchesData);

      // Fetch statistics
      const [teamCount, playerCount, matchCount] = await Promise.all([
        statsService.getTeamCount(),
        statsService.getPlayerCount(),
        statsService.getMatchCount()
      ]);
      
      setStats({
        totalTeams: teamCount,
        totalPlayers: playerCount,
        totalMatches: matchCount
      });
    } catch (error) {
      console.error('Error fetching homepage data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTeamName = (teamId: string) => {
    const team = teams.find(t => t.id === teamId);
    return team ? team.name : '未知战队';
  };

  const getTeamLogo = (teamId: string) => {
    const team = teams.find(t => t.id === teamId);
    return team ? team.logo_url : '🏆';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 via-purple-900 to-pink-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Trophy className="size-16 mx-auto mb-6" />
            <h1 className="text-5xl mb-6">英雄联盟职业选手数据库</h1>
            <p className="text-xl text-gray-200 mb-8">
              探索全球顶级电竞选手的精彩世界
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => (window.location.href = '/players')}
                size="lg"
                className="bg-white text-blue-900 hover:bg-gray-100"
              >
                浏览选手
                <ArrowRight className="ml-2 size-4" />
              </Button>
              <Button
                onClick={() => (window.location.href = '/teams')}
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                查看战队
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Users className="size-12 mx-auto mb-4 text-blue-600" />
                <h3 className="text-3xl font-bold mb-2">{stats.totalPlayers}</h3>
                <p className="text-gray-600">职业选手</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Target className="size-12 mx-auto mb-4 text-purple-600" />
                <h3 className="text-3xl font-bold mb-2">{stats.totalTeams}</h3>
                <p className="text-gray-600">活跃战队</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <TrendingUp className="size-12 mx-auto mb-4 text-pink-600" />
                <h3 className="text-3xl font-bold mb-2">{stats.totalMatches}</h3>
                <p className="text-gray-600">比赛记录</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Players */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl">精选选手</h2>
            <Button
              variant="ghost"
              onClick={() => (window.location.href = '/players')}
            >
              查看全部 <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPlayers.map((player) => (
              <Card
                key={player.id}
                className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() =>
                  (window.location.href = `/players?id=${player.id.replace('player:', '')}`)
                }
              >
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={player.image || ''}
                    alt={player.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{player.name}</CardTitle>
                      <CardDescription>{player.real_name}</CardDescription>
                    </div>
                    <Badge variant="secondary">{player.position}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">{player.nationality} • {player.age}岁</p>
                    <p className="text-sm line-clamp-2">{player.bio || '暂无简介'}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Matches */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Calendar className="size-8 text-blue-600" />
              <h2 className="text-3xl">近期比赛</h2>
            </div>
            <Button
              variant="ghost"
              onClick={() => (window.location.href = '/matches')}
            >
              查看全部 <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentMatches.map((match) => (
              <Card key={match.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="text-lg">{match.tournament}</span>
                    <Badge
                      variant={
                        match.status === 'completed' ? 'default' : 
                        match.status === 'live' ? 'destructive' : 'outline'
                      }
                    >
                      {match.status === 'completed' ? '已结束' : 
                       match.status === 'live' ? '进行中' : '即将开始'}
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    {new Date(match.date).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{getTeamLogo(match.team1_id)}</span>
                      <div>
                        <p className="font-semibold">{getTeamName(match.team1_id)}</p>
                      </div>
                    </div>
                    
                    <div className="text-center px-4">
                      {match.status === 'completed' ? (
                        <div>
                          <p className="text-2xl font-bold">
                            {match.team1_score} : {match.team2_score}
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-xl font-bold text-gray-400">VS</p>
                          {match.status === 'live' && (
                            <Badge variant="destructive" className="mt-1 text-xs">LIVE</Badge>
                          )}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="font-semibold">{getTeamName(match.team2_id)}</p>
                      </div>
                      <span className="text-3xl">{getTeamLogo(match.team2_id)}</span>
                    </div>
                  </div>
                  
                  {match.status === 'completed' && match.result && (
                    <div className="mt-4 p-2 bg-blue-50 rounded text-center">
                      <p className="text-sm font-medium text-blue-700">{match.result}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          
          {recentMatches.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="size-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500">暂无比赛记录</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
