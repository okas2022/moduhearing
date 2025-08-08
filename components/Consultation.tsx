import React, { useState } from 'react';
import { MessageCircle, Bot, Phone, Video, Calendar, Send, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';

type ConsultationType = 'chatbot' | 'expert' | 'none';
type ChatMessage = {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  options?: string[];
};

export function Consultation() {
  const [activeConsultation, setActiveConsultation] = useState<ConsultationType>('none');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [chatStep, setChatStep] = useState(0);

  const expertList = [
    {
      id: '1',
      name: '김청력 청각사',
      specialty: '보청기 피팅 전문',
      experience: '15년',
      rating: 4.9,
      isOnline: true,
      nextAvailable: '15분 후'
    },
    {
      id: '2',
      name: '박보청 상담사',
      specialty: '노인성 난청 전문',
      experience: '12년',
      rating: 4.8,
      isOnline: false,
      nextAvailable: '2시간 후'
    },
    {
      id: '3',
      name: '이소리 청각사',
      specialty: '보청기 브랜드 상담',
      experience: '8년',
      rating: 4.7,
      isOnline: true,
      nextAvailable: '30분 후'
    }
  ];

  const chatbotQuestions = [
    {
      question: "안녕하세요! 보청기 상담을 도와드릴게요. 누구를 위한 보청기를 찾고 계신가요?",
      options: ["본인", "부모님", "가족"]
    },
    {
      question: "현재 청력 상태는 어떠신가요?",
      options: ["약간 들리지 않음", "많이 들리지 않음", "거의 들리지 않음", "잘 모르겠음"]
    },
    {
      question: "주로 어떤 상황에서 불편함을 느끼시나요?",
      options: ["대화할 때", "TV 시청할 때", "전화통화할 때", "모든 상황"]
    },
    {
      question: "보청기 예산은 어느 정도로 생각하고 계신가요?",
      options: ["100만원 이하", "100-300만원", "300-500만원", "500만원 이상"]
    }
  ];

  const startChatbot = () => {
    setActiveConsultation('chatbot');
    setMessages([{
      id: '1',
      text: chatbotQuestions[0].question,
      isBot: true,
      timestamp: new Date(),
      options: chatbotQuestions[0].options
    }]);
    setChatStep(0);
  };

  const handleChatbotOption = (option: string) => {
    // 사용자 답변 추가
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: option,
      isBot: false,
      timestamp: new Date()
    };

    const nextStep = chatStep + 1;
    
    if (nextStep < chatbotQuestions.length) {
      // 다음 질문
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: chatbotQuestions[nextStep].question,
        isBot: true,
        timestamp: new Date(),
        options: chatbotQuestions[nextStep].options
      };
      
      setMessages(prev => [...prev, userMessage, botMessage]);
      setChatStep(nextStep);
    } else {
      // 추천 결과
      const recommendationMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: "답변 감사합니다! 고객님께 적합한 보청기를 추천해드릴게요.\n\n• 오티콘 More 1 (추천도 95%)\n• 포낙 Paradise P70 (추천도 88%)\n• 스타키 Livio Edge AI (추천도 85%)\n\n전문가와 상담받기를 원하시면 '전문가 상담' 버튼을 눌러주세요!",
        isBot: true,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, userMessage, recommendationMessage]);
    }
  };

  const sendMessage = () => {
    if (!inputMessage.trim()) return;
    
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    
    // 봇 응답 시뮬레이션
    setTimeout(() => {
      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: "추가 질문에 대한 답변을 준비 중입니다. 전문가와 직접 상담받으시는 것을 추천드려요!",
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  if (activeConsultation === 'chatbot') {
    return (
      <div className="flex flex-col h-full bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b p-4">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setActiveConsultation('none')}
            >
              ←
            </Button>
            <div className="flex items-center gap-2">
              <Bot className="w-6 h-6 text-blue-600" />
              <div>
                <h3>AI 보청기 상담</h3>
                <p className="text-sm text-muted-foreground">맞춤형 보청기를 추천해드려요</p>
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 space-y-4 overflow-auto">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-xs rounded-lg p-3 ${
                message.isBot 
                  ? 'bg-white text-gray-800' 
                  : 'bg-blue-600 text-white'
              }`}>
                <p className="text-sm whitespace-pre-line">{message.text}</p>
                
                {message.options && (
                  <div className="mt-3 space-y-2">
                    {message.options.map((option, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="w-full text-left justify-start"
                        onClick={() => handleChatbotOption(option)}
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="bg-white border-t p-4">
          <div className="flex gap-2">
            <Input
              placeholder="메시지를 입력하세요..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            />
            <Button onClick={sendMessage}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="mt-3 flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setActiveConsultation('expert')}
            >
              전문가 상담
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setMessages([]);
                setChatStep(0);
                startChatbot();
              }}
            >
              처음부터
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (activeConsultation === 'expert') {
    return (
      <div className="p-4 space-y-6">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setActiveConsultation('none')}
          >
            ←
          </Button>
          <div>
            <h2>전문가 상담</h2>
            <p className="text-muted-foreground">보청기 전문가와 1:1 상담을 받아보세요</p>
          </div>
        </div>

        {/* Available Experts */}
        <div className="space-y-4">
          <h3>상담 가능한 전문가</h3>
          
          {expertList.map((expert) => (
            <Card key={expert.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarFallback>{expert.name[0]}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4>{expert.name}</h4>
                      {expert.isOnline && (
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          온라인
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-2">
                      {expert.specialty} • 경력 {expert.experience}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span>⭐ {expert.rating}</span>
                      <span>다음 상담: {expert.nextAvailable}</span>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" disabled={!expert.isOnline}>
                        <MessageCircle className="w-4 h-4 mr-1" />
                        채팅상담
                      </Button>
                      <Button size="sm" variant="outline">
                        <Phone className="w-4 h-4 mr-1" />
                        음성상담
                      </Button>
                      <Button size="sm">
                        <Video className="w-4 h-4 mr-1" />
                        화상상담
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              빠른 예약
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              원하는 시간을 선택하시면 가장 적합한 전문가를 매칭해드려요
            </p>
            
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline">오늘 오후</Button>
              <Button variant="outline">내일 오전</Button>
              <Button variant="outline">내일 오후</Button>
              <Button variant="outline">직접 선택</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      <div className="text-center space-y-2">
        <h2>전문 상담 서비스</h2>
        <p className="text-muted-foreground">
          AI 챗봇과 전문가 상담으로 최적의 보청기를 찾아보세요
        </p>
      </div>

      {/* Consultation Options */}
      <div className="space-y-4">
        <Card 
          className="cursor-pointer hover:shadow-md transition-shadow bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200"
          onClick={startChatbot}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-blue-800 mb-1">AI 보청기 추천</h3>
                <p className="text-sm text-blue-600 mb-2">
                  간단한 질문으로 맞춤형 보청기를 추천받아보세요
                </p>
                <Badge variant="secondary">무료 • 3분 소요</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-md transition-shadow bg-gradient-to-br from-green-50 to-green-100 border-green-200"
          onClick={() => setActiveConsultation('expert')}
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-green-800 mb-1">전문가 1:1 상담</h3>
                <p className="text-sm text-green-600 mb-2">
                  청각사와 직접 상담하여 정확한 정보를 얻어보세요
                </p>
                <Badge variant="secondary">유료 • 15-30분</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Consultations */}
      <Card>
        <CardHeader>
          <CardTitle>최근 상담 내역</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div>
              <p className="text-sm">AI 보청기 추천</p>
              <p className="text-xs text-muted-foreground">2024.08.05 14:30</p>
            </div>
            <Button variant="outline" size="sm">다시보기</Button>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div>
              <p className="text-sm">김청력 청각사 상담</p>
              <p className="text-xs text-muted-foreground">2024.08.03 10:00</p>
            </div>
            <Button variant="outline" size="sm">리뷰쓰기</Button>
          </div>
        </CardContent>
      </Card>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle>자주 묻는 질문</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-3 border rounded-lg">
            <p className="text-sm mb-1">상담비는 얼마인가요?</p>
            <p className="text-xs text-muted-foreground">
              AI 상담은 무료이며, 전문가 상담은 15분 기준 30,000원입니다.
            </p>
          </div>
          
          <div className="p-3 border rounded-lg">
            <p className="text-sm mb-1">상담 후 꼭 구매해야 하나요?</p>
            <p className="text-xs text-muted-foreground">
              아니요. 상담만 받으셔도 됩니다. 강요는 절대 하지 않습니다.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}