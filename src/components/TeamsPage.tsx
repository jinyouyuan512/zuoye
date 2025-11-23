import { useEffect, useState } from 'react';
import { Shield, Users, MapPin, Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { teamService, regionService } from '../services/supabaseService';
import { Team, Region } from '../lib/supabase';

export function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [regions, setRegions] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState<string>('all');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [teamsData, regionsData] = await Promise.all([
        teamService.getAllTeams(),
        regionService.getAllRegions()
      ]);
      setTeams(teamsData);
      setRegions(regionsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTeams = selectedRegion === 'all' 
    ? teams 
    : teams.filter(team => team.region === selectedRegion);

  const uniqueRegions = Array.from(new Set(teams.map(team => team.region)));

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
            <Shield className="size-10" />
            <h1 className="text-4xl">职业战队</h1>
          </div>
          <p className="text-gray-200 mt-4">探索全球顶级LOL电竞战队及其阵容</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Region Filter */}
        <Tabs value={selectedRegion} onValueChange={setSelectedRegion} className="mb-8">
          <TabsList className="bg-white">
            <TabsTrigger value="all">所有赛区</TabsTrigger>
            {uniqueRegions.map((region) => (
              <TabsTrigger key={region} value={region}>
                {region}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Teams Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredTeams.map((team) => (
            <Card key={team.id} className="overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <div className="flex items-center gap-4">
                  <div className="text-5xl">{team.logo_url}</div>
                  <div>
                    <CardTitle className="text-2xl mb-2">{team.name}</CardTitle>
                    <CardDescription className="text-gray-200">
                      {team.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="size-4 text-gray-400" />
                    <div>
                      <p className="text-gray-500">赛区</p>
                      <p>{team.region}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="size-4 text-gray-400" />
                    <div>
                      <p className="text-gray-500">成立时间</p>
                      <p>{team.founded_year}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTeams.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">未找到该赛区的战队</p>
          </div>
        )}
      </div>
    </div>
  );
}