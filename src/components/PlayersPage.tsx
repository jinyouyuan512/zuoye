import { useEffect, useState } from 'react';
import { Search, Filter, Trophy, ArrowLeft, User } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { playerService, teamService, achievementService } from '../services/supabaseService';
import { Player, Team, Achievement } from '../lib/supabase';

interface TeamsPageProps {
  playerId?: string | undefined;
}

export function PlayersPage({ playerId }: TeamsPageProps) {
  const [players, setPlayers] = useState<Player[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [filteredPlayers, setFilteredPlayers] = useState<Player[]>([]);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [playerAchievements, setPlayerAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [positionFilter, setPositionFilter] = useState<string>('all');

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    let filtered = players;

    if (searchTerm) {
      filtered = filtered.filter(player =>
        player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        player.real_name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (positionFilter !== 'all') {
      filtered = filtered.filter(player => player.position === positionFilter);
    }

    setFilteredPlayers(filtered);
  }, [players, searchTerm, positionFilter]);

  useEffect(() => {
    if (playerId) {
      const player = players.find(p => p.id === `player:${playerId}`);
      if (player) {
        setSelectedPlayer(player);
        fetchPlayerAchievements(player.id);
      }
    } else {
      setSelectedPlayer(null);
      setPlayerAchievements([]);
    }
  }, [playerId, players]);

  const fetchData = async () => {
    try {
      const [playersData, teamsData] = await Promise.all([
        playerService.getAllPlayers(),
        teamService.getAllTeams()
      ]);
      setPlayers(playersData);
      setTeams(teamsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPlayerAchievements = async (playerId: string) => {
    try {
      const achievements = await achievementService.getPlayerAchievements(playerId);
      setPlayerAchievements(achievements);
    } catch (error) {
      console.error('Error fetching achievements:', error);
    }
  };

  const getTeamName = (teamId: string) => {
    const team = teams.find(t => t.id === teamId);
    return team ? team.name : '无战队';
  };

  const positions = ['Top', 'Jungle', 'Mid', 'ADC', 'Support'];

  if (selectedPlayer) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-12">
          <div className="container mx-auto px-4">
            <Button 
              variant="ghost" 
              onClick={() => window.location.href = '/players'}
              className="mb-4 text-white hover:bg-white/20"
            >
              <ArrowLeft className="size-4 mr-2" />
              返回选手列表
            </Button>
            <div className="flex items-center gap-6">
              <div className="w-32 h-32 rounded-full overflow-hidden bg-white p-2">
                <ImageWithFallback
                  src={selectedPlayer.image || ''}
                  alt={selectedPlayer.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div>
                <h1 className="text-4xl mb-2">{selectedPlayer.name}</h1>
                <p className="text-xl text-gray-200 mb-4">{selectedPlayer.real_name}</p>
                <div className="flex gap-3">
                  <Badge variant="secondary">{selectedPlayer.position}</Badge>
                  <Badge variant="outline">{selectedPlayer.nationality}</Badge>
                  <Badge>年龄: {selectedPlayer.age}</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>个人简介</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    {selectedPlayer.bio || '暂无个人简介信息'}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>职业生涯成就</CardTitle>
                </CardHeader>
                <CardContent>
                  {playerAchievements.length > 0 ? (
                    <div className="space-y-3">
                      {playerAchievements.map((achievement) => (
                        <div key={achievement.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <Trophy className="size-5 text-yellow-500" />
                          <div className="flex-1">
                            <p className="font-medium">{achievement.achievement}</p>
                            <p className="text-sm text-gray-500">
                              {achievement.tournament && `${achievement.tournament} • `}
                              {achievement.year}年
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">暂无成就记录</p>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>基本信息</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-500">位置</span>
                    <span>{selectedPlayer.position}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">年龄</span>
                    <span>{selectedPlayer.age}岁</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">国籍</span>
                    <span>{selectedPlayer.nationality}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">战队</span>
                    <span>{getTeamName(selectedPlayer.team_id || '')}</span>
                  </div>
                </CardContent>
              </Card>


            </div>
          </div>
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
            <User className="size-10" />
            <h1 className="text-4xl">职业选手</h1>
          </div>
          <p className="text-gray-200 mt-4">探索全球顶级LOL职业选手信息</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 size-4 text-gray-400" />
              <Input
                placeholder="搜索选手姓名或真实姓名..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={positionFilter} onValueChange={setPositionFilter}>
              <SelectTrigger>
                <SelectValue placeholder="筛选位置" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">所有位置</SelectItem>
                {positions.map((position) => (
                  <SelectItem key={position} value={position}>
                    {position}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Players Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlayers.map((player) => (
            <Card 
              key={player.id} 
              className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => window.location.href = `/players?id=${player.id.replace('player:', '')}`}
            >
              <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-white p-1">
                    <ImageWithFallback
                      src={player.image || ''}
                      alt={player.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl">{player.name}</CardTitle>
                    <CardDescription className="text-gray-200">
                      {player.real_name}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary">{player.position}</Badge>
                  <Badge variant="outline">{player.nationality}</Badge>
                </div>
                <div className="text-sm text-gray-600">
                  <p>年龄: {player.age}岁</p>
                  <p>战队: {getTeamName(player.team_id || '')}</p>
                </div>
                {player.featured && (
                  <div className="mt-3">
                    <Badge className="bg-yellow-100 text-yellow-800">精选选手</Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPlayers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">未找到符合条件的选手</p>
          </div>
        )}
      </div>
    </div>
  );
}