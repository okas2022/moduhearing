import React, { useState } from 'react';
import { Search, Filter, Play, BookOpen, Image, Eye, Clock, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface Content {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'image' | 'text';
  category: string;
  duration: string;
  views: number;
  likes: number;
  thumbnail: string;
  isBookmarked: boolean;
  publishedDate: string;
}

export function PreventionContent() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const categories = [
    { id: 'all', name: '전체', count: 89 },
    { id: 'prevention', name: '난청 예방', count: 34 },
    { id: 'exercise', name: '청력 운동', count: 23 },
    { id: 'lifestyle', name: '생활습관', count: 18 },
    { id: 'nutrition', name: '영양관리', count: 14 }
  ];

  const contents: Content[] = [
    {
      id: '1',
      title: '60-60 규칙으로 이어폰 안전하게 사용하기',
      description: '이어폰 사용 시 청력 손상을 예방하는 가장 효과적인 방법인 60-60 규칙에 대해 자세히 알아보세요.',
      type: 'video',
      category: '난청 예방',
      duration: '3분 24초',
      views: 1234,
      likes: 89,
      thumbnail: 'https://images.unsplash.com/photo-1545996124-0501ebae84d0?w=400&h=300&fit=crop',
      isBookmarked: false,
      publishedDate: '2024-08-05'
    },
    {
      id: '2',
      title: '연령대별 청력 검사 가이드',
      description: '연령에 따른 청력 변화와 정기 검사의 중요성, 권장 검사 주기에 대한 완벽 가이드입니다.',
      type: 'text',
      category: '생활습관',
      duration: '5분 읽기',
      views: 892,
      likes: 67,
      thumbnail: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop',
      isBookmarked: true,
      publishedDate: '2024-08-04'
    },
    {
      id: '3',
      title: '귀 건강에 좋은 음식 7가지',
      description: '청력 보호와 귀 건강 증진에 도움이 되는 영양소와 음식들을 소개합니다.',
      type: 'image',
      category: '영양관리',
      duration: '2분 읽기',
      views: 756,
      likes: 102,
      thumbnail: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop',
      isBookmarked: false,
      publishedDate: '2024-08-03'
    },
    {
      id: '4',
      title: '소음성 난청 예방을 위한 직장 환경 관리',
      description: '시끄러운 작업 환경에서 청력을 보호하는 방법과 필요한 보호 장비에 대해 알아보세요.',
      type: 'video',
      category: '난청 예방',
      duration: '6분 12초',
      views: 1089,
      likes: 78,
      thumbnail: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=300&fit=crop',
      isBookmarked: true,
      publishedDate: '2024-08-02'
    },
    {
      id: '5',
      title: '간단한 청력 자가 체크 방법',
      description: '집에서 간단히 할 수 있는 청력 자가 진단 방법들을 단계별로 설명합니다.',
      type: 'text',
      category: '청력 운동',
      duration: '4분 읽기',
      views: 643,
      likes: 55,
      thumbnail: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop',
      isBookmarked: false,
      publishedDate: '2024-08-01'
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="w-3 h-3" />;
      case 'image':
        return <Image className="w-3 h-3" />;
      case 'text':
        return <BookOpen className="w-3 h-3" />;
      default:
        return <BookOpen className="w-3 h-3" />;
    }
  };

  const filteredContents = contents.filter(content => {
    const matchesCategory = selectedCategory === 'all' || 
                           categories.find(cat => cat.id === selectedCategory)?.name === content.category;
    const matchesType = selectedType === 'all' || content.type === selectedType;
    const matchesSearch = content.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         content.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesType && matchesSearch;
  });

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white p-4 border-b">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg">예방 콘텐츠</h2>
          <div className="flex items-center gap-2">
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-20 h-7 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">전체</SelectItem>
                <SelectItem value="video">영상</SelectItem>
                <SelectItem value="image">이미지</SelectItem>
                <SelectItem value="text">텍스트</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="콘텐츠를 검색해보세요"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 text-sm h-9"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="whitespace-nowrap text-xs h-7 px-3"
            >
              {category.name}
              <Badge variant="secondary" className="ml-1 text-xs px-1 py-0">
                {category.count}
              </Badge>
            </Button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Featured Content */}
        <Card className="bg-gradient-to-br from-teal-400 to-teal-500 border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <Play className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <Badge variant="secondary" className="text-xs mb-2">오늘의 추천</Badge>
                <h3 className="text-white text-sm mb-1">청력 보호를 위한 5가지 습관</h3>
                <p className="text-white/80 text-xs">일상에서 실천할 수 있는 간단한 방법들</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card>
            <CardContent className="p-3 text-center">
              <BookOpen className="w-5 h-5 mx-auto mb-1 text-green-600" />
              <p className="text-base">89</p>
              <p className="text-xs text-muted-foreground">총 콘텐츠</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-3 text-center">
              <Play className="w-5 h-5 mx-auto mb-1 text-blue-600" />
              <p className="text-base">34</p>
              <p className="text-xs text-muted-foreground">동영상</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-3 text-center">
              <Heart className="w-5 h-5 mx-auto mb-1 text-red-500" />
              <p className="text-base">12</p>
              <p className="text-xs text-muted-foreground">즐겨찾기</p>
            </CardContent>
          </Card>
        </div>

        {/* Content List */}
        <div className="space-y-3">
          <h3 className="text-sm">전체 콘텐츠</h3>

          {filteredContents.map((content) => (
            <Card key={content.id} className="hover:shadow-sm transition-shadow cursor-pointer">
              <CardContent className="p-3">
                <div className="flex gap-3">
                  <div className="w-20 h-16 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                      {getTypeIcon(content.type)}
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <Badge 
                        variant="secondary" 
                        className="text-xs px-2 py-0 mb-1"
                      >
                        {content.category}
                      </Badge>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <Heart className={`w-3 h-3 ${content.isBookmarked ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
                      </Button>
                    </div>
                    
                    <h4 className="text-sm mb-1 line-clamp-1">{content.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2 leading-relaxed">
                      {content.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {content.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {content.views}
                        </span>
                      </div>
                      <span>{content.publishedDate}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredContents.length === 0 && (
          <div className="text-center py-8">
            <BookOpen className="w-10 h-10 mx-auto mb-3 text-muted-foreground opacity-50" />
            <p className="text-sm text-muted-foreground mb-3">검색 결과가 없습니다</p>
            <Button variant="outline" size="sm">
              다른 키워드로 검색해보세요
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}