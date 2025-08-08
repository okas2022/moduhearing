import React, { useState } from 'react';
import { Package, Star, Calendar, CreditCard, Filter, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface RentalProduct {
  id: string;
  name: string;
  brand: string;
  type: string;
  monthlyPrice: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  features: string[];
  image: string;
  isPopular: boolean;
  minRentalPeriod: number;
}

export function RentalService() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');

  const rentalProducts: RentalProduct[] = [
    {
      id: '1',
      name: 'Premium Air 360',
      brand: '오티콘',
      type: 'RIC',
      monthlyPrice: 120000,
      originalPrice: 2400000,
      rating: 4.8,
      reviewCount: 89,
      features: ['블루투스', '충전식', '방수', 'AI 소음감소'],
      image: '/api/placeholder/200/150',
      isPopular: true,
      minRentalPeriod: 3
    },
    {
      id: '2',
      name: 'Smart Connect Pro',
      brand: '포낙',
      type: 'BTE',
      monthlyPrice: 95000,
      originalPrice: 1900000,
      rating: 4.6,
      reviewCount: 127,
      features: ['블루투스', '앱 연동', '자동 프로그램'],
      image: '/api/placeholder/200/150',
      isPopular: false,
      minRentalPeriod: 1
    },
    {
      id: '3',
      name: 'Invisible Nano',
      brand: '스타키',
      type: 'CIC',
      monthlyPrice: 85000,
      originalPrice: 1700000,
      rating: 4.5,
      reviewCount: 156,
      features: ['초소형', '자연스러운 착용감', '피드백 방지'],
      image: '/api/placeholder/200/150',
      isPopular: false,
      minRentalPeriod: 1
    },
    {
      id: '4',
      name: 'Advanced Health',
      brand: '지멘스',
      type: 'RIC',
      monthlyPrice: 110000,
      originalPrice: 2200000,
      rating: 4.7,
      reviewCount: 203,
      features: ['헬스 모니터링', '낙상 감지', '긴급호출'],
      image: '/api/placeholder/200/150',
      isPopular: true,
      minRentalPeriod: 6
    }
  ];

  const filteredProducts = rentalProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterType === 'all') return matchesSearch;
    return matchesSearch && product.type === filterType;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.monthlyPrice - b.monthlyPrice;
      case 'price-high':
        return b.monthlyPrice - a.monthlyPrice;
      case 'rating':
        return b.rating - a.rating;
      case 'popularity':
      default:
        return b.isPopular ? 1 : -1;
    }
  });

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <h2>보청기 렌탈 서비스</h2>
        <p className="text-muted-foreground">
          최신 보청기를 부담 없는 월 렌탈료로 이용해보세요
        </p>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="제품명 또는 브랜드 검색"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-3">
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체 타입</SelectItem>
              <SelectItem value="RIC">RIC</SelectItem>
              <SelectItem value="BTE">BTE</SelectItem>
              <SelectItem value="CIC">CIC</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popularity">인기순</SelectItem>
              <SelectItem value="price-low">낮은 가격순</SelectItem>
              <SelectItem value="price-high">높은 가격순</SelectItem>
              <SelectItem value="rating">평점순</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Benefits Banner */}
      <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <CardContent className="p-4">
          <h3 className="mb-2">렌탈 서비스 혜택</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>• 무료 피팅 서비스</div>
            <div>• 24시간 A/S 지원</div>
            <div>• 언제든 업그레이드</div>
            <div>• 분실/파손 보험</div>
          </div>
        </CardContent>
      </Card>

      {/* Product List */}
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {sortedProducts.length}개의 제품이 있습니다
        </p>

        {sortedProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="flex">
                {/* Product Image */}
                <div className="w-24 h-24 bg-muted flex items-center justify-center">
                  <Package className="w-8 h-8 text-muted-foreground" />
                </div>

                {/* Product Info */}
                <div className="flex-1 p-4">
                  <div className="space-y-2">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4>{product.name}</h4>
                          {product.isPopular && (
                            <Badge variant="destructive" className="text-xs">인기</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {product.brand} • {product.type} 타입
                        </p>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{product.rating}</span>
                      <span className="text-muted-foreground">({product.reviewCount})</span>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-1">
                      {product.features.slice(0, 3).map((feature, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {product.features.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{product.features.length - 3}
                        </Badge>
                      )}
                    </div>

                    {/* Price */}
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-lg">
                            월 {product.monthlyPrice.toLocaleString()}원
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          정가 {product.originalPrice.toLocaleString()}원
                        </p>
                        <p className="text-xs text-muted-foreground">
                          최소 {product.minRentalPeriod}개월
                        </p>
                      </div>
                      <Button size="sm">
                        렌탈 신청
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Rental Process */}
      <Card>
        <CardHeader>
          <CardTitle>렌탈 이용 절차</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm">
                1
              </div>
              <div>
                <p>온라인 신청 및 상담 예약</p>
                <p className="text-sm text-muted-foreground">제품 선택 후 신청서 작성</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm">
                2
              </div>
              <div>
                <p>전문센터 방문 피팅</p>
                <p className="text-sm text-muted-foreground">청력검사 및 개인 맞춤 조정</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm">
                3
              </div>
              <div>
                <p>2주 체험 및 최종 확정</p>
                <p className="text-sm text-muted-foreground">만족하시면 렌탈 계약 체결</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact */}
      <Card className="text-center">
        <CardContent className="p-6">
          <h4 className="mb-2">렌탈 문의</h4>
          <p className="text-sm text-muted-foreground mb-4">
            전문 상담원이 맞춤 상담을 도와드립니다
          </p>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              전화 상담
            </Button>
            <Button className="flex-1">
              온라인 상담
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}