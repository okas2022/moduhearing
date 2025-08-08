import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Play, Pause, Volume2, RotateCcw, Check, X, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface FrequencyMissionProps {
  onBack: () => void;
}

interface FrequencyRange {
  id: string;
  name: string;
  min: number;
  max: number;
  description: string;
  color: string;
}

interface Question {
  id: number;
  targetFrequency: number;
  correctRange: FrequencyRange;
  options: FrequencyRange[];
}

export function FrequencyMission({ onBack }: FrequencyMissionProps) {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'result'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);

  const frequencyRanges: FrequencyRange[] = [
    {
      id: '1',
      name: '저주파 (250-500Hz)',
      min: 250,
      max: 500,
      description: '낮고 웅웅거리는 소리',
      color: 'bg-red-500'
    },
    {
      id: '2', 
      name: '중저주파 (500-1000Hz)',
      min: 500,
      max: 1000,
      description: '보통 높이의 남성 목소리',
      color: 'bg-orange-500'
    },
    {
      id: '3',
      name: '중주파 (1000-2000Hz)',
      min: 1000,
      max: 2000,
      description: '대화음 영역, 모음소리',
      color: 'bg-yellow-500'
    },
    {
      id: '4',
      name: '중고주파 (2000-4000Hz)',
      min: 2000,
      max: 4000,
      description: '자음 구별, 선명한 소리',
      color: 'bg-green-500'
    },
    {
      id: '5',
      name: '고주파 (4000-8000Hz)',
      min: 4000,
      max: 8000,
      description: '새소리, 치찰음',
      color: 'bg-blue-500'
    }
  ];

  const questions: Question[] = [
    {
      id: 1,
      targetFrequency: 1500,
      correctRange: frequencyRanges[2], // 중주파
      options: frequencyRanges.slice(0, 4)
    },
    {
      id: 2,
      targetFrequency: 6000,
      correctRange: frequencyRanges[4], // 고주파
      options: [frequencyRanges[2], frequencyRanges[3], frequencyRanges[4], frequencyRanges[1]]
    },
    {
      id: 3,
      targetFrequency: 750,
      correctRange: frequencyRanges[1], // 중저주파
      options: [frequencyRanges[0], frequencyRanges[1], frequencyRanges[2], frequencyRanges[3]]
    },
    {
      id: 4,
      targetFrequency: 3000,
      correctRange: frequencyRanges[3], // 중고주파
      options: frequencyRanges.slice(1, 5)
    }
  ];

  // Web Audio API를 사용한 순음 생성
  const playFrequency = (frequency: number) => {
    if (isPlaying) {
      stopSound();
      return;
    }

    try {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const audioContext = audioContextRef.current;
      
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
      oscillator.type = 'sine';
      
      // 볼륨 조절 (너무 크지 않게)
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 2.8);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 3);
      
      oscillatorRef.current = oscillator;
      setIsPlaying(true);
      
      oscillator.onended = () => {
        setIsPlaying(false);
        oscillatorRef.current = null;
      };
      
    } catch (error) {
      console.error('오디오 재생 오류:', error);
      setIsPlaying(false);
    }
  };

  const stopSound = () => {
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsPlaying(false);
  };

  // 컴포넌트 언마운트 시 정리
  useEffect(() => {
    return () => {
      stopSound();
    };
  }, []);

  const handleAnswerSelect = (rangeId: string) => {
    if (showFeedback) return;
    setSelectedAnswer(rangeId);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;
    
    const currentQ = questions[currentQuestion];
    const isCorrect = selectedAnswer === currentQ.correctRange.id;
    
    setAnswers([...answers, isCorrect]);
    if (isCorrect) setScore(score + 1);
    setShowFeedback(true);
    
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      } else {
        setGameState('result');
      }
    }, 2000);
  };

  const resetGame = () => {
    stopSound();
    setCurrentQuestion(0);
    setScore(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setGameState('intro');
  };

  if (gameState === 'intro') {
    return (
      <div className="min-h-full bg-gradient-to-b from-blue-300 to-blue-400">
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
              <h1 className="text-white text-2xl font-bold mb-2">주파수 맞추기</h1>
              <p className="text-white/90 text-base">순음 주파수 변별 훈련</p>
            </div>
          </div>
        </div>

        <div className="px-6 space-y-6">
          <Card className="bg-white/95 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
            <CardContent className="p-6 text-center">
              <div className="text-6xl mb-4">🎵</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">주파수 변별 훈련</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                들려주는 순음(사인파)을 듣고<br />
                해당 주파수 영역을 맞혀보세요.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="font-semibold text-blue-800 mb-1">문제 수</div>
                  <div className="text-2xl font-bold text-blue-600">4개</div>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="font-semibold text-purple-800 mb-1">예상 시간</div>
                  <div className="text-2xl font-bold text-purple-600">4분</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 주파수 범위 설명 */}
          <Card className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">주파수 범위 가이드</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {frequencyRanges.map((range) => (
                <div key={range.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-4 h-4 ${range.color} rounded`}></div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-800">{range.name}</div>
                    <div className="text-sm text-gray-600">{range.description}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">의학적 근거</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                <Zap className="w-6 h-6 text-blue-500" />
                <div>
                  <p className="font-semibold text-blue-800">순음 변별 훈련</p>
                  <p className="text-sm text-blue-700">각 주파수 대역별 청력 민감도 향상</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <Volume2 className="w-6 h-6 text-green-500" />
                <div>
                  <p className="font-semibold text-green-800">청각 해상도 개선</p>
                  <p className="text-sm text-green-700">미세한 음성 차이를 구별하는 능력 강화</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button 
            className="w-full h-14 text-base font-semibold shadow-md bg-blue-500 hover:bg-blue-600"
            onClick={() => setGameState('playing')}
          >
            훈련 시작하기
          </Button>
        </div>
      </div>
    );
  }

  if (gameState === 'playing') {
    const currentQ = questions[currentQuestion];
    
    return (
      <div className="min-h-full bg-gradient-to-b from-blue-300 to-blue-400">
        <div className="px-6 pt-12 pb-8">
          <div className="flex items-center gap-3 mb-6">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white hover:bg-white/10 p-2"
              onClick={onBack}
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white text-lg font-semibold">문제 {currentQuestion + 1}/4</span>
                <Badge variant="secondary" className="bg-white/20 text-white">
                  점수: {score}/{questions.length}
                </Badge>
              </div>
              <Progress value={(currentQuestion / questions.length) * 100} className="h-2 bg-white/20" />
            </div>
          </div>
        </div>

        <div className="px-6 space-y-6">
          {/* Audio Player */}
          <Card className="bg-white/95 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-4">🎧</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                순음을 들어보세요
              </h3>
              
              <div className="mb-4">
                <Badge variant="outline" className="text-blue-600 border-blue-300 mb-3">
                  목표 주파수: {currentQ.targetFrequency}Hz
                </Badge>
              </div>
              
              <div className="mb-6">
                {isPlaying ? (
                  <div className="flex items-center justify-center gap-2">
                    <Volume2 className="w-5 h-5 text-blue-500" />
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <div 
                          key={i}
                          className="w-1 bg-blue-500 rounded animate-pulse"
                          style={{
                            height: `${16 + Math.sin((Date.now() / 200) + i) * 8}px`,
                            animationDelay: `${i * 100}ms`
                          }}
                        ></div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
              
              <Button
                size="lg"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3"
                onClick={() => playFrequency(currentQ.targetFrequency)}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-5 h-5 mr-2" />
                    정지
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    순음 재생
                  </>
                )}
              </Button>
              
              <p className="text-xs text-gray-500 mt-3">
                * 헤드폰 사용을 권장합니다
              </p>
            </CardContent>
          </Card>

          {/* Answer Options */}
          <Card className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">어느 주파수 영역인가요?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentQ.options.map((range) => (
                <button
                  key={range.id}
                  className={`w-full p-4 border-2 rounded-xl transition-all text-left ${
                    selectedAnswer === range.id 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  } ${showFeedback ? 'pointer-events-none' : ''}`}
                  onClick={() => handleAnswerSelect(range.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 ${range.color} rounded`}></div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-800">{range.name}</div>
                      <div className="text-sm text-gray-600">{range.description}</div>
                    </div>
                    {showFeedback && (
                      <div className="flex-shrink-0">
                        {range.id === currentQ.correctRange.id ? (
                          <Check className="w-6 h-6 text-green-500" />
                        ) : range.id === selectedAnswer ? (
                          <X className="w-6 h-6 text-red-500" />
                        ) : null}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Submit Button */}
          {!showFeedback && (
            <Button 
              className="w-full h-12 font-semibold bg-blue-500 hover:bg-blue-600"
              onClick={handleSubmitAnswer}
              disabled={!selectedAnswer}
            >
              답 확인하기
            </Button>
          )}

          {showFeedback && (
            <Card className={`border-2 ${answers[answers.length - 1] ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
              <CardContent className="p-4 text-center">
                <div className="text-2xl mb-2">
                  {answers[answers.length - 1] ? '🎉' : '😅'}
                </div>
                <p className="font-semibold mb-1">
                  {answers[answers.length - 1] ? '정답입니다!' : '아쉬워요!'}
                </p>
                <p className="text-sm text-gray-600">
                  {currentQ.targetFrequency}Hz는 <span className="font-semibold">{currentQ.correctRange.name}</span> 영역입니다.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    );
  }

  // Result screen
  return (
    <div className="min-h-full bg-gradient-to-b from-blue-300 to-blue-400">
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
            <h1 className="text-white text-2xl font-bold mb-2">훈련 완료</h1>
            <p className="text-white/90 text-base">주파수 맞추기 결과</p>
          </div>
        </div>
      </div>

      <div className="px-6 space-y-6">
        <Card className="bg-white/95 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
          <CardContent className="p-6 text-center">
            <div className="text-6xl mb-4">
              {score === questions.length ? '🏆' : score >= 3 ? '🎵' : '💪'}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              {score === questions.length ? '완벽한 청력!' : score >= 3 ? '훌륭해요!' : '좋은 시작!'}
            </h3>
            <div className="text-3xl font-bold text-blue-600 mb-2">{score}/{questions.length}</div>
            <p className="text-gray-600 mb-6">정답률 {Math.round((score / questions.length) * 100)}%</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="font-semibold text-blue-800 mb-1">획득 포인트</div>
                <div className="text-2xl font-bold text-blue-600">{score * 20}P</div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="font-semibold text-purple-800 mb-1">훈련 시간</div>
                <div className="text-2xl font-bold text-purple-600">4분</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">훈련 효과</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <Zap className="w-6 h-6 text-blue-500" />
              <div>
                <p className="font-semibold text-blue-800">주파수 민감도 향상</p>
                <p className="text-sm text-blue-700">각 음역대별 청력 해상도 개선</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <Volume2 className="w-6 h-6 text-green-500" />
              <div>
                <p className="font-semibold text-green-800">음성 인식 능력 강화</p>
                <p className="text-sm text-green-700">대화에서 음성과 소음 구별 능력 향상</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Button 
            variant="outline"
            className="h-12 bg-white border-2 border-blue-500 text-blue-600 hover:bg-blue-50"
            onClick={resetGame}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            다시 하기
          </Button>
          
          <Button 
            className="h-12 bg-blue-500 hover:bg-blue-600 text-white"
            onClick={onBack}
          >
            미션 선택
          </Button>
        </div>
      </div>
    </div>
  );
}