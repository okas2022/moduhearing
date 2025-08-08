import React from 'react';
import { Target, Eye, Settings, Zap, Calendar, DollarSign } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface GameHomeScreenProps {
  onNavigate: (tab: string) => void;
}

export function GameHomeScreen({ onNavigate }: GameHomeScreenProps) {
  const userStats = {
    earAge: 38,
    actualAge: 45,
    todayMissionProgress: 1,
    totalMissions: 2,
    weeklyStreak: 5,
    totalPoints: 1300,
    level: 3
  };

  const todayMissions = [
    {
      id: '1',
      title: '청력 미션',
      description: '소리 맞히기 3문제',
      progress: 60,
      points: 50,
      icon: Eye,
      completed: false
    },
    {
      id: '2',
      title: '귀 스트레칭',
      description: '5분 요가 세션',
      progress: 0,
      points: 30,
      icon: Target,
      completed: false
    }
  ];

  return (
    <div className="min-h-full bg-gradient-to-b from-blue-300 to-blue-400">
      {/* Header */}
      <div className="px-6 pt-12 pb-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-white text-2xl font-bold mb-2">모두의 청력</h1>
            <p className="text-white/90 text-base">매일 듣고, 건강하게 살아요</p>
          </div>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
            <Settings className="w-6 h-6" />
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 text-center text-white">
          <div>
            <div className="text-4xl font-bold mb-2">{userStats.level}</div>
            <div className="text-white/80 text-base">레벨</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">{userStats.weeklyStreak}</div>
            <div className="text-white/80 text-base">연속일</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">{(userStats.totalPoints / 1000).toFixed(1)}K</div>
            <div className="text-white/80 text-base">포인트</div>
          </div>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* Avatar Status Card */}
        <Card className="bg-white/95 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="relative">
                <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-2xl">👂</span>
                </div>
                <Badge 
                  variant="secondary" 
                  className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs px-2 py-1 min-w-0 h-auto"
                >
                  Lv.{userStats.level}
                </Badge>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-orange-400 rounded-full flex items-center justify-center">
                  <Zap className="w-3 h-3 text-white" />
                </div>
              </div>

              {/* Message */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg font-semibold text-gray-800">안녕하세요!</span>
                  <Badge variant="secondary" className="bg-orange-100 text-orange-600 text-xs px-2 py-1">
                    🔥 {userStats.weeklyStreak}일
                  </Badge>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-3 relative">
                  <p className="text-sm font-medium text-gray-800 mb-1">
                    오늘의 귀 나이는 <span className="text-blue-600 font-bold">{userStats.earAge}세</span>!
                  </p>
                  <p className="text-xs text-gray-600">
                    실제 나이보다 <span className="text-green-600 font-medium">{userStats.actualAge - userStats.earAge}년 젊어요</span> ✨
                  </p>
                  <div className="absolute -left-2 top-3 w-0 h-0 border-r-8 border-r-gray-50 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Missions */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white text-lg font-semibold">오늘의 미션</h3>
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
              {userStats.todayMissionProgress}/{userStats.totalMissions} 완료
            </Badge>
          </div>
          
          <div className="space-y-3">
            {todayMissions.map((mission) => (
              <Card 
                key={mission.id} 
                className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onNavigate(mission.id === '1' ? 'mission' : 'stretching')}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                      <mission.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-base font-semibold text-gray-800">{mission.title}</h4>
                        <Badge variant="secondary" className="bg-blue-50 text-blue-600 text-xs">
                          +{mission.points}P
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{mission.description}</p>
                      
                      <div className="flex items-center gap-3">
                        <Progress 
                          value={mission.progress} 
                          className="flex-1 h-2 bg-gray-100" 
                        />
                        <span className="text-sm font-medium text-gray-500">{mission.progress}%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Access Features */}
        <div className="grid grid-cols-2 gap-4 pb-8">
          {/* White Noise Player */}
          <Card 
            className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate('player')}
          >
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🎵</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-1">귀 편안하게</h4>
              <p className="text-xs text-gray-600">백색소음 · 자연소리</p>
            </CardContent>
          </Card>

          {/* Hearing Test */}
          <Card 
            className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate('hearing-test')}
          >
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">🎧</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-1">청력 검사</h4>
              <p className="text-xs text-gray-600">정기적인 상태 확인</p>
            </CardContent>
          </Card>

          {/* Health Alarms */}
          <Card 
            className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate('alarms')}
          >
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-800 mb-1">건강 알람</h4>
              <p className="text-xs text-gray-600">귀 건강 팁 알림</p>
            </CardContent>
          </Card>

          {/* Analytics */}
          <Card 
            className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onNavigate('analytics')}
          >
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">📊</span>
              </div>
              <h4 className="font-semibold text-gray-800 mb-1">변화 추적</h4>
              <p className="text-xs text-gray-600">청력 변화 분석</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}