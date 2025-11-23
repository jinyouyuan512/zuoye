import { useEffect, useState } from 'react';
import { Calendar, Trophy, Users, Target, ArrowLeft, TrendingUp, Shield, Sword } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { matchService, teamService, playerService } from '../services/supabaseService';
import { Match, Team, Player } from '../lib/supabase';

interface MatchesPageProps {
  matchId?: string | undefined;
}

export function MatchesPage({ matchId }: MatchesPageProps) {
  const [matches, setMatches] = useState<Match[]>([]);
  const [teams, setTeams] = useState<{ [key: string]: Team }>({});
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [matchPlayerStats, setMatchPlayerStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    fetchMatches();
  }, []);

  useEffect(() => {
    if (matchId) {
      const match = matches.find(m => m.id === `match:${matchId}`);
      if (match) {
        setSelectedMatch(match);
        fetchMatchDetails(match.id);
      }
    } else {
      setSelectedMatch(null);
      setMatchPlayerStats([]);
    }
  }, [matchId, matches]);

  const fetchMatches = async () => {
    try {
      const matchesData = await matchService.getAllMatches();
      const teamsData = await teamService.getAllTeams();
      
      setMatches(matchesData);
      
      const teamsMap: { [key: string]: Team } = {};
      teamsData.forEach((team) => {
        teamsMap[team.id] = team;
      });
      setTeams(teamsMap);
    } catch (error) {
      console.error('Error fetching matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMatchDetails = async (matchId: string) => {
    try {
      // 这里可以扩展为获取比赛统计数据
      // const statsData = await matchService.getMatchPlayerStats(matchId);
      // setMatchPlayerStats(statsData);
    } catch (error) {
      console.error('Error fetching match details:', error);
    }
  };

  const getTeamName = (teamId: string) => {
    const team = teams[teamId];
    return team ? team.name : '未知战队';
  };

  const getTeamLogo = (teamId: string) => {
    const team = teams[teamId];
    return team ? team.logo_url : '🏆';
  };

  const getTeamRegion = (teamId: string) => {
    const team = teams[teamId];
    return team ? team.region : '';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">已结束</Badge>;
      case 'live':
        return <Badge className="bg-red-100 text-red-800 animate-pulse">进行中</Badge>;
      case 'upcoming':
        return <Badge variant="outline">即将开始</Badge>;
      default:
        return <Badge variant="outline">未知状态</Badge>;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-green-200';
      case 'live':
        return 'border-red-200 bg-red-50';
      case 'upcoming':
        return 'border-gray-200';
      default:
        return 'border-gray-200';
    }
  };

  const filteredMatches = filterStatus === 'all' 
    ? matches 
    : matches.filter(match => match.status === filterStatus);

  if (selectedMatch) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-gradient-to-r from-blue-900 via-purple-900 to-pink-900 text-white py-12">
          <div className="container mx-auto px-4">
            <Button 
              variant="ghost" 
              onClick={() => window.location.href = '/matches'}
              className="mb-4 text-white hover:bg-white/20"
            >
              <ArrowLeft className="size-4 mr-2" />
              返回比赛列表
            </Button>
            <div className="text-center">
              <Trophy className="size-12 mx-auto mb-4" />
              <h1 className="text-4xl mb-2">{selectedMatch.tournament}</h1>
              <p className="text-xl text-gray-200">
                {new Date(selectedMatch.date).toLocaleDateString('zh-CN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
              <div className="mt-4">
                {getStatusBadge(selectedMatch.status)}
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <Card className={`border-2 ${getStatusColor(selectedMatch.status)} mb-8`}>
            <CardContent className="pt-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-center">
                  <div>
                    <div className="text-6xl mb-4">{getTeamLogo(selectedMatch.team1_id)}</div>
                    <h3 className="text-xl font-bold mb-2">{getTeamName(selectedMatch.team1_id)}</h3>
                    <Badge variant="outline" className="mb-2">{getTeamRegion(selectedMatch.team1_id)}</Badge>
                  </div>
                </div>

                <div className="text-center px-8">
                  {selectedMatch.status === 'completed' ? (
                    <div>
                      <div className="text-5xl font-bold mb-2">
                        {selectedMatch.team1_score} : {selectedMatch.team2_score}
                      </div>
                      <div className="text-gray-500">最终比分</div>
                    </div>
                  ) : selectedMatch.status === 'live' ? (
                    <div>
                      <div className="text-3xl font-bold mb-2 text-red-600 animate-pulse">
                        LIVE
                      </div>
                      <div className="text-xl">
                        {selectedMatch.team1_score || 0} : {selectedMatch.team2_score || 0}
                      </div>
                      <div className="text-gray-500">进行中</div>
                    </div>
                  ) : (
                    <div>
                      <div className="text-4xl font-bold mb-2 text-gray-400">VS</div>
                      <div className="text-gray-500">即将开始</div>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4 text-center">
                  <div>
                    <div className="text-6xl mb-4">{getTeamLogo(selectedMatch.team2_id)}</div>
                    <h3 className="text-xl font-bold mb-2">{getTeamName(selectedMatch.team2_id)}</h3>
                    <Badge variant="outline" className="mb-2">{getTeamRegion(selectedMatch.team2_id)}</Badge>
                  </div>
                </div>
              </div>

              {selectedMatch.status === 'completed' && selectedMatch.result && (
                <div className="mt-8 p-4 bg-blue-50 rounded-lg text-center">
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">比赛结果</h4>
                  <p className="text-blue-700">{selectedMatch.result}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* 比赛统计区域 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="size-5" />
                  比赛信息
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">赛事名称</span>
                  <span className="font-medium">{selectedMatch.tournament}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">比赛日期</span>
                  <span className="font-medium">
                    {new Date(selectedMatch.date).toLocaleDateString('zh-CN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">比赛状态</span>
                  <div>{getStatusBadge(selectedMatch.status)}</div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">比赛ID</span>
                  <span className="font-mono text-sm">{selectedMatch.id}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="size-5" />
                  战队对比
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className="text-2xl mb-2">{getTeamLogo(selectedMatch.team1_id)}</div>
                    <h4 className="font-bold">{getTeamName(selectedMatch.team1_id)}</h4>
                    <p className="text-sm text-gray-500">{getTeamRegion(selectedMatch.team1_id)}</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl mb-2">{getTeamLogo(selectedMatch.team2_id)}</div>
                    <h4 className="font-bold">{getTeamName(selectedMatch.team2_id)}</h4>
                    <p className="text-sm text-gray-500">{getTeamRegion(selectedMatch.team2_id)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 选手统计数据 */}
          {matchPlayerStats.length > 0 && (
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="size-5" />
                  选手数据统计
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center text-gray-500 py-8">
                  <p>详细的选手统计数据将在比赛结束后更新</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    );
  }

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
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3">
            <Trophy className="size-10" />
            <h1 className="text-4xl">比赛记录</h1>
          </div>
          <p className="text-gray-200 mt-4">查看英雄联盟职业赛事记录和比赛结果</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="flex items-center gap-4">
            <span className="font-medium">筛选状态:</span>
            <div className="flex gap-2">
              <Button
                variant={filterStatus === 'all' ? 'default' : 'outline'}
                onClick={() => setFilterStatus('all')}
              >
                全部
              </Button>
              <Button
                variant={filterStatus === 'upcoming' ? 'default' : 'outline'}
                onClick={() => setFilterStatus('upcoming')}
              >
                即将开始
              </Button>
              <Button
                variant={filterStatus === 'live' ? 'default' : 'outline'}
                onClick={() => setFilterStatus('live')}
              >
                进行中
              </Button>
              <Button
                variant={filterStatus === 'completed' ? 'default' : 'outline'}
                onClick={() => setFilterStatus('completed')}
              >
                已结束
              </Button>
            </div>
          </div>
        </div>

        {/* Matches List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMatches.map((match) => (
            <Card 
              key={match.id} 
              className={`hover:shadow-lg transition-all cursor-pointer border-2 ${getStatusColor(match.status)}`}
              onClick={() => window.location.href = `/matches?id=${match.id.replace('match:', '')}`}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-lg line-clamp-1">{match.tournament}</CardTitle>
                  {getStatusBadge(match.status)}
                </div>
                <CardDescription>
                  {new Date(match.date).toLocaleDateString('zh-CN', {
                    month: 'short',
                    day: 'numeric'
                  })}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{getTeamLogo(match.team1_id)}</span>
                    <span className="font-medium text-sm">{getTeamName(match.team1_id)}</span>
                  </div>
                  <div className="text-center">
                    {match.status === 'completed' ? (
                      <span className="font-bold text-lg">
                        {match.team1_score} : {match.team2_score}
                      </span>
                    ) : match.status === 'live' ? (
                      <div>
                        <span className="font-bold text-red-600 animate-pulse">LIVE</span>
                        <div className="text-sm">
                          {match.team1_score || 0} : {match.team2_score || 0}
                        </div>
                      </div>
                    ) : (
                      <span className="text-gray-400 font-bold">VS</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-right">{getTeamName(match.team2_id)}</span>
                    <span className="text-2xl">{getTeamLogo(match.team2_id)}</span>
                  </div>
                </div>
                
                {match.status === 'completed' && match.result && (
                  <div className="text-center">
                    <Badge variant="secondary" className="text-xs">
                      {match.result.length > 20 ? match.result.substring(0, 20) + '...' : match.result}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredMatches.length === 0 && (
          <div className="text-center py-12">
            <Trophy className="size-12 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-500">未找到符合条件的比赛</p>
          </div>
        )}
      </div>
    </div>
  );
}