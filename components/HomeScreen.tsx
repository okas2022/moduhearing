import React from 'react';
import { Headphones, Brain, BookOpen, Pill, Activity, Zap, TrendingUp, Calendar, ChevronRight } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface HomeScreenProps {
  onNavigate: (tab: string) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const healthTips = [
    {
      id: '1',
      title: '이어폰 사용 시 주의사항',
      subtitle: '60-60 규칙으로 청력을 보호하세요',
      category: '건강팁',
      readTime: '2분',
      bgColor: 'from-teal-400 to-teal-500',
      icon: TrendingUp
    },
    {
      id: '2',
      title: '정기 청력 검사의 중요성',
      subtitle: '연령대별 권장 검사 주기',
      category: '정보',
      readTime: '3분',
      bgColor: 'from-green-400 to-green-500',
      icon: Calendar
    },
    {
      id: '3',
      title: '귀 건강에 좋은 음식',
      subtitle: '영양소로 지키는 청력',
      category: '영양',
      readTime: '4분',
      bgColor: 'from-blue-400 to-blue-500',
      icon: Activity
    }
  ];

  return (
    <div className="bg-gray-50 min-h-full">
      {/* App Header */}
      <div className="bg-white px-4 py-4 border-b">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg text-gray-800">모두의 청력</h1>
            <p className="text-sm text-gray-600">건강한 청력, 행복한 일상</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center">
            <Headphones className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      {/* Today's Hearing Status Card */}
      <div className="px-4 py-4">
        <Card className="bg-gradient-to-br from-teal-400 to-teal-500 border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-white text-base mb-2">오늘의 청력 상태</h3>
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-400 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                    <span className="text-white text-sm">양호</span>
                  </div>
                  <div className="text-white text-lg">85/100</div>
                </div>
                <p className="text-white/80 text-xs leading-relaxed">
                  최근 7일간 청력 검사 결과 기준
                </p>
              </div>
              
              <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Activity className="w-6 h-6 text-white/80" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Features Grid - 2x2 + 1x1 Layout */}
      <div className="px-4 pb-4">        
        {/* Top Row - 2 items */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Hearing Screening Test */}
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow bg-blue-50 border-blue-100"
            onClick={() => onNavigate('hearing-test')}
          >
            <CardContent className="p-4 h-32">
              <div className="flex flex-col h-full">
                <div className="mb-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                    <Headphones className="w-5 h-5 text-blue-600" />
                  </div>
                  <h4 className="text-blue-800 text-sm">청력 선별검사</h4>
                </div>
                <p className="text-xs text-blue-600 mt-auto leading-tight">
                  간편한 청력검사로<br />
                  현재 상태를<br />
                  확인하세요
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Ear Bio Age */}
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow bg-teal-50 border-teal-100"
            onClick={() => onNavigate('health')}
          >
            <CardContent className="p-4 h-32">
              <div className="flex flex-col h-full">
                <div className="mb-3">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center mb-3">
                    <Zap className="w-5 h-5 text-teal-600" />
                  </div>
                  <h4 className="text-teal-800 text-sm">귀 생체 나이</h4>
                </div>
                <p className="text-xs text-teal-600 mt-auto leading-tight">
                  나의 실제 나이와<br />
                  귀 건강 나이를<br />
                  비교해보세요
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Middle Row - 2 items */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Prevention Content */}
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow bg-green-50 border-green-100"
            onClick={() => onNavigate('content')}
          >
            <CardContent className="p-4 h-32">
              <div className="flex flex-col h-full">
                <div className="mb-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                    <BookOpen className="w-5 h-5 text-green-600" />
                  </div>
                  <h4 className="text-green-800 text-sm">예방 콘텐츠</h4>
                </div>
                <p className="text-xs text-green-600 mt-auto leading-tight">
                  난청 예방 정보와<br />
                  건강 관리 팁을<br />
                  확인하세요
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Dementia Risk */}
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow bg-purple-50 border-purple-100"
            onClick={() => onNavigate('health')}
          >
            <CardContent className="p-4 h-32">
              <div className="flex flex-col h-full">
                <div className="mb-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-3">
                    <Brain className="w-5 h-5 text-purple-600" />
                  </div>
                  <h4 className="text-purple-800 text-sm">치매 위험도</h4>
                </div>
                <p className="text-xs text-purple-600 mt-auto leading-tight">
                  청력과 인지<br />
                  건강의 상관관계<br />
                  분석받기
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Row - 1 item centered */}
        <div className="flex justify-center">
          <div className="w-1/2">
            <Card 
              className="cursor-pointer hover:shadow-md transition-shadow bg-orange-50 border-orange-100"
              onClick={() => onNavigate('health')}
            >
              <CardContent className="p-4 h-32">
                <div className="flex flex-col h-full">
                  <div className="mb-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
                      <Pill className="w-5 h-5 text-orange-600" />
                    </div>
                    <h4 className="text-orange-800 text-sm">기능식품 추천</h4>
                  </div>
                  <p className="text-xs text-orange-600 mt-auto leading-tight">
                    맞춤형 건강<br />
                    식품을 추천<br />
                    받아보세요
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Health Tips Slide Section */}
      <div className="px-4 pb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base">난청 예방 & 건강 팁</h3>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('content')}>
            더보기 <ChevronRight className="w-3 h-3 ml-1" />
          </Button>
        </div>
        
        <div className="flex gap-3 overflow-x-auto pb-2">
          {healthTips.map((tip, index) => (
            <Card 
              key={tip.id} 
              className={`cursor-pointer hover:shadow-sm transition-shadow flex-shrink-0 w-72 bg-gradient-to-br ${tip.bgColor} border-0`}
              onClick={() => onNavigate('content')}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                    <tip.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Badge variant="secondary" className="text-xs mb-2 bg-white/90 text-gray-700">
                      {tip.category}
                    </Badge>
                    <h4 className="text-white text-sm mb-1 line-clamp-1">{tip.title}</h4>
                    <p className="text-white/80 text-xs mb-1 line-clamp-1">{tip.subtitle}</p>
                    <span className="text-white/70 text-xs">{tip.readTime} 읽기</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Slide Indicators */}
        <div className="flex justify-center gap-2 mt-3">
          {healthTips.map((_, index) => (
            <div 
              key={index} 
              className={`w-2 h-2 rounded-full transition-colors ${
                index === 0 ? 'bg-teal-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}