import React from 'react';
import { User, Star, Gift, TrendingUp, Settings, Calendar, Target, Trophy, Crown, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';

export function MyPage() {
  const userProfile = {
    name: '김청력',
    level: 3,
    points: 1250,
    nextLevelPoints: 1500,
    weeklyStreak: 5,
    totalMissions: 24,
    accuracy: 87,
    earAge: 38,
    actualAge: 45,
    joinDate: '2024.06.15'
  };

  const recentAchievements = [
    {
      id: '1',
      title: '일주일 연속 미션',
      description: '7일 연속 청력 미션 완료',
      icon: Calendar,
      date: '2024-08-05',
      points: 100,
      rarity: 'gold'
    },
    {
      id: '2',
      title: '정확도 마스터',
      description: '청력 미션 90% 이상 정확도',
      icon: Target,
      date: '2024-08-03',
      points: 50,
      rarity: 'silver'
    },
    {
      id: '3',
      title: '첫 미션 완주',
      description: '첫 번째 청력 미션 완료',
      icon: Trophy,
      date: '2024-06-16',
      points: 25,
      rarity: 'bronze'
    }
  ];

  const weeklyStats = [
    { day: '월', completed: true },
    { day: '화', completed: true },
    { day: '수', completed: true },
    { day: '목', completed: true },
    { day: '금', completed: true },
    { day: '토', completed: false },
    { day: '일', completed: false }
  ];

  const levelProgress = ((userProfile.points - (userProfile.level - 1) * 500) / 500) * 100;

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'gold': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'silver': return 'text-gray-600 bg-gray-50 border-gray-200';
      case 'bronze': return 'text-orange-600 bg-orange-50 border-orange-200';
      default: return 'text-blue-600 bg-blue-50 border-blue-200';
    }
  };

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white p-4 border-b">
        <div className="flex items-center justify-between">
          <h2>마이페이지</h2>
          <Button variant="ghost" size="sm">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* User Profile Card */}
        <Card className="bg-gradient-to-br from-purple-400 to-purple-500 border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className="text-lg bg-white/20 text-white backdrop-blur-sm">
                    👂
                  </AvatarFallback>
                </Avatar>
                <Badge 
                  variant="secondary" 
                  className="absolute -top-2 -right-2 bg-white/90 text-purple-700 text-xs"
                >
                  Lv.{userProfile.level}
                </Badge>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-white">{userProfile.name}님</h3>
                  <Crown className="w-4 h-4 text-yellow-300" />
                </div>
                <p className="text-white/80 text-sm mb-2">
                  {userProfile.joinDate} 가입 • {userProfile.actualAge}세
                </p>
                <div className="flex items-center gap-3 text-white/90 text-sm">
                  <span>{userProfile.points.toLocaleString()}P</span>
                  <span>🔥 {userProfile.weeklyStreak}일</span>
                </div>
              </div>
            </div>

            {/* Level Progress */}
            <div className="space-y-2">
              <div className="flex justify-between text-white/90 text-sm">
                <span>Lv.{userProfile.level}</span>
                <span>다음 레벨까지 {userProfile.nextLevelPoints - userProfile.points}P</span>
              </div>
              <Progress value={levelProgress} className="h-2 bg-white/20" />
            </div>
          </CardContent>
        </Card>

        {/* Weekly Streak */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Calendar className="w-5 h-5 text-blue-600" />
              이번 주 활동
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center mb-3">
              {weeklyStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs mb-1 ${
                    stat.completed 
                      ? 'bg-blue-100 text-blue-600' 
                      : 'bg-gray-100 text-gray-400'
                  }`}>
                    {stat.completed ? '✓' : '○'}
                  </div>
                  <span className="text-xs text-muted-foreground">{stat.day}</span>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Badge variant="secondary" className="text-xs">
                {userProfile.weeklyStreak}/7일 연속 달성
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Stats Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="w-5 h-5 text-green-600" />
              활동 통계
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl mb-1">{userProfile.totalMissions}</p>
                <p className="text-xs text-muted-foreground">완료한 미션</p>
              </div>
              <div>
                <p className="text-2xl mb-1">{userProfile.accuracy}%</p>
                <p className="text-xs text-muted-foreground">평균 정확도</p>
              </div>
              <div>
                <p className="text-2xl mb-1">{userProfile.earAge}세</p>
                <p className="text-xs text-muted-foreground">현재 귀 나이</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-base">
                <Trophy className="w-5 h-5 text-yellow-500" />
                최근 달성
              </span>
              <Button variant="ghost" size="sm">
                전체보기 <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentAchievements.map((achievement) => (
              <div 
                key={achievement.id} 
                className={`flex items-center gap-3 p-3 border rounded-lg ${getRarityColor(achievement.rarity)}`}
              >
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <achievement.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm mb-1">{achievement.title}</h4>
                  <p className="text-xs opacity-80">{achievement.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs">+{achievement.points}P</Badge>
                    <span className="text-xs opacity-60">{achievement.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 text-center">
              <Gift className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <p className="text-sm">보상 상점</p>
              <Badge variant="outline" className="mt-1 text-xs">NEW</Badge>
            </CardContent>
          </Card>
          
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 text-center">
              <Star className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
              <p className="text-sm">아바타 꾸미기</p>
            </CardContent>
          </Card>
          
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <p className="text-sm">진행 통계</p>
            </CardContent>
          </Card>
          
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4 text-center">
              <Settings className="w-8 h-8 mx-auto mb-2 text-gray-600" />
              <p className="text-sm">설정</p>
            </CardContent>
          </Card>
        </div>

        {/* Health Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">건강 요약</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
              <div>
                <p className="text-sm">귀 나이</p>
                <p className="text-xs text-muted-foreground">실제보다 {userProfile.actualAge - userProfile.earAge}년 젊음</p>
              </div>
              <span className="text-teal-600">{userProfile.earAge}세</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm">이번 주 미션</p>
                <p className="text-xs text-muted-foreground">{userProfile.weeklyStreak}일 연속 달성</p>
              </div>
              <Badge variant="secondary">{userProfile.weeklyStreak}/7일</Badge>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm">평균 정확도</p>
                <p className="text-xs text-muted-foreground">지난 30일 기준</p>
              </div>
              <span className="text-green-600">{userProfile.accuracy}%</span>
            </div>
          </CardContent>
        </Card>

        {/* App Info */}
        <div className="text-center py-4 text-sm text-muted-foreground">
          <p>모두의 청력 v1.0.0</p>
          <p>매일 듣고, 건강하게 살아요</p>
        </div>
      </div>
    </div>
  );
}