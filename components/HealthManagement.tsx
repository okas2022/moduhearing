import React, { useState } from 'react';
import { Activity, Brain, Pill, Calendar, TrendingUp, Award, ChevronRight, Play } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

export function HealthManagement() {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);

  const healthData = {
    earAge: {
      actualAge: 45,
      earAge: 38,
      improvement: 7,
      lastTest: '2024-08-05'
    },
    dementiaRisk: {
      riskLevel: 'low',
      score: 28,
      maxScore: 30,
      lastTest: '2024-08-03'
    }
  };

  const supplements = [
    {
      id: '1',
      name: '오메가-3',
      description: '뇌 건강과 염증 감소에 도움',
      rating: 4.8,
      price: '29,900원',
      category: '청력 보호',
      ingredients: ['EPA', 'DHA', '비타민E'],
      benefits: ['염증 감소', '혈액 순환 개선', '뇌 건강']
    },
    {
      id: '2',
      name: '마그네슘 복합체',
      description: '청력 손상 예방과 신경 보호',
      rating: 4.6,
      price: '19,900원',
      category: '신경 보호',
      ingredients: ['마그네슘', '아연', '비타민B'],
      benefits: ['신경 보호', '스트레스 완화', '청력 보호']
    },
    {
      id: '3',
      name: '은행잎 추출물',
      description: '혈액 순환 개선으로 귀 건강 지원',
      rating: 4.4,
      price: '24,900원',
      category: '혈액 순환',
      ingredients: ['은행잎', '빌베리', '코엔자임Q10'],
      benefits: ['혈액 순환', '항산화', '인지 기능']
    }
  ];

  if (selectedSection === 'ear-age') {
    return (
      <div className="bg-gray-50 min-h-full">
        <div className="bg-white p-4 border-b">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setSelectedSection(null)}>
              ←
            </Button>
            <h2 className="text-lg">귀 생체 나이 측정</h2>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Current Status */}
          <Card className="bg-gradient-to-br from-teal-400 to-teal-500 border-0">
            <CardContent className="p-4 text-center">
              <h3 className="text-white text-lg mb-2">현재 귀 나이</h3>
              <div className="flex items-center justify-center gap-4 mb-3">
                <div className="text-center">
                  <p className="text-white/80 text-xs">실제 나이</p>
                  <p className="text-white text-2xl">{healthData.earAge.actualAge}세</p>
                </div>
                <div className="text-white text-lg">vs</div>
                <div className="text-center">
                  <p className="text-white/80 text-xs">귀 나이</p>
                  <p className="text-white text-2xl">{healthData.earAge.earAge}세</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-white/90 text-teal-700">
                {healthData.earAge.improvement}년 젊음
              </Badge>
            </CardContent>
          </Card>

          {/* Test Button */}
          <Card>
            <CardContent className="p-4 text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Activity className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="mb-2">새로운 검사 받기</h3>
              <p className="text-sm text-muted-foreground mb-4">
                청력 검사를 통해 현재 귀 나이를 측정해보세요
              </p>
              <Button className="w-full">
                <Play className="w-4 h-4 mr-2" />
                검사 시작하기
              </Button>
            </CardContent>
          </Card>

          {/* Progress Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">월별 변화 추이</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>1월</span>
                  <span>42세</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>2월</span>
                  <span>40세</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>3월</span>
                  <span>38세</span>
                </div>
                <Progress value={95} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">귀 나이 개선 팁</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 p-2 border rounded-lg">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xs">1</span>
                </div>
                <div>
                  <p className="text-sm">규칙적인 청력 운동</p>
                  <p className="text-xs text-muted-foreground">매일 10분씩 청력 훈련하기</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-2 border rounded-lg">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-xs">2</span>
                </div>
                <div>
                  <p className="text-sm">소음 환경 피하기</p>
                  <p className="text-xs text-muted-foreground">85dB 이상 소음 노출 최소화</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-2 border rounded-lg">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 text-xs">3</span>
                </div>
                <div>
                  <p className="text-sm">영양 보충</p>
                  <p className="text-xs text-muted-foreground">오메가-3, 마그네슘 섭취</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (selectedSection === 'dementia-risk') {
    return (
      <div className="bg-gray-50 min-h-full">
        <div className="bg-white p-4 border-b">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setSelectedSection(null)}>
              ←
            </Button>
            <h2 className="text-lg">치매 위험도 분석</h2>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Risk Level */}
          <Card className="bg-gradient-to-br from-green-400 to-green-500 border-0">
            <CardContent className="p-4 text-center">
              <Brain className="w-12 h-12 text-white mx-auto mb-3" />
              <h3 className="text-white text-lg mb-2">현재 위험도</h3>
              <Badge variant="secondary" className="bg-white/90 text-green-700 mb-2">
                낮음 (Low Risk)
              </Badge>
              <p className="text-white/90 text-sm">
                인지 기능 점수: {healthData.dementiaRisk.score}/{healthData.dementiaRisk.maxScore}
              </p>
            </CardContent>
          </Card>

          {/* Test Button */}
          <Card>
            <CardContent className="p-4 text-center">
              <h3 className="mb-2">새로운 검사 받기</h3>
              <p className="text-sm text-muted-foreground mb-4">
                간단한 인지 기능 테스트로 치매 위험도를 확인하세요
              </p>
              <Button className="w-full">
                <Brain className="w-4 h-4 mr-2" />
                Mini-Cog 검사 시작
              </Button>
            </CardContent>
          </Card>

          {/* Risk Factors */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">위험 요인 분석</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="text-sm">청력 상태</p>
                  <p className="text-xs text-muted-foreground">정상 범위</p>
                </div>
                <Badge variant="outline" className="text-green-600 border-green-600">양호</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="text-sm">운동 빈도</p>
                  <p className="text-xs text-muted-foreground">주 2-3회</p>
                </div>
                <Badge variant="outline" className="text-yellow-600 border-yellow-600">보통</Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="text-sm">사회적 활동</p>
                  <p className="text-xs text-muted-foreground">활발함</p>
                </div>
                <Badge variant="outline" className="text-green-600 border-green-600">양호</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">맞춤 관리 방법</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 border rounded-lg">
                <h4 className="text-sm mb-1">청력 보호 지속</h4>
                <p className="text-xs text-muted-foreground">
                  현재 좋은 청력을 유지하여 인지 기능 보호
                </p>
              </div>
              
              <div className="p-3 border rounded-lg">
                <h4 className="text-sm mb-1">규칙적인 운동</h4>
                <p className="text-xs text-muted-foreground">
                  주 3-4회 유산소 운동으로 뇌 건강 증진
                </p>
              </div>
              
              <div className="p-3 border rounded-lg">
                <h4 className="text-sm mb-1">뇌 훈련 게임</h4>
                <p className="text-xs text-muted-foreground">
                  인지 기능 향상을 위한 뇌 훈련 활동
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (selectedSection === 'supplements') {
    return (
      <div className="bg-gray-50 min-h-full">
        <div className="bg-white p-4 border-b">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setSelectedSection(null)}>
              ←
            </Button>
            <h2 className="text-lg">기능식품 추천</h2>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {/* Recommendation Banner */}
          <Card className="bg-gradient-to-br from-orange-400 to-orange-500 border-0">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Pill className="w-8 h-8 text-white" />
                <div>
                  <h3 className="text-white text-base mb-1">맞춤 추천</h3>
                  <p className="text-white/90 text-sm">
                    귀하의 검사 결과를 바탕으로 선별된 제품들입니다
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Supplements List */}
          {supplements.map((supplement) => (
            <Card key={supplement.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex gap-3">
                  <div className="w-20 h-20 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Pill className="w-8 h-8 text-orange-600" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="mb-1">{supplement.name}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {supplement.category}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-orange-600">{supplement.price}</p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <span>⭐</span>
                          <span>{supplement.rating}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                      {supplement.description}
                    </p>
                    
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">주요 성분</p>
                        <div className="flex gap-1 flex-wrap">
                          {supplement.ingredients.map((ingredient, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {ingredient}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">기대 효과</p>
                        <div className="flex gap-1 flex-wrap">
                          {supplement.benefits.map((benefit, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {benefit}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <Button size="sm" className="w-full mt-3">
                      자세히 보기
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Disclaimer */}
          <Card>
            <CardContent className="p-3">
              <p className="text-xs text-muted-foreground text-center">
                ⚠️ 본 추천은 참고용이며, 복용 전 전문의와 상담하시기 바랍니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white p-4 border-b">
        <h2 className="text-lg">건강 관리</h2>
        <p className="text-sm text-muted-foreground">종합적인 청력 및 뇌 건강 관리</p>
      </div>

      <div className="p-4 space-y-4">
        {/* Main Features */}
        <div className="grid grid-cols-1 gap-3">
          {/* Ear Bio Age */}
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setSelectedSection('ear-age')}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Activity className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="mb-1">귀 생체 나이</h3>
                    <p className="text-sm text-muted-foreground">현재 38세 (실제 45세)</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="secondary" className="mb-1">7년 젊음</Badge>
                  <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dementia Risk */}
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setSelectedSection('dementia-risk')}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Brain className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="mb-1">치매 위험도</h3>
                    <p className="text-sm text-muted-foreground">낮음 (28/30점)</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="text-green-600 border-green-600 mb-1">안전</Badge>
                  <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Functional Foods */}
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setSelectedSection('supplements')}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Pill className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="mb-1">맞춤 기능식품</h3>
                    <p className="text-sm text-muted-foreground">3개 제품 추천</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="secondary" className="mb-1">NEW</Badge>
                  <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Health Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              건강 지표 요약
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
              <div>
                <p className="text-sm">청력 상태</p>
                <p className="text-xs text-muted-foreground">최근 검사: 8월 5일</p>
              </div>
              <Badge variant="outline" className="text-teal-600 border-teal-600">우수</Badge>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm">인지 기능</p>
                <p className="text-xs text-muted-foreground">최근 검사: 8월 3일</p>
              </div>
              <Badge variant="outline" className="text-green-600 border-green-600">정상</Badge>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <p className="text-sm">예방 관리</p>
                <p className="text-xs text-muted-foreground">이번 주 활동</p>
              </div>
              <Badge variant="outline" className="text-blue-600 border-blue-600">활발</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">빠른 실행</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              검사 예약
            </Button>
            <Button variant="outline" size="sm">
              <Award className="w-4 h-4 mr-2" />
              성과 보기
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}