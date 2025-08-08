import React, { useState } from 'react';
import { MessageCircle, Heart, Eye, Plus, Search, TrendingUp, Users, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  category: string;
  likes: number;
  views: number;
  comments: number;
  createdAt: string;
  isLiked: boolean;
  isPopular: boolean;
}

export function Community() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: '전체', count: 156 },
    { id: 'review', name: '사용후기', count: 89 },
    { id: 'question', name: '질문/답변', count: 45 },
    { id: 'tips', name: '사용팁', count: 32 },
    { id: 'news', name: '정보공유', count: 28 }
  ];

  const posts: Post[] = [
    {
      id: '1',
      title: '오티콘 More 1 한 달 사용후기',
      content: '처음 보청기를 착용하게 되어 걱정이 많았는데, 생각보다 적응도 빠르고 음질도 너무 좋아요. 특히 블루투스 기능이 정말 편리합니다...',
      author: '김청력',
      category: '사용후기',
      likes: 24,
      views: 156,
      comments: 8,
      createdAt: '2024-08-05',
      isLiked: false,
      isPopular: true
    },
    {
      id: '2',
      title: '보청기 관리법 궁금해요',
      content: '보청기를 받은 지 일주일 됐는데, 관리를 어떻게 해야 할지 잘 모르겠어요. 청소는 어떻게 하는 건가요?',
      author: '박보청',
      category: '질문/답변',
      likes: 12,
      views: 89,
      comments: 15,
      createdAt: '2024-08-04',
      isLiked: true,
      isPopular: false
    },
    {
      id: '3',
      title: '시끄러운 환경에서 대화하는 팁',
      content: '식당이나 카페 같은 시끄러운 곳에서 대화할 때 도움되는 설정이나 팁 있으시면 공유해주세요!',
      author: '이소리',
      category: '사용팁',
      likes: 18,
      views: 134,
      comments: 12,
      createdAt: '2024-08-03',
      isLiked: false,
      isPopular: true
    },
    {
      id: '4',
      title: '새로 나온 보청기 소식',
      content: '최근에 출시된 신제품들에 대한 정보를 정리해봤습니다. 기존 제품 대비 개선된 점들을 중심으로...',
      author: '정음향',
      category: '정보공유',
      likes: 31,
      views: 245,
      comments: 6,
      createdAt: '2024-08-02',
      isLiked: true,
      isPopular: true
    },
    {
      id: '5',
      title: '보청기 배터리 수명 늘리는 방법',
      content: '배터리를 조금 더 오래 사용할 수 있는 실용적인 팁들을 모아봤어요. 도움이 되길 바랍니다.',
      author: '최효율',
      category: '사용팁',
      likes: 22,
      views: 178,
      comments: 9,
      createdAt: '2024-08-01',
      isLiked: false,
      isPopular: false
    }
  ];

  const popularPosts = posts.filter(post => post.isPopular).slice(0, 3);

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || 
                           categories.find(cat => cat.id === selectedCategory)?.name === post.category;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-gray-50 min-h-full">
      {/* Header */}
      <div className="bg-white p-4 border-b">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg">커뮤니티</h2>
          <Button size="sm" className="text-xs h-8">
            <Plus className="w-3 h-3 mr-1" />
            글쓰기
          </Button>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="게시글을 검색해보세요"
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
        {/* Popular Posts */}
        {selectedCategory === 'all' && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-orange-500" />
                인기 게시글
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              {popularPosts.map((post, index) => (
                <div key={post.id} className="flex items-center gap-3 p-2 hover:bg-muted/50 rounded-lg cursor-pointer">
                  <div className="w-5 h-5 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{post.title}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{post.author}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        {post.likes}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Stats Banner */}
        <div className="grid grid-cols-3 gap-3">
          <Card>
            <CardContent className="p-3 text-center">
              <Users className="w-5 h-5 mx-auto mb-1 text-blue-600" />
              <p className="text-base">1,247</p>
              <p className="text-xs text-muted-foreground">활성 사용자</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-3 text-center">
              <MessageCircle className="w-5 h-5 mx-auto mb-1 text-green-600" />
              <p className="text-base">156</p>
              <p className="text-xs text-muted-foreground">총 게시글</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-3 text-center">
              <Calendar className="w-5 h-5 mx-auto mb-1 text-purple-600" />
              <p className="text-base">23</p>
              <p className="text-xs text-muted-foreground">오늘 새글</p>
            </CardContent>
          </Card>
        </div>

        {/* Posts List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm">전체 게시글</h3>
            <Select defaultValue="latest">
              <SelectTrigger className="w-20 h-7 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">최신순</SelectItem>
                <SelectItem value="popular">인기순</SelectItem>
                <SelectItem value="views">조회순</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filteredPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-sm transition-shadow cursor-pointer">
              <CardContent className="p-3">
                <div className="flex items-start gap-3">
                  <Avatar className="w-7 h-7 flex-shrink-0">
                    <AvatarFallback className="text-xs">{post.author[0]}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="secondary" className="text-xs px-2 py-0">
                        {post.category}
                      </Badge>
                      {post.isPopular && (
                        <Badge variant="destructive" className="text-xs px-2 py-0">HOT</Badge>
                      )}
                    </div>
                    
                    <h4 className="text-sm mb-1 line-clamp-1">{post.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-2 leading-relaxed">
                      {post.content}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{post.author}</span>
                        <span>•</span>
                        <span>{post.createdAt}</span>
                      </div>
                      
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Heart className={`w-3 h-3 ${post.isLiked ? 'text-red-500 fill-current' : ''}`} />
                          {post.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-3 h-3" />
                          {post.comments}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {post.views}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-8">
            <MessageCircle className="w-10 h-10 mx-auto mb-3 text-muted-foreground opacity-50" />
            <p className="text-sm text-muted-foreground mb-3">검색 결과가 없습니다</p>
            <Button variant="outline" size="sm">
              <Plus className="w-3 h-3 mr-1" />
              첫 번째 글을 작성해보세요
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}