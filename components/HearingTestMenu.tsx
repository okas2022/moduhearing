import React from 'react';
import { Headphones, Brain, Heart, ChevronRight, Clock, FileText, Zap, Star, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface HearingTestMenuProps {
  onNavigate: (route: string) => void;
}

export function HearingTestMenu({ onNavigate }: HearingTestMenuProps) {
  return (
    <div className="bg-background min-h-full">
      {/* Header */}
      <div className="bg-gradient-primary p-6 text-white">
        <h2 className="text-xl font-bold text-white mb-1">청력 검사</h2>
        <p className="text-white/90 text-sm">청력과 인지 건강을 종합적으로 확인하세요</p>
      </div>

      <div className="p-4 space-y-6 -mt-4">
        {/* Quick Test Card */}
        <Card 
          className="card-elevated card-interactive cursor-pointer bg-gradient-to-br from-blue-50 to-blue-100 border-primary"
          onClick={() => onNavigate('hearing-test-basic')}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center shadow-md">
                <Headphones className="w-10 h-10 text-primary-foreground" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-lg font-bold text-primary">기본 청력 검사</h3>
                  <Badge variant="secondary" className="bg-blue-200 text-blue-700 font-medium">
                    빠른 검사
                  </Badge>
                </div>
                <p className="text-sm text-blue-700 mb-4 leading-relaxed">
                  주파수별 청력 상태를 빠르게 확인
                </p>
                <div className="flex items-center gap-6 text-sm text-blue-600">
                  <span className="flex items-center gap-2 font-medium">
                    <Clock className="w-4 h-4" />
                    3분
                  </span>
                  <span className="flex items-center gap-2 font-medium">
                    <FileText className="w-4 h-4" />
                    6문항
                  </span>
                </div>
              </div>
              
              <ChevronRight className="w-7 h-7 text-primary" />
            </div>
          </CardContent>
        </Card>

        {/* Comprehensive Test Card */}
        <Card 
          className="card-elevated card-interactive cursor-pointer bg-gradient-to-br from-purple-50 to-purple-100 border-purple-300 relative overflow-hidden"
          onClick={() => onNavigate('hearing-test-comprehensive')}
        >
          <CardContent className="p-6 relative z-10">
            <div className="absolute top-4 right-4">
              <Star className="w-6 h-6 text-purple-400" />
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-purple-600 rounded-2xl flex items-center justify-center shadow-md">
                <Brain className="w-10 h-10 text-white" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-lg font-bold text-purple-800">종합 건강 검사</h3>
                  <Badge variant="secondary" className="bg-purple-200 text-purple-700 font-medium">
                    추천
                  </Badge>
                </div>
                <p className="text-sm text-purple-700 mb-4 leading-relaxed">
                  난청과 치매 위험도를 종합 분석
                </p>
                <div className="flex items-center gap-6 text-sm text-purple-600">
                  <span className="flex items-center gap-2 font-medium">
                    <Clock className="w-4 h-4" />
                    6분
                  </span>
                  <span className="flex items-center gap-2 font-medium">
                    <FileText className="w-4 h-4" />
                    15문항
                  </span>
                </div>
              </div>
              
              <ChevronRight className="w-7 h-7 text-purple-600" />
            </div>
          </CardContent>
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-200/30 rounded-full -translate-y-12 translate-x-12"></div>
          <div className="absolute bottom-0 left-0 w-16 h-16 bg-purple-300/20 rounded-full translate-y-8 -translate-x-8"></div>
        </Card>

        {/* Benefits Section */}
        <Card className="card-elevated">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              왜 종합 검사가 중요한가요?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-red-50 rounded-xl border border-red-200">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-red-600 font-bold text-lg">!</span>
              </div>
              <div>
                <h4 className="font-semibold text-red-800 mb-2">난청은 치매 위험을 증가시킵니다</h4>
                <p className="text-sm text-red-700 leading-relaxed">
                  경도 난청 시 2배, 중등도 난청 시 3배, 고도 난청 시 5배까지 
                  치매 위험이 증가할 수 있습니다.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-success-light rounded-xl border border-success">
              <div className="w-12 h-12 bg-success rounded-xl flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-success-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-success mb-2">조기 발견과 관리가 핵심</h4>
                <p className="text-sm text-success leading-relaxed">
                  난청을 조기에 발견하고 적절히 관리하면 
                  인지 기능 저하를 예방할 수 있습니다.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-primary-lightest rounded-xl border border-primary">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <Brain className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-2">개인 맞춤형 관리 방법</h4>
                <p className="text-sm text-primary leading-relaxed">
                  검사 결과를 바탕으로 생활습관 개선과 
                  예방 활동을 추천해드립니다.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card className="card-elevated bg-gradient-to-r from-muted to-secondary">
          <CardContent className="p-6">
            <h4 className="text-lg font-semibold text-center mb-4 text-foreground">검사 통계</h4>
            <div className="grid grid-cols-3 gap-6 text-center">
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-primary-foreground text-sm font-bold">📊</span>
                </div>
                <p className="text-2xl font-bold text-primary mb-1">2,847</p>
                <p className="text-xs text-muted-foreground">이번 달 검사</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-success-foreground text-sm font-bold">✓</span>
                </div>
                <p className="text-2xl font-bold text-success mb-1">94%</p>
                <p className="text-xs text-muted-foreground">정확도</p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm">
                <div className="w-8 h-8 bg-warning rounded-full flex items-center justify-center mx-auto mb-2">
                  <Star className="w-4 h-4 text-warning-foreground" />
                </div>
                <p className="text-2xl font-bold text-warning mb-1">4.8</p>
                <p className="text-xs text-muted-foreground">만족도</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center py-6">
          <div className="bg-muted rounded-xl p-4 mb-4">
            <p className="text-sm text-muted-foreground mb-2 font-medium">
              💡 정확한 검사를 위해 조용한 환경에서 진행해주세요
            </p>
          </div>
          
          <Button 
            size="lg"
            className="w-full h-14 text-base font-semibold shadow-md"
            onClick={() => onNavigate('hearing-test-comprehensive')}
          >
            <Zap className="w-5 h-5 mr-2" />
            종합 검사로 시작하기
          </Button>
        </div>
      </div>
    </div>
  );
}