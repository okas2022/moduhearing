import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Play, Pause, Volume2, Heart, RotateCcw, Check, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface BirdSoundMissionProps {
  onBack: () => void;
}

interface BirdSound {
  id: string;
  name: string;
  description: string;
  frequency: string;
  audioUrl: string; // 실제로는 mock data
}

interface Question {
  id: number;
  correctBird: BirdSound;
  options: BirdSound[];
}

export function BirdSoundMission({ onBack }: BirdSoundMissionProps) {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'result'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const birdSounds: BirdSound[] = [
    {
      id: '1',
      name: '참새',
      description: '짧고 경쾌한 지저귐',
      frequency: '2-8kHz',
      audioUrl: '/audio/bird1.mp3' // mock
    },
    {
      id: '2', 
      name: '까치',
      description: '크고 날카로운 울음',
      frequency: '1-6kHz',
      audioUrl: '/audio/bird2.mp3' // mock
    },
    {
      id: '3',
      name: '비둘기',
      description: '부드럽고 낮은 구구 소리',
      frequency: '0.5-3kHz',
      audioUrl: '/audio/bird3.mp3' // mock
    },
    {
      id: '4',
      name: '까마귀',
      description: '거칠고 낮은 울음',
      frequency: '0.8-4kHz',
      audioUrl: '/audio/bird4.mp3' // mock
    }
  ];

  const questions: Question[] = [
    {
      id: 1,
      correctBird: birdSounds[0],
      options: [birdSounds[0], birdSounds[1], birdSounds[2], birdSounds[3]]
    },
    {
      id: 2,
      correctBird: birdSounds[2],
      options: [birdSounds[1], birdSounds[2], birdSounds[3], birdSounds[0]]
    },
    {
      id: 3,
      correctBird: birdSounds[1],
      options: [birdSounds[0], birdSounds[3], birdSounds[1], birdSounds[2]]
    }
  ];

  // Mock audio play function (실제로는 Web Audio API 사용)
  const playBirdSound = (bird: BirdSound) => {
    setIsPlaying(true);
    // Mock audio generation based on frequency
    generateMockBirdSound(bird.frequency);
    setTimeout(() => setIsPlaying(false), 3000);
  };

  const generateMockBirdSound = (frequency: string) => {
    // Web Audio API로 새소리 시뮬레이션
    if (!window.AudioContext) return;
    
    const audioContext = new AudioContext();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    // 주파수 범위 파싱
    const freqRange = frequency.split('-').map(f => parseFloat(f.replace('kHz', '')) * 1000);
    const baseFreq = freqRange[0];
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(baseFreq, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      baseFreq * 1.5, 
      audioContext.currentTime + 0.5
    );
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 3);
  };

  const handleAnswerSelect = (birdId: string) => {
    if (showFeedback) return;
    setSelectedAnswer(birdId);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;
    
    const currentQ = questions[currentQuestion];
    const isCorrect = selectedAnswer === currentQ.correctBird.id;
    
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
    setCurrentQuestion(0);
    setScore(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setGameState('intro');
  };

  if (gameState === 'intro') {
    return (
      <div className="min-h-full bg-gradient-to-b from-green-300 to-green-400">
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
              <h1 className="text-white text-2xl font-bold mb-2">새소리 맞추기</h1>
              <p className="text-white/90 text-base">고주파 인지 능력 향상</p>
            </div>
          </div>
        </div>

        <div className="px-6 space-y-6">
          <Card className="bg-white/95 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
            <CardContent className="p-6 text-center">
              <div className="text-6xl mb-4">🐦</div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">새소리 식별 훈련</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                다양한 새소리를 듣고 어떤 새의 소리인지 맞혀보세요.<br />
                고주파 영역의 청력 향상에 도움이 됩니다.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="font-semibold text-green-800 mb-1">문제 수</div>
                  <div className="text-2xl font-bold text-green-600">3개</div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="font-semibold text-blue-800 mb-1">예상 시간</div>
                  <div className="text-2xl font-bold text-blue-600">3분</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">의학적 근거</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">📊</span>
                </div>
                <div>
                  <p className="font-semibold text-blue-800 mb-1">고주파 청력 훈련</p>
                  <p className="text-sm text-blue-700">2-8kHz 대역의 소리 변별 능력 향상</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">🧠</span>
                </div>
                <div>
                  <p className="font-semibold text-green-800 mb-1">청각 처리 개선</p>
                  <p className="text-sm text-green-700">뇌의 음성 인식 회로 강화</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button 
            className="w-full h-14 text-base font-semibold shadow-md bg-green-500 hover:bg-green-600"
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
      <div className="min-h-full bg-gradient-to-b from-green-300 to-green-400">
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
                <span className="text-white text-lg font-semibold">문제 {currentQuestion + 1}/3</span>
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
              <div className="text-4xl mb-4">🎵</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">새소리를 들어보세요</h3>
              
              <div className="mb-4">
                {isPlaying ? (
                  <div className="flex items-center justify-center gap-2">
                    <Volume2 className="w-5 h-5 text-blue-500" />
                    <div className="flex gap-1">
                      <div className="w-1 h-4 bg-blue-500 rounded animate-pulse"></div>
                      <div className="w-1 h-6 bg-blue-600 rounded animate-pulse delay-75"></div>
                      <div className="w-1 h-4 bg-blue-500 rounded animate-pulse delay-150"></div>
                    </div>
                  </div>
                ) : null}
              </div>
              
              <Button
                size="lg"
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-3"
                onClick={() => playBirdSound(currentQ.correctBird)}
                disabled={isPlaying}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-5 h-5 mr-2" />
                    재생 중...
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    소리 재생
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Answer Options */}
          <Card className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">어떤 새의 소리인가요?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentQ.options.map((bird) => (
                <button
                  key={bird.id}
                  className={`w-full p-4 border-2 rounded-xl transition-all text-left ${
                    selectedAnswer === bird.id 
                      ? 'border-green-500 bg-green-50' 
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  } ${showFeedback ? 'pointer-events-none' : ''}`}
                  onClick={() => handleAnswerSelect(bird.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">🐦</div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-800">{bird.name}</div>
                      <div className="text-sm text-gray-600">{bird.description}</div>
                      <div className="text-xs text-gray-500">주파수: {bird.frequency}</div>
                    </div>
                    {showFeedback && (
                      <div className="flex-shrink-0">
                        {bird.id === currentQ.correctBird.id ? (
                          <Check className="w-6 h-6 text-green-500" />
                        ) : bird.id === selectedAnswer ? (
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
              className="w-full h-12 font-semibold bg-green-500 hover:bg-green-600"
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
                  정답은 <span className="font-semibold">{currentQ.correctBird.name}</span>입니다.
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
    <div className="min-h-full bg-gradient-to-b from-green-300 to-green-400">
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
            <p className="text-white/90 text-base">새소리 맞추기 결과</p>
          </div>
        </div>
      </div>

      <div className="px-6 space-y-6">
        <Card className="bg-white/95 backdrop-blur-sm shadow-lg border-0 rounded-2xl">
          <CardContent className="p-6 text-center">
            <div className="text-6xl mb-4">
              {score === questions.length ? '🏆' : score >= 2 ? '👏' : '💪'}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              {score === questions.length ? '완벽해요!' : score >= 2 ? '잘했어요!' : '좋은 시작이에요!'}
            </h3>
            <div className="text-3xl font-bold text-green-600 mb-2">{score}/{questions.length}</div>
            <p className="text-gray-600 mb-6">정답률 {Math.round((score / questions.length) * 100)}%</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="font-semibold text-green-800 mb-1">획득 포인트</div>
                <div className="text-2xl font-bold text-green-600">{score * 15}P</div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="font-semibold text-blue-800 mb-1">훈련 시간</div>
                <div className="text-2xl font-bold text-blue-600">3분</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/95 backdrop-blur-sm shadow-md border-0 rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">훈련 효과</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <Heart className="w-6 h-6 text-green-500" />
              <div>
                <p className="font-semibold text-green-800">고주파 청력 향상</p>
                <p className="text-sm text-green-700">2-8kHz 대역 음성 인식 능력 개선</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <Volume2 className="w-6 h-6 text-blue-500" />
              <div>
                <p className="font-semibold text-blue-800">청각 집중력 강화</p>
                <p className="text-sm text-blue-700">배경 소음에서 특정 소리 구별 능력 향상</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Button 
            variant="outline"
            className="h-12 bg-white border-2 border-green-500 text-green-600 hover:bg-green-50"
            onClick={resetGame}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            다시 하기
          </Button>
          
          <Button 
            className="h-12 bg-green-500 hover:bg-green-600 text-white"
            onClick={onBack}
          >
            미션 선택
          </Button>
        </div>
      </div>
    </div>
  );
}