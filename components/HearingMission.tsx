import React from 'react';
import { ArrowLeft, Play, Zap, Clock, Brain, Target, Volume2, Ear, MessageSquare, Hash } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface HearingMissionProps {
  onNavigate: (route: string) => void;
}

interface Mission {
  id: string;
  route: string;
  title: string;
  description: string;
  medicalBasis: string;
  duration: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  progress: number;
  icon: React.ElementType;
  emoji: string;
  color: string;
  bgColor: string;
}

export function HearingMission({ onNavigate }: HearingMissionProps) {
  const missions: Mission[] = [
    {
      id: '1',
      route: 'mission-bird-sound',
      title: '새소리 맞추기',
      description: '3~4종의 새소리를 듣고 맞히기',
      medicalBasis: '주파수 식별 훈련, 고주파 인지 개선',
      duration: '3분',
      difficulty: 'easy',
      points: 50,
      progress: 0,
      icon: Volume2,
      emoji: '🐦',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: '2',
      route: 'mission-frequency',
      title: '주파수 맞추기',
      description: '250~8000Hz 범위에서 톤의 영역 선택',
      medicalBasis: '순음 주파수 변별 훈련',
      duration: '4분',
      difficulty: 'medium',
      points: 75,
      progress: 20,
      icon: Target,
      emoji: '🎵',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: '3',
      route: 'mission-word',
      title: '단어 맞추기',
      description: '소음환경에서 단어 듣고 선택하기',
      medicalBasis: '어음 인지 + 작업기억 훈련',
      duration: '5분',
      difficulty: 'hard',
      points: 100,
      progress: 60,
      icon: MessageSquare,
      emoji: '💬',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: '4',
      route: 'mission-environment',
      title: '환경 소리 찾기',
      description: '소리를 듣고 해당 환경 선택하기',
      medicalBasis: '실제 생활 환경 일반화',
      duration: '3분',
      difficulty: 'easy',
      points: 60,
      progress: 0,
      icon: Ear,
      emoji: '🏞️',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      id: '5',
      route: 'mission-syllable',
      title: '음절 수 세기',
      description: '단어를 듣고 음절 수 맞히기',
      medicalBasis: '음운 처리 능력 향상',
      duration: '4분',
      difficulty: 'medium',
      points: 80,
      progress: 40,
      icon: Hash,
      emoji: '🔢',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'hard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '초급';
      case 'medium': return '중급';
      case 'hard': return '고급';
      default: return '기본';
    }
  };

  const completedMissions = missions.filter(m => m.progress === 100).length;
  const totalPoints = missions.reduce((acc, m) => acc + (m.progress === 100 ? m.points : 0), 0);

  return (
    <div className="min-h-full bg-gradient-to-b from-blue-300 to-blue-400">
      {/* Header */}
      <div className="px-6 pt-12 pb-8">
        <div className="flex items-center gap-3 mb-8">
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-white hover:bg-white/10 p-2"
            onClick={() => onNavigate('home')}
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <div>
            <h1 className="text-white text-2xl font-bold mb-2">청력 미션</h1>
            <p className="text-white/90 text-base">매일 5분으로 청력 건강 관리</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 text-center text-white">
          <div>
            <div className="text-4xl font-bold mb-2">{completedMissions}</div>
            <div className="text-white/80 text-base">완료한 미션</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">{totalPoints}</div>
            <div className="text-white/80 text-base">획득 포인트</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">5</div>
            <div className="text-white/80 text-base">연속 훈련일</div>
          </div>
        </div>
      </div>

      <div className="px-6 space-y-4 pb-8">
        {/* Today's Goal */}
        <Card className="bg-white/95 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">오늘의 목표</h3>
                <p className="text-sm text-gray-600">3개 미션 완료하기</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Progress value={completedMissions * 33.33} className="flex-1 h-3 bg-gray-100" />
              <span className="text-sm font-medium text-gray-600">{completedMissions}/3</span>
            </div>
          </CardContent>
        </Card>

        {/* Mission Cards */}
        <div className="space-y-4">
          <h3 className="text-white text-lg font-semibold">훈련 미션</h3>
          
          {missions.map((mission) => (
            <Card 
              key={mission.id}
              className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl cursor-pointer hover:shadow-lg transition-all"
              onClick={() => onNavigate(mission.route)}
            >
              <CardContent className="p-5">
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 ${mission.bgColor} rounded-2xl flex items-center justify-center relative`}>
                    <span className="text-3xl">{mission.emoji}</span>
                    {mission.progress > 0 && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">✓</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="text-base font-semibold text-gray-800">{mission.title}</h4>
                      <Badge variant="secondary" className={getDifficultyColor(mission.difficulty)}>
                        {getDifficultyLabel(mission.difficulty)}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-2">{mission.description}</p>
                    
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {mission.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Brain className="w-3 h-3" />
                        {mission.medicalBasis}
                      </span>
                      <span className="flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        +{mission.points}P
                      </span>
                    </div>
                    
                    {mission.progress > 0 && (
                      <div className="flex items-center gap-3">
                        <Progress value={mission.progress} className="flex-1 h-2 bg-gray-100" />
                        <span className="text-sm font-medium text-gray-500">{mission.progress}%</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col items-center gap-2">
                    <Button
                      size="sm"
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 h-auto"
                    >
                      <Play className="w-4 h-4 mr-1" />
                      {mission.progress === 0 ? '시작' : '계속'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Info */}
        <Card className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Brain className="w-5 h-5 text-blue-600" />
              미션의 의학적 효과
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 text-sm font-bold">🧠</span>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-1">뇌 가소성 향상</h4>
                <p className="text-sm text-blue-700">청각 신경 자극으로 뇌의 적응 능력 강화</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-green-600 text-sm font-bold">👂</span>
              </div>
              <div>
                <h4 className="font-semibold text-green-800 mb-1">청력 보상 훈련</h4>
                <p className="text-sm text-green-700">남은 청력을 최대한 활용하는 방법 학습</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-purple-600 text-sm font-bold">🎯</span>
              </div>
              <div>
                <h4 className="font-semibold text-purple-800 mb-1">인지 부하 감소</h4>
                <p className="text-sm text-purple-700">듣기 노력 감소로 치매 예방 효과</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}