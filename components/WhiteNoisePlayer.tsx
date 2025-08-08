import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, Heart, Star, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Slider } from './ui/slider';

interface Sound {
  id: string;
  name: string;
  category: 'noise' | 'nature';
  duration: string;
  isFavorite: boolean;
  description: string;
  icon: string;
  color: {
    primary: string;
    secondary: string;
    accent: string;
    bg: string;
  };
}

export function WhiteNoisePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSound, setCurrentSound] = useState<Sound | null>(null);
  const [volume, setVolume] = useState([65]);
  const [selectedTimer, setSelectedTimer] = useState<number | null>(null);

  const sounds: Sound[] = [
    {
      id: '1',
      name: '백색소음',
      category: 'noise',
      duration: '∞',
      isFavorite: true,
      description: '집중력 향상과 수면에 도움',
      icon: '⚪',
      color: {
        primary: '#f8fafc',
        secondary: '#e2e8f0',
        accent: '#64748b',
        bg: 'from-slate-50 to-slate-100'
      }
    },
    {
      id: '2',
      name: '핑크노이즈',
      category: 'noise',
      duration: '∞',
      isFavorite: false,
      description: '더 부드러운 백색소음',
      icon: '🌸',
      color: {
        primary: '#fdf2f8',
        secondary: '#f9a8d4',
        accent: '#ec4899',
        bg: 'from-pink-50 to-rose-100'
      }
    },
    {
      id: '3',
      name: '브라운노이즈',
      category: 'noise',
      duration: '∞',
      isFavorite: true,
      description: '깊고 낮은 주파수 소음',
      icon: '🤎',
      color: {
        primary: '#fef7ed',
        secondary: '#fb923c',
        accent: '#ea580c',
        bg: 'from-orange-50 to-amber-100'
      }
    },
    {
      id: '4',
      name: '숲속 바람',
      category: 'nature',
      duration: '45분',
      isFavorite: true,
      description: '자연의 평온한 바람소리',
      icon: '🌲',
      color: {
        primary: '#f0fdf4',
        secondary: '#4ade80',
        accent: '#16a34a',
        bg: 'from-green-50 to-emerald-100'
      }
    },
    {
      id: '5',
      name: '바닷가 파도',
      category: 'nature',
      duration: '60분',
      isFavorite: false,
      description: '해변의 규칙적인 파도 소리',
      icon: '🌊',
      color: {
        primary: '#f0f9ff',
        secondary: '#38bdf8',
        accent: '#0284c7',
        bg: 'from-sky-50 to-blue-100'
      }
    },
    {
      id: '6',
      name: '빗소리',
      category: 'nature',
      duration: '50분',
      isFavorite: true,
      description: '평온한 빗방울 소리',
      icon: '🌧️',
      color: {
        primary: '#f1f5f9',
        secondary: '#64748b',
        accent: '#334155',
        bg: 'from-slate-50 to-gray-100'
      }
    }
  ];

  const timerOptions = [5, 15, 30, 60];

  const togglePlay = (sound?: Sound) => {
    if (sound && sound.id !== currentSound?.id) {
      setCurrentSound(sound);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const toggleFavorite = (soundId: string) => {
    // Update favorite status logic here
  };

  // Waveform animation component
  const WaveAnimation = ({ isActive, color }: { isActive: boolean; color: string }) => (
    <div className="flex items-center justify-center gap-1 h-16">
      {Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          className={`w-1 rounded-full transition-all duration-300 ${
            isActive ? 'animate-pulse' : ''
          }`}
          style={{
            height: isActive ? `${Math.random() * 40 + 10}px` : '4px',
            backgroundColor: color,
            animationDelay: `${i * 50}ms`,
            animationDuration: '1s'
          }}
        />
      ))}
    </div>
  );

  // Ripple effect for vibration simulation
  const RippleEffect = ({ isActive }: { isActive: boolean }) => (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {isActive && (
        <>
          <div className="absolute w-32 h-32 border border-white/20 rounded-full animate-ping"></div>
          <div className="absolute w-48 h-48 border border-white/10 rounded-full animate-ping delay-75"></div>
          <div className="absolute w-64 h-64 border border-white/5 rounded-full animate-ping delay-150"></div>
        </>
      )}
    </div>
  );

  return (
    <div 
      className={`min-h-full transition-all duration-1000 ${
        currentSound 
          ? `bg-gradient-to-br ${currentSound.color.bg}`
          : 'bg-gradient-to-br from-purple-50 to-indigo-100'
      }`}
    >
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-white/20 p-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h2 className="text-lg">백색소음 플레이어</h2>
            {currentSound && (
              <p className="text-sm text-muted-foreground">
                현재 재생: {currentSound.name}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Current Playing Section */}
        {currentSound && (
          <Card className="bg-white/40 backdrop-blur-sm border-white/20 shadow-lg">
            <CardContent className="p-6 relative overflow-hidden">
              <RippleEffect isActive={isPlaying} />
              
              <div className="text-center mb-6 relative z-10">
                <div className="text-6xl mb-4">{currentSound.icon}</div>
                <h3 className="text-xl mb-2">{currentSound.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {currentSound.description}
                </p>
                <Badge 
                  variant="secondary" 
                  className="bg-white/60 backdrop-blur-sm"
                >
                  {currentSound.duration}
                </Badge>
              </div>

              {/* Waveform Animation */}
              <WaveAnimation 
                isActive={isPlaying} 
                color={currentSound.color.accent}
              />

              {/* Play Control */}
              <div className="flex justify-center mt-6">
                <Button
                  size="lg"
                  className="w-16 h-16 rounded-full shadow-lg"
                  style={{ 
                    backgroundColor: currentSound.color.accent,
                    color: 'white'
                  }}
                  onClick={() => togglePlay()}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6" />
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Sound Selection Grid */}
        <div>
          <h3 className="text-lg mb-4 text-gray-800">사운드 선택</h3>
          <div className="grid grid-cols-3 gap-4">
            {sounds.map((sound) => (
              <Card 
                key={sound.id}
                className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                  currentSound?.id === sound.id 
                    ? 'ring-2 ring-white shadow-lg' 
                    : 'hover:shadow-md'
                } bg-white/60 backdrop-blur-sm border-white/20`}
                onClick={() => togglePlay(sound)}
              >
                <CardContent className="p-4 text-center relative">
                  <div className="text-3xl mb-2">{sound.icon}</div>
                  <h4 className="text-sm mb-1 line-clamp-1">{sound.name}</h4>
                  <Badge 
                    variant="outline" 
                    className="text-xs bg-white/40 border-white/40"
                  >
                    {sound.category === 'noise' ? '노이즈' : '자연소리'}
                  </Badge>
                  
                  {/* Playing indicator */}
                  {currentSound?.id === sound.id && isPlaying && (
                    <div className="absolute top-2 right-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    </div>
                  )}

                  {/* Favorite indicator */}
                  {sound.isFavorite && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-1 left-1 h-6 w-6 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(sound.id);
                      }}
                    >
                      <Heart className="w-3 h-3 text-red-400 fill-current" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Control Panel */}
        <Card className="bg-white/40 backdrop-blur-sm border-white/20 shadow-lg">
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Volume Control */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm">볼륨</label>
                  <span className="text-sm text-muted-foreground">{volume[0]}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <Volume2 className="w-4 h-4 text-muted-foreground" />
                  <Slider
                    value={volume}
                    onValueChange={setVolume}
                    max={100}
                    step={1}
                    className="flex-1"
                  />
                </div>
              </div>

              {/* Timer Settings */}
              <div>
                <label className="text-sm mb-3 block">타이머 설정</label>
                <div className="grid grid-cols-4 gap-2">
                  {timerOptions.map((minutes) => (
                    <Button
                      key={minutes}
                      variant={selectedTimer === minutes ? 'default' : 'outline'}
                      size="sm"
                      className="h-10 bg-white/60 backdrop-blur-sm border-white/40"
                      onClick={() => setSelectedTimer(selectedTimer === minutes ? null : minutes)}
                    >
                      {minutes}분
                    </Button>
                  ))}
                </div>
                {selectedTimer && (
                  <p className="text-xs text-muted-foreground mt-2 text-center">
                    {selectedTimer}분 후 자동 정지됩니다
                  </p>
                )}
              </div>

              {/* Additional Controls */}
              <div className="flex justify-center gap-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="bg-white/60 backdrop-blur-sm border-white/40"
                >
                  <Star className="w-4 h-4 mr-2" />
                  즐겨찾기
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="bg-white/60 backdrop-blur-sm border-white/40"
                >
                  🔀 랜덤 재생
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Benefits Section */}
        <Card className="bg-white/40 backdrop-blur-sm border-white/20">
          <CardContent className="p-4">
            <h4 className="text-sm mb-3 flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500" />
              컬러 테라피 효과
            </h4>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3 bg-white/40 rounded-lg">
                <div className="text-sm mb-1">🧠 집중력</div>
                <div className="text-xs text-muted-foreground">외부 소음 차단</div>
              </div>
              <div className="p-3 bg-white/40 rounded-lg">
                <div className="text-sm mb-1">😴 수면 개선</div>
                <div className="text-xs text-muted-foreground">깊은 잠 유도</div>
              </div>
              <div className="p-3 bg-white/40 rounded-lg">
                <div className="text-sm mb-1">🧘 스트레스 완화</div>
                <div className="text-xs text-muted-foreground">심리적 안정</div>
              </div>
              <div className="p-3 bg-white/40 rounded-lg">
                <div className="text-sm mb-1">👂 이명 완화</div>
                <div className="text-xs text-muted-foreground">귀울림 감소</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}