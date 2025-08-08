import React, { useState } from 'react';
import { ArrowLeft, MapPin, Volume2, RotateCcw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface EnvironmentSoundMissionProps {
  onBack: () => void;
}

export function EnvironmentSoundMission({ onBack }: EnvironmentSoundMissionProps) {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'result'>('intro');

  if (gameState === 'intro') {
    return (
      <div className="min-h-full bg-gradient-to-b from-orange-300 to-orange-400">
        <div className="px-6 pt-12 pb-8">
          <div className="flex items-center gap-3 mb-8">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white hover:bg-white/10 p-2"
              onClick={onBack}
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <div>
              <h1 className="text-white text-2xl font-bold mb-2">환경 소리 찾기</h1>
              <p className="text-white/90 text-base">실생활 청각 환경 훈련</p>
            </div>
          </div>
        </div>

        <div className="px-6 space-y-6">
          <Card className="bg-white/95 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
            <CardContent className="p-6 text-center">
              <div className="text-6xl mb-4">🏞️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">환경음 인식 훈련</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                다양한 환경의 소리를 듣고<br />
                어떤 장소인지 맞혀보세요.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 bg-orange-50 rounded-lg">
                  <div className="font-semibold text-orange-800 mb-1">문제 수</div>
                  <div className="text-2xl font-bold text-orange-600">4개</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="font-semibold text-green-800 mb-1">예상 시간</div>
                  <div className="text-2xl font-bold text-green-600">3분</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">환경 예시</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-green-50 rounded-lg text-center">
                  <div className="text-2xl mb-1">🌳</div>
                  <div className="text-sm font-semibold text-green-800">공원</div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg text-center">
                  <div className="text-2xl mb-1">🚇</div>
                  <div className="text-sm font-semibold text-blue-800">지하철</div>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg text-center">
                  <div className="text-2xl mb-1">☕</div>
                  <div className="text-sm font-semibold text-yellow-800">카페</div>
                </div>
                <div className="p-3 bg-red-50 rounded-lg text-center">
                  <div className="text-2xl mb-1">🏥</div>
                  <div className="text-sm font-semibold text-red-800">병원</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">의학적 근거</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                <MapPin className="w-6 h-6 text-orange-500" />
                <div>
                  <p className="font-semibold text-orange-800">실생활 적용력 향상</p>
                  <p className="text-sm text-orange-700">다양한 환경에서의 청각 적응 능력</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <Volume2 className="w-6 h-6 text-green-500" />
                <div>
                  <p className="font-semibold text-green-800">환경음 변별 훈련</p>
                  <p className="text-sm text-green-700">복잡한 소리 환경에서 특정음 구별</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center p-4 bg-white/90 rounded-xl">
            <Badge variant="outline" className="text-orange-600 border-orange-300 mb-3">
              개발 예정
            </Badge>
            <p className="text-sm text-gray-600 mb-4">
              이 미션은 현재 개발 중입니다.<br />
              곧 완성된 버전을 만나보실 수 있습니다.
            </p>
          </div>

          <Button 
            variant="outline"
            className="w-full h-12 bg-white border-2 border-orange-500 text-orange-600 hover:bg-orange-50"
            onClick={onBack}
          >
            미션 목록으로 돌아가기
          </Button>
        </div>
      </div>
    );
  }

  return null;
}