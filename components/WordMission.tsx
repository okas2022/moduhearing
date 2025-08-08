import React, { useState } from 'react';
import { ArrowLeft, Play, Volume2, RotateCcw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface WordMissionProps {
  onBack: () => void;
}

export function WordMission({ onBack }: WordMissionProps) {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'result'>('intro');

  if (gameState === 'intro') {
    return (
      <div className="min-h-full bg-gradient-to-b from-purple-300 to-purple-400">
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
              <h1 className="text-white text-2xl font-bold mb-2">단어 맞추기</h1>
              <p className="text-white/90 text-base">소음환경 어음 인지 훈련</p>
            </div>
          </div>
        </div>

        <div className="px-6 space-y-6">
          <Card className="bg-white/95 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
            <CardContent className="p-6 text-center">
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">단어 인식 훈련</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                소음이 있는 환경에서<br />
                단어를 듣고 정확히 구별해보세요.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="font-semibold text-purple-800 mb-1">문제 수</div>
                  <div className="text-2xl font-bold text-purple-600">5개</div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="font-semibold text-blue-800 mb-1">예상 시간</div>
                  <div className="text-2xl font-bold text-blue-600">5분</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">의학적 근거</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                <Volume2 className="w-6 h-6 text-purple-500" />
                <div>
                  <p className="font-semibold text-purple-800">어음 인지 능력 향상</p>
                  <p className="text-sm text-purple-700">배경 소음에서 음성 구별 능력 강화</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                <Play className="w-6 h-6 text-blue-500" />
                <div>
                  <p className="font-semibold text-blue-800">작업기억 훈련</p>
                  <p className="text-sm text-blue-700">청각 정보 처리 및 기억 능력 개선</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center p-4 bg-white/90 rounded-xl">
            <Badge variant="outline" className="text-purple-600 border-purple-300 mb-3">
              개발 예정
            </Badge>
            <p className="text-sm text-gray-600 mb-4">
              이 미션은 현재 개발 중입니다.<br />
              곧 완성된 버전을 만나보실 수 있습니다.
            </p>
          </div>

          <Button 
            variant="outline"
            className="w-full h-12 bg-white border-2 border-purple-500 text-purple-600 hover:bg-purple-50"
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