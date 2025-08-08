import React, { useState } from 'react';
import { Play, Headphones, Volume2, Check, X, BarChart3, ArrowRight, RotateCcw, Share } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

type TestPhase = 'intro' | 'testing' | 'results';
type FrequencyResult = 'heard' | 'not-heard' | 'pending';

interface TestResult {
  frequency: string;
  hz: number;
  leftEar: FrequencyResult;
  rightEar: FrequencyResult;
  level: 'normal' | 'mild' | 'moderate';
}

export function HearingTest() {
  const [currentPhase, setCurrentPhase] = useState<TestPhase>('intro');
  const [currentFrequencyIndex, setCurrentFrequencyIndex] = useState(0);
  const [currentEar, setCurrentEar] = useState<'left' | 'right'>('left');
  const [isPlaying, setIsPlaying] = useState(false);

  const frequencies = [
    { frequency: '250Hz', hz: 250 },
    { frequency: '500Hz', hz: 500 },
    { frequency: '1kHz', hz: 1000 },
    { frequency: '2kHz', hz: 2000 },
    { frequency: '4kHz', hz: 4000 },
    { frequency: '8kHz', hz: 8000 }
  ];

  const [testResults, setTestResults] = useState<TestResult[]>(
    frequencies.map(freq => ({
      ...freq,
      leftEar: 'pending',
      rightEar: 'pending',
      level: 'normal'
    }))
  );

  const handleFrequencyResponse = (heard: boolean) => {
    const newResults = [...testResults];
    const currentResult = newResults[currentFrequencyIndex];
    
    if (currentEar === 'left') {
      currentResult.leftEar = heard ? 'heard' : 'not-heard';
    } else {
      currentResult.rightEar = heard ? 'heard' : 'not-heard';
    }

    // Determine level based on response
    if (!heard && currentResult.hz >= 2000) {
      currentResult.level = 'mild';
    } else if (!heard && currentResult.hz >= 1000) {
      currentResult.level = 'moderate';
    }

    setTestResults(newResults);
    setIsPlaying(false);

    // Move to next step
    if (currentEar === 'left') {
      setCurrentEar('right');
    } else {
      if (currentFrequencyIndex < frequencies.length - 1) {
        setCurrentFrequencyIndex(currentFrequencyIndex + 1);
        setCurrentEar('left');
      } else {
        setCurrentPhase('results');
      }
    }
  };

  const playFrequency = () => {
    setIsPlaying(true);
    // Simulate audio playback
    setTimeout(() => {
      setIsPlaying(false);
    }, 2000);
  };

  const getOverallScore = () => {
    const totalTests = testResults.length * 2; // Both ears
    const heardCount = testResults.reduce((count, result) => {
      return count + 
        (result.leftEar === 'heard' ? 1 : 0) + 
        (result.rightEar === 'heard' ? 1 : 0);
    }, 0);
    return Math.round((heardCount / totalTests) * 100);
  };

  const getResultLevel = () => {
    const score = getOverallScore();
    if (score >= 85) return { level: '정상', color: 'text-green-600', bg: 'bg-green-50' };
    if (score >= 70) return { level: '경도 난청', color: 'text-yellow-600', bg: 'bg-yellow-50' };
    return { level: '중도 난청', color: 'text-red-600', bg: 'bg-red-50' };
  };

  if (currentPhase === 'intro') {
    return (
      <div className="bg-gray-50 min-h-full">
        <div className="bg-white p-4 border-b">
          <h2 className="text-lg">청력 선별검사</h2>
          <p className="text-sm text-muted-foreground">간편한 온라인 청력 검사</p>
        </div>

        <div className="p-4 space-y-6">
          {/* Main Instructions */}
          <Card className="bg-gradient-to-br from-blue-400 to-blue-500 border-0">
            <CardContent className="p-6 text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <Headphones className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-white text-lg mb-2">이어폰을 착용해주세요</h3>
              <p className="text-white/90 text-sm">
                정확한 검사를 위해 조용한 환경에서<br />
                이어폰을 착용하고 검사를 진행하세요
              </p>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">검사 안내</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 text-sm">1</span>
                </div>
                <div>
                  <p className="text-sm mb-1">조용한 환경 준비</p>
                  <p className="text-xs text-muted-foreground">주변 소음이 없는 곳에서 검사하세요</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 text-sm">2</span>
                </div>
                <div>
                  <p className="text-sm mb-1">이어폰 착용</p>
                  <p className="text-xs text-muted-foreground">L/R을 확인하고 정확히 착용하세요</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 text-sm">3</span>
                </div>
                <div>
                  <p className="text-sm mb-1">소리 듣기</p>
                  <p className="text-xs text-muted-foreground">작은 소리도 들리면 "들림" 버튼을 누르세요</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Test Info */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl mb-1">6</p>
                  <p className="text-xs text-muted-foreground">주파수 검사</p>
                </div>
                <div>
                  <p className="text-2xl mb-1">3분</p>
                  <p className="text-xs text-muted-foreground">예상 소요시간</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Start Button */}
          <Button 
            className="w-full h-12" 
            onClick={() => setCurrentPhase('testing')}
          >
            <Play className="w-5 h-5 mr-2" />
            검사 시작하기
          </Button>

          {/* Disclaimer */}
          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              ⚠️ 본 검사는 선별검사로, 정확한 진단을 위해서는<br />
              전문의 상담을 받으시기 바랍니다.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (currentPhase === 'testing') {
    const progress = ((currentFrequencyIndex * 2 + (currentEar === 'right' ? 1 : 0)) / (frequencies.length * 2)) * 100;
    const currentFreq = frequencies[currentFrequencyIndex];

    return (
      <div className="bg-gray-50 min-h-full">
        <div className="bg-white p-4 border-b">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg">청력 검사 진행</h2>
            <span className="text-sm text-muted-foreground">
              {currentFrequencyIndex + 1}/{frequencies.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="p-4 space-y-6">
          {/* Current Test Info */}
          <Card className="bg-gradient-to-br from-teal-400 to-teal-500 border-0">
            <CardContent className="p-6 text-center">
              <Badge variant="secondary" className="mb-3 bg-white/90 text-teal-700">
                {currentEar === 'left' ? '왼쪽 귀' : '오른쪽 귀'}
              </Badge>
              <h3 className="text-white text-xl mb-2">{currentFreq.frequency}</h3>
              <p className="text-white/90 text-sm">
                소리가 들리면 "들림" 버튼을 눌러주세요
              </p>
            </CardContent>
          </Card>

          {/* Audio Controls */}
          <Card>
            <CardContent className="p-6 text-center">
              <Button
                variant="outline"
                size="lg"
                className="w-24 h-24 rounded-full mb-4"
                onClick={playFrequency}
                disabled={isPlaying}
              >
                {isPlaying ? (
                  <Volume2 className="w-8 h-8 text-blue-600" />
                ) : (
                  <Play className="w-8 h-8" />
                )}
              </Button>
              <p className="text-sm text-muted-foreground">
                {isPlaying ? '소리 재생 중...' : '소리 재생'}
              </p>
            </CardContent>
          </Card>

          {/* Response Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="h-16 text-green-600 border-green-600 hover:bg-green-50"
              onClick={() => handleFrequencyResponse(true)}
            >
              <Check className="w-6 h-6 mr-2" />
              들림
            </Button>
            <Button
              variant="outline"
              className="h-16 text-red-600 border-red-600 hover:bg-red-50"
              onClick={() => handleFrequencyResponse(false)}
            >
              <X className="w-6 h-6 mr-2" />
              안들림
            </Button>
          </div>

          {/* Progress Info */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              현재 진행률: {Math.round(progress)}%
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Results Phase
  const overallScore = getOverallScore();
  const resultLevel = getResultLevel();

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-white p-4 border-b">
        <h2 className="text-lg">검사 결과</h2>
        <p className="text-sm text-muted-foreground">청력 선별검사 완료</p>
      </div>

      <div className="p-4 space-y-4">
        {/* Overall Result */}
        <Card className={`${resultLevel.bg} border-0`}>
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-white/80 rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-8 h-8 text-gray-600" />
            </div>
            <h3 className={`${resultLevel.color} text-xl mb-2`}>{resultLevel.level}</h3>
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-2xl">{overallScore}</span>
              <span className="text-sm text-muted-foreground">/ 100점</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString('ko-KR')} 검사 결과
            </p>
          </CardContent>
        </Card>

        {/* Frequency Results Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">주파수별 결과</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {testResults.map((result, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{result.frequency}</span>
                  <Badge 
                    variant={result.level === 'normal' ? 'default' : 'secondary'}
                    className="text-xs"
                  >
                    {result.level === 'normal' ? '정상' : 
                     result.level === 'mild' ? '경도' : '중도'}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className={`p-2 rounded text-center text-xs ${
                    result.leftEar === 'heard' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    왼쪽: {result.leftEar === 'heard' ? '들림' : '안들림'}
                  </div>
                  <div className={`p-2 rounded text-center text-xs ${
                    result.rightEar === 'heard' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    오른쪽: {result.rightEar === 'heard' ? '들림' : '안들림'}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">권장사항</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {overallScore >= 85 ? (
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-800 mb-1">현재 청력이 양호합니다</p>
                <p className="text-xs text-green-600">정기적인 청력 관리를 통해 건강한 상태를 유지하세요</p>
              </div>
            ) : (
              <div className="p-3 bg-yellow-50 rounded-lg">
                <p className="text-sm text-yellow-800 mb-1">전문의 상담을 권장합니다</p>
                <p className="text-xs text-yellow-600">정확한 진단과 치료를 위해 이비인후과 방문을 고려해보세요</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button className="w-full" onClick={() => {}}>
            <ArrowRight className="w-4 h-4 mr-2" />
            귀 생체 나이 확인하기
          </Button>
          
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={() => setCurrentPhase('intro')}>
              <RotateCcw className="w-4 h-4 mr-2" />
              다시 검사
            </Button>
            <Button variant="outline">
              <Share className="w-4 h-4 mr-2" />
              결과 공유
            </Button>
          </div>
        </div>

        {/* Save Notice */}
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            검사 결과가 자동으로 저장되었습니다
          </p>
        </div>
      </div>
    </div>
  );
}