import React, { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

interface OnboardingProps {
  onComplete: () => void;
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "청력은 훈련할수록 좋아집니다",
      description: "매일 2분, 귀를 지키는 청능 재활 퀴즈",
      image: "🦻",
      bgColor: "from-blue-400 to-blue-500"
    },
    {
      id: 2,
      title: "귀도 스트레칭이 필요해요",
      description: "스트레스 완화와 혈류 개선으로 귀 건강 지키기",
      image: "🧘‍♀️",
      bgColor: "from-teal-400 to-teal-500"
    },
    {
      id: 3,
      title: "건강이 곧 아바타의 성장",
      description: "건강 관리와 재미를 동시에",
      image: "🌱",
      bgColor: "from-green-400 to-green-500"
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center p-4">
        <h1 className="text-lg">모두의 청력</h1>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onComplete}
          className="text-muted-foreground"
        >
          건너뛰기
        </Button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center p-6">
        {/* Image Card */}
        <Card className={`bg-gradient-to-br ${currentSlideData.bgColor} border-0 mb-8`}>
          <CardContent className="p-12 text-center">
            <div className="text-8xl mb-4 animate-bounce">
              {currentSlideData.image}
            </div>
          </CardContent>
        </Card>

        {/* Content */}
        <div className="text-center mb-8">
          <h2 className="text-xl mb-4 leading-relaxed">
            {currentSlideData.title}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {currentSlideData.description}
          </p>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center gap-2 mb-8">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-blue-600 w-6'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="p-6 space-y-4">
        <Button 
          className="w-full h-12" 
          onClick={nextSlide}
        >
          {currentSlide === slides.length - 1 ? (
            "시작하기"
          ) : (
            <>
              다음 <ChevronRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>

        {currentSlide > 0 && (
          <Button 
            variant="outline" 
            className="w-full h-12" 
            onClick={prevSlide}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            이전
          </Button>
        )}
      </div>

      {/* Bottom Safe Area */}
      <div className="safe-area-inset-bottom" />
    </div>
  );
}