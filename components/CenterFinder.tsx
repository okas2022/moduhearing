import React, { useState } from 'react';
import { MapPin, Phone, Clock, Star, Filter } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';

interface Center {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: string;
  rating: number;
  reviewCount: number;
  services: string[];
  hours: string;
  isOpen: boolean;
}

export function CenterFinder() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const centers: Center[] = [
    {
      id: '1',
      name: '서울청력센터',
      address: '서울시 강남구 테헤란로 123',
      phone: '02-123-4567',
      distance: '0.5km',
      rating: 4.8,
      reviewCount: 127,
      services: ['청력검사', '보청기 피팅', '수리', 'A/S'],
      hours: '09:00 - 18:00',
      isOpen: true
    },
    {
      id: '2',
      name: '프리미엄 보청기클리닉',
      address: '서울시 강남구 역삼동 456',
      phone: '02-234-5678',
      distance: '0.8km',
      rating: 4.6,
      reviewCount: 89,
      services: ['청력검사', '보청기 피팅', '원격상담'],
      hours: '10:00 - 19:00',
      isOpen: true
    },
    {
      id: '3',
      name: '한국보청기센터',
      address: '서울시 서초구 방배동 789',
      phone: '02-345-6789',
      distance: '1.2km',
      rating: 4.5,
      reviewCount: 156,
      services: ['청력검사', '보청기 피팅', '수리', '렌탈'],
      hours: '09:00 - 17:00',
      isOpen: false
    },
    {
      id: '4',
      name: '청음보청기전문센터',
      address: '서울시 강남구 신사동 321',
      phone: '02-456-7890',
      distance: '1.5km',
      rating: 4.7,
      reviewCount: 203,
      services: ['청력검사', '보청기 피팅', 'A/S', '상담'],
      hours: '09:30 - 18:30',
      isOpen: true
    }
  ];

  const filteredCenters = centers.filter(center => {
    const matchesSearch = center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         center.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'open') {
      return matchesSearch && center.isOpen;
    }
    
    return matchesSearch;
  });

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="space-y-4">
        <h2>내 주변 보청기 센터</h2>
        
        {/* Search */}
        <Input
          placeholder="센터명 또는 지역을 검색하세요"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full"
        />

        {/* Filters */}
        <div className="flex gap-2">
          <Button
            variant={selectedFilter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedFilter('all')}
          >
            전체
          </Button>
          <Button
            variant={selectedFilter === 'open' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedFilter('open')}
          >
            영업중
          </Button>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {filteredCenters.length}개의 센터를 찾았습니다
        </p>

        {filteredCenters.map((center) => (
          <Card key={center.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4>{center.name}</h4>
                      {center.isOpen ? (
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          영업중
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-red-600 border-red-600">
                          영업종료
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{center.rating}</span>
                      <span>({center.reviewCount})</span>
                      <span className="mx-2">•</span>
                      <span>{center.distance}</span>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{center.address}</span>
                </div>

                {/* Hours */}
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{center.hours}</span>
                </div>

                {/* Services */}
                <div className="flex flex-wrap gap-1">
                  {center.services.map((service, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {service}
                    </Badge>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Phone className="w-4 h-4 mr-1" />
                    전화하기
                  </Button>
                  <Button size="sm" className="flex-1">
                    길찾기
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}