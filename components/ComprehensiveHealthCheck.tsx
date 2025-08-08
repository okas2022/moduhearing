import React, { useState } from 'react';
import { ChevronRight, Brain, Ear, Heart, TrendingUp, AlertTriangle, CheckCircle, ArrowRight, Home, Sparkles, Shield, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';

type CheckPhase = 'intro' | 'health' | 'hearing' | 'cognitive' | 'results';
type RiskLevel = 'low' | 'moderate' | 'high';

interface SurveyQuestion {
  id: string;
  question: string;
  options: { value: string; label: string; score: number }[];
}

interface Results {
  healthScore: number;
  hearingScore: number;
  cognitiveScore: number;
  overallRisk: RiskLevel;
  hearingRisk: RiskLevel;
  cognitiveRisk: RiskLevel;
}

export function ComprehensiveHealthCheck() {
  const [currentPhase, setCurrentPhase] = useState<CheckPhase>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [results, setResults] = useState<Results | null>(null);

  const healthQuestions: SurveyQuestion[] = [
    {
      id: 'age',
      question: '연령대를 선택해주세요',
      options: [
        { value: '20-39', label: '20-39세', score: 0 },
        { value: '40-59', label: '40-59세', score: 1 },
        { value: '60-74', label: '60-74세', score: 2 },
        { value: '75+', label: '75세 이상', score: 3 }
      ]
    },
    {
      id: 'exercise',
      question: '일주일에 운동을 얼마나 하시나요?',
      options: [
        { value: 'regular', label: '주 3회 이상 규칙적으로', score: 0 },
        { value: 'sometimes', label: '주 1-2회 가끔', score: 1 },
        { value: 'rarely', label: '월 1-2회 드물게', score: 2 },
        { value: 'never', label: '거의 하지 않음', score: 3 }
      ]
    },
    {
      id: 'smoking',
      question: '흡연 상태는 어떻게 되시나요?',
      options: [
        { value: 'never', label: '비흡연자', score: 0 },
        { value: 'quit', label: '금연 (1년 이상)', score: 1 },
        { value: 'light', label: '가끔 흡연', score: 2 },
        { value: 'heavy', label: '하루 1갑 이상', score: 3 }
      ]
    },
    {
      id: 'diabetes',
      question: '당뇨병이나 고혈압이 있으신가요?',
      options: [
        { value: 'none', label: '없음', score: 0 },
        { value: 'controlled', label: '있지만 잘 관리됨', score: 1 },
        { value: 'uncontrolled', label: '있고 관리가 어려움', score: 2 },
        { value: 'both', label: '당뇨와 고혈압 모두', score: 3 }
      ]
    },
    {
      id: 'stress',
      question: '평소 스트레스 수준은 어떤가요?',
      options: [
        { value: 'low', label: '거의 없음', score: 0 },
        { value: 'mild', label: '보통 수준', score: 1 },
        { value: 'high', label: '상당히 높음', score: 2 },
        { value: 'severe', label: '매우 심함', score: 3 }
      ]
    }
  ];

  const hearingQuestions: SurveyQuestion[] = [
    {
      id: 'volume',
      question: 'TV나 라디오 볼륨을 자주 높이시나요?',
      options: [
        { value: 'never', label: '전혀 그렇지 않다', score: 0 },
        { value: 'rarely', label: '거의 그렇지 않다', score: 1 },
        { value: 'sometimes', label: '가끔 그렇다', score: 2 },
        { value: 'often', label: '자주 그렇다', score: 3 }
      ]
    },
    {
      id: 'conversation',
      question: '대화 중 다시 말해달라고 요청하는 경우가 있나요?',
      options: [
        { value: 'never', label: '전혀 없다', score: 0 },
        { value: 'rarely', label: '가끔 있다', score: 1 },
        { value: 'sometimes', label: '종종 있다', score: 2 },
        { value: 'often', label: '자주 있다', score: 3 }
      ]
    },
    {
      id: 'noise_exposure',
      question: '시끄러운 환경(공사장, 콘서트 등)에 자주 노출되시나요?',
      options: [
        { value: 'never', label: '거의 노출되지 않음', score: 0 },
        { value: 'monthly', label: '월 1-2회', score: 1 },
        { value: 'weekly', label: '주 1-2회', score: 2 },
        { value: 'daily', label: '거의 매일', score: 3 }
      ]
    },
    {
      id: 'earphone',
      question: '이어폰/헤드폰을 하루에 얼마나 사용하시나요?',
      options: [
        { value: 'minimal', label: '1시간 미만', score: 0 },
        { value: 'moderate', label: '1-3시간', score: 1 },
        { value: 'heavy', label: '3-5시간', score: 2 },
        { value: 'excessive', label: '5시간 이상', score: 3 }
      ]
    },
    {
      id: 'tinnitus',
      question: '귀울림(이명) 증상이 있으신가요?',
      options: [
        { value: 'never', label: '전혀 없음', score: 0 },
        { value: 'rarely', label: '가끔 있음', score: 1 },
        { value: 'frequent', label: '자주 있음', score: 2 },
        { value: 'constant', label: '거의 항상', score: 3 }
      ]
    }
  ];

  const cognitiveQuestions: SurveyQuestion[] = [
    {
      id: 'memory',
      question: '최근 기억력에 변화를 느끼시나요?',
      options: [
        { value: 'better', label: '이전보다 좋아짐', score: 0 },
        { value: 'same', label: '변화 없음', score: 1 },
        { value: 'slightly_worse', label: '조금 나빠진 것 같음', score: 2 },
        { value: 'much_worse', label: '많이 나빠진 것 같음', score: 3 }
      ]
    },
    {
      id: 'names',
      question: '사람 이름이나 단어가 생각나지 않는 경우가 있나요?',
      options: [
        { value: 'never', label: '거의 없음', score: 0 },
        { value: 'rarely', label: '가끔 있음', score: 1 },
        { value: 'sometimes', label: '종종 있음', score: 2 },
        { value: 'often', label: '자주 있음', score: 3 }
      ]
    },
    {
      id: 'concentration',
      question: '집중력에 문제를 느끼시나요?',
      options: [
        { value: 'none', label: '전혀 없음', score: 0 },
        { value: 'mild', label: '가끔 어려움', score: 1 },
        { value: 'moderate', label: '종종 어려움', score: 2 },
        { value: 'severe', label: '자주 어려움', score: 3 }
      ]
    },
    {
      id: 'daily_tasks',
      question: '일상적인 일을 처리하는 데 어려움이 있나요?',
      options: [
        { value: 'none', label: '전혀 없음', score: 0 },
        { value: 'minimal', label: '거의 없음', score: 1 },
        { value: 'some', label: '가끔 있음', score: 2 },
        { value: 'frequent', label: '자주 있음', score: 3 }
      ]
    },
    {
      id: 'social',
      question: '사회적 활동이나 대화에 참여하는 것이 어떤가요?',
      options: [
        { value: 'active', label: '적극적으로 참여', score: 0 },
        { value: 'moderate', label: '보통 수준으로 참여', score: 1 },
        { value: 'limited', label: '제한적으로 참여', score: 2 },
        { value: 'avoid', label: '피하는 편', score: 3 }
      ]
    }
  ];

  const currentQuestions = () => {
    switch (currentPhase) {
      case 'health': return healthQuestions;
      case 'hearing': return hearingQuestions;
      case 'cognitive': return cognitiveQuestions;
      default: return [];
    }
  };

  const handleAnswer = (value: string) => {
    const questions = currentQuestions();
    const questionId = `${currentPhase}_${questions[currentQuestionIndex].id}`;
    setAnswers({ ...answers, [questionId]: value });
  };

  const nextQuestion = () => {
    const questions = currentQuestions();
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Move to next phase or calculate results
      if (currentPhase === 'health') {
        setCurrentPhase('hearing');
        setCurrentQuestionIndex(0);
      } else if (currentPhase === 'hearing') {
        setCurrentPhase('cognitive');
        setCurrentQuestionIndex(0);
      } else {
        calculateResults();
      }
    }
  };

  const calculateResults = () => {
    let healthScore = 0;
    let hearingScore = 0;
    let cognitiveScore = 0;

    // Calculate scores from answers
    Object.entries(answers).forEach(([key, value]) => {
      const [phase, questionId] = key.split('_');
      let questions: SurveyQuestion[] = [];
      
      if (phase === 'health') questions = healthQuestions;
      else if (phase === 'hearing') questions = hearingQuestions;
      else if (phase === 'cognitive') questions = cognitiveQuestions;

      const question = questions.find(q => q.id === questionId);
      const option = question?.options.find(o => o.value === value);
      
      if (option) {
        if (phase === 'health') healthScore += option.score;
        else if (phase === 'hearing') hearingScore += option.score;
        else if (phase === 'cognitive') cognitiveScore += option.score;
      }
    });

    const getRiskLevel = (score: number, maxScore: number): RiskLevel => {
      const percentage = (score / maxScore) * 100;
      if (percentage <= 30) return 'low';
      if (percentage <= 60) return 'moderate';
      return 'high';
    };

    const hearingRisk = getRiskLevel(hearingScore, 15);
    const cognitiveRisk = getRiskLevel(cognitiveScore, 15);
    const overallRisk = getRiskLevel(healthScore + hearingScore + cognitiveScore, 45);

    setResults({
      healthScore,
      hearingScore,
      cognitiveScore,
      overallRisk,
      hearingRisk,
      cognitiveRisk
    });

    setCurrentPhase('results');
  };

  const getProgressPercent = () => {
    const totalQuestions = healthQuestions.length + hearingQuestions.length + cognitiveQuestions.length;
    let completedQuestions = 0;

    if (currentPhase === 'health') {
      completedQuestions = currentQuestionIndex;
    } else if (currentPhase === 'hearing') {
      completedQuestions = healthQuestions.length + currentQuestionIndex;
    } else if (currentPhase === 'cognitive') {
      completedQuestions = healthQuestions.length + hearingQuestions.length + currentQuestionIndex;
    } else if (currentPhase === 'results') {
      completedQuestions = totalQuestions;
    }

    return (completedQuestions / totalQuestions) * 100;
  };

  const getRiskColor = (risk: RiskLevel) => {
    switch (risk) {
      case 'low': return 'border-success bg-success-light text-success';
      case 'moderate': return 'border-warning bg-warning-light text-warning';
      case 'high': return 'border-destructive bg-destructive-light text-destructive';
    }
  };

  const getRiskLabel = (risk: RiskLevel) => {
    switch (risk) {
      case 'low': return '낮음';
      case 'moderate': return '보통';
      case 'high': return '높음';
    }
  };

  if (currentPhase === 'intro') {
    return (
      <div className="bg-background min-h-full">
        {/* Header */}
        <div className="bg-gradient-primary p-6 text-white">
          <h2 className="text-xl font-bold text-white mb-1">종합 건강 검사</h2>
          <p className="text-white/90 text-sm">난청과 인지 기능 연관성 분석</p>
        </div>

        <div className="p-4 space-y-6 -mt-4">
          {/* Main Info Card */}
          <Card className="card-elevated relative overflow-hidden">
            <CardContent className="p-6 text-center">
              <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">종합 건강 검사</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                난청과 치매의 연관성을 분석하여<br />
                개인 맞춤형 건강 관리 방법을 제공합니다
              </p>
              <div className="absolute top-4 right-4">
                <Sparkles className="w-6 h-6 text-primary opacity-20" />
              </div>
            </CardContent>
          </Card>

          {/* Survey Overview */}
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                검사 구성
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 p-4 border border-border rounded-xl bg-blue-50">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-sm">
                  <Heart className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1">기본 건강 설문</h4>
                  <p className="text-sm text-muted-foreground">5문항 • 약 2분</p>
                </div>
                <Badge variant="secondary" className="bg-primary-lightest text-primary">
                  1단계
                </Badge>
              </div>

              <div className="flex items-center gap-4 p-4 border border-border rounded-xl bg-emerald-50">
                <div className="w-12 h-12 bg-success rounded-xl flex items-center justify-center shadow-sm">
                  <Ear className="w-6 h-6 text-success-foreground" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1">난청 위험도 설문</h4>
                  <p className="text-sm text-muted-foreground">5문항 • 약 2분</p>
                </div>
                <Badge variant="secondary" className="bg-success-light text-success">
                  2단계
                </Badge>
              </div>

              <div className="flex items-center gap-4 p-4 border border-border rounded-xl bg-purple-50">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center shadow-sm">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1">인지 기능 설문</h4>
                  <p className="text-sm text-muted-foreground">5문항 • 약 2분</p>
                </div>
                <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                  3단계
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Important Note */}
          <Card className="border-warning bg-warning-light">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-warning rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-4 h-4 text-warning-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold text-warning mb-2">난청과 치매의 연관성</h4>
                  <p className="text-sm text-warning leading-relaxed">
                    연구에 따르면 난청은 치매 위험을 2-5배 증가시킬 수 있습니다. 
                    조기 발견과 관리가 중요합니다.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Start Button */}
          <Button 
            className="w-full h-14 text-base font-semibold shadow-md"
            onClick={() => setCurrentPhase('health')}
          >
            <Shield className="w-5 h-5 mr-2" />
            검사 시작하기
          </Button>

          {/* Disclaimer */}
          <div className="text-center p-4 bg-muted rounded-xl">
            <p className="text-sm text-muted-foreground leading-relaxed">
              ⚠️ 본 검사는 선별검사로, 정확한 진단을 위해서는<br />
              전문의 상담을 받으시기 바랍니다.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (currentPhase !== 'results') {
    const questions = currentQuestions();
    const currentQuestion = questions[currentQuestionIndex];
    const currentAnswer = answers[`${currentPhase}_${currentQuestion.id}`];

    const phaseInfo = {
      health: { title: '기본 건강', icon: Heart, color: 'text-primary', bgColor: 'bg-primary-lightest' },
      hearing: { title: '난청 위험도', icon: Ear, color: 'text-success', bgColor: 'bg-success-light' },
      cognitive: { title: '인지 기능', icon: Brain, color: 'text-purple-600', bgColor: 'bg-purple-100' }
    };

    const info = phaseInfo[currentPhase as keyof typeof phaseInfo];

    return (
      <div className="bg-background min-h-full">
        {/* Header */}
        <div className="bg-gradient-primary p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-white">{info.title} 설문</h2>
              <p className="text-white/90 text-sm">
                {currentQuestionIndex + 1} / {questions.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <info.icon className="w-6 h-6 text-white" />
            </div>
          </div>
          <Progress value={getProgressPercent()} className="h-2 bg-white/20" />
        </div>

        <div className="p-4 space-y-6 -mt-4">
          {/* Question Card */}
          <Card className="card-elevated">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 ${info.bgColor} rounded-xl flex items-center justify-center`}>
                  <info.icon className={`w-6 h-6 ${info.color}`} />
                </div>
                <Badge variant="secondary" className={`${info.bgColor} ${info.color} border-0`}>
                  {info.title}
                </Badge>
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-6 leading-relaxed">
                {currentQuestion.question}
              </h3>

              <RadioGroup 
                value={currentAnswer || ''} 
                onValueChange={handleAnswer}
              >
                <div className="space-y-3">
                  {currentQuestion.options.map((option) => (
                    <div 
                      key={option.value} 
                      className={`flex items-center space-x-4 p-4 border rounded-xl transition-all cursor-pointer hover:bg-muted/50 ${
                        currentAnswer === option.value 
                          ? 'border-primary bg-primary-lightest' 
                          : 'border-border'
                      }`}
                    >
                      <RadioGroupItem value={option.value} id={option.value} />
                      <Label 
                        htmlFor={option.value} 
                        className="text-sm leading-relaxed cursor-pointer flex-1 font-medium text-foreground"
                      >
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Next Button */}
          <Button 
            className="w-full h-12 font-semibold shadow-md" 
            onClick={nextQuestion}
            disabled={!currentAnswer}
          >
            {currentQuestionIndex === questions.length - 1 && currentPhase === 'cognitive' 
              ? '결과 확인하기' 
              : '다음'
            }
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    );
  }

  // Results Phase
  if (!results) return null;

  return (
    <div className="bg-background min-h-full">
      {/* Header */}
      <div className="bg-gradient-primary p-6 text-white">
        <h2 className="text-xl font-bold text-white mb-1">검사 결과</h2>
        <p className="text-white/90 text-sm">종합 건강 상태 분석</p>
      </div>

      <div className="p-4 space-y-4 -mt-4">
        {/* Overall Risk */}
        <Card className={`card-elevated border-2 ${getRiskColor(results.overallRisk)}`}>
          <CardContent className="p-6 text-center">
            <TrendingUp className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-3">종합 위험도</h3>
            <Badge variant="outline" className="text-lg px-4 py-2 border-current">
              {getRiskLabel(results.overallRisk)}
            </Badge>
          </CardContent>
        </Card>

        {/* Detailed Results */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">상세 분석</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className={`flex items-center justify-between p-4 border-2 rounded-xl ${getRiskColor(results.hearingRisk)}`}>
              <div className="flex items-center gap-3">
                <Ear className="w-6 h-6" />
                <span className="font-semibold">난청 위험도</span>
              </div>
              <Badge variant="outline" className="border-current font-semibold">
                {getRiskLabel(results.hearingRisk)}
              </Badge>
            </div>

            <div className={`flex items-center justify-between p-4 border-2 rounded-xl ${getRiskColor(results.cognitiveRisk)}`}>
              <div className="flex items-center gap-3">
                <Brain className="w-6 h-6" />
                <span className="font-semibold">인지 기능 위험도</span>
              </div>
              <Badge variant="outline" className="border-current font-semibold">
                {getRiskLabel(results.cognitiveRisk)}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Hearing-Dementia Connection */}
        <Card className="card-elevated border-primary bg-primary-lightest">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-primary">난청과 치매의 연관성</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-2 shadow-md">
                  <Ear className="w-8 h-8 text-primary-foreground" />
                </div>
                <p className="text-sm font-medium text-primary">난청</p>
              </div>
              <ArrowRight className="w-6 h-6 text-primary" />
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-2 shadow-md">
                  <Brain className="w-8 h-8 text-primary-foreground" />
                </div>
                <p className="text-sm font-medium text-primary">인지 부하</p>
              </div>
              <ArrowRight className="w-6 h-6 text-primary" />
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-2 shadow-md">
                  <AlertTriangle className="w-8 h-8 text-primary-foreground" />
                </div>
                <p className="text-sm font-medium text-primary">치매 위험</p>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <p className="text-sm text-foreground leading-relaxed font-medium">
                {results.hearingRisk === 'high' && results.cognitiveRisk === 'high' 
                  ? "난청과 인지 기능 모두 위험도가 높습니다. 전문의 상담을 권장합니다."
                  : results.hearingRisk === 'high' 
                  ? "난청 위험이 높습니다. 청력 관리를 통해 인지 기능 저하를 예방할 수 있습니다."
                  : results.cognitiveRisk === 'high'
                  ? "인지 기능에 주의가 필요합니다. 청력 건강도 함께 관리하세요."
                  : "현재 상태가 양호합니다. 지속적인 관리로 건강을 유지하세요."
                }
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">맞춤 권장사항</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {results.hearingRisk !== 'low' && (
              <div className="flex items-start gap-3 p-4 bg-success-light rounded-xl border border-success">
                <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-success mb-1">정기적인 청력 검사</p>
                  <p className="text-sm text-success">6개월마다 청력 상태를 확인하세요</p>
                </div>
              </div>
            )}

            {results.cognitiveRisk !== 'low' && (
              <div className="flex items-start gap-3 p-4 bg-purple-100 rounded-xl border border-purple-300">
                <CheckCircle className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-purple-700 mb-1">인지 기능 훈련</p>
                  <p className="text-sm text-purple-600">매일 청력 미션으로 뇌를 활성화하세요</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3 p-4 bg-success-light rounded-xl border border-success">
              <CheckCircle className="w-6 h-6 text-success flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-success mb-1">생활습관 개선</p>
                <p className="text-sm text-success">규칙적인 운동과 사회활동 참여</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button className="w-full h-12 font-semibold shadow-md" onClick={() => {}}>
            <ArrowRight className="w-4 h-4 mr-2" />
            청력 미션 시작하기
          </Button>
          
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-12 font-medium" onClick={() => setCurrentPhase('intro')}>
              다시 검사
            </Button>
            <Button variant="outline" className="h-12 font-medium" onClick={() => {}}>
              <Home className="w-4 h-4 mr-2" />
              홈으로
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}