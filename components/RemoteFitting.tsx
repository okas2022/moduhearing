import React, { useState } from 'react';
import { Settings, Volume2, VolumeX, Mic, Phone, Video, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';

interface HearingAidSettings {
  volume: number;
  bass: number;
  treble: number;
  noiseReduction: number;
  speechClarity: number;
}

export function RemoteFitting() {
  const [isConnected, setIsConnected] = useState(false);
  const [activeConsultation, setActiveConsultation] = useState(false);
  const [settings, setSettings] = useState<HearingAidSettings>({
    volume: 50,
    bass: 50,
    treble: 50,
    noiseReduction: 30,
    speechClarity: 70
  });

  const consultationSchedule = [
    {
      id: '1',
      date: '2024-08-07',
      time: '10:00',
      specialist: '김청력 전문가',
      status: 'confirmed'
    },
    {
      id: '2',
      date: '2024-08-10',
      time: '14:30',
      specialist: '박보청 전문가',
      status: 'pending'
    }
  ];

  const updateSetting = (key: keyof HearingAidSettings, value: number) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const connectToDevice = () => {
    setIsConnected(true);
    // 실제로는 Bluetooth 연결 로직
  };

  const startConsultation = () => {
    setActiveConsultation(true);
  };

  if (!isConnected) {
    return (
      <div className="p-4 space-y-6">
        <div className="text-center space-y-2">
          <h2>보청기 원격 피팅</h2>
          <p className="text-muted-foreground">
            보청기를 연결하고 전문가와 원격 상담을 받아보세요
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              기기 연결
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center p-8 border-2 border-dashed border-muted-foreground/25 rounded-lg">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Volume2 className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground mb-4">
                보청기를 블루투스로 연결해주세요
              </p>
              <Button onClick={connectToDevice}>
                보청기 연결하기
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>예약된 상담</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {consultationSchedule.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p>{appointment.date} {appointment.time}</p>
                  <p className="text-sm text-muted-foreground">{appointment.specialist}</p>
                </div>
                <Badge variant={appointment.status === 'confirmed' ? 'default' : 'secondary'}>
                  {appointment.status === 'confirmed' ? '확정' : '대기'}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Button className="w-full">
          상담 예약하기
        </Button>
      </div>
    );
  }

  if (activeConsultation) {
    return (
      <div className="p-4 space-y-6">
        <div className="text-center space-y-2">
          <h2>원격 상담 중</h2>
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-green-600">김청력 전문가와 연결됨</span>
          </div>
        </div>

        {/* Video Call Simulation */}
        <Card>
          <CardContent className="p-0">
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-primary-foreground text-xl">김</span>
                </div>
                <p className="text-sm">김청력 전문가</p>
              </div>
              
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                <Button size="sm" variant="outline">
                  <Mic className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Video className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="destructive">
                  <Phone className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Real-time Settings */}
        <Card>
          <CardHeader>
            <CardTitle>실시간 조정</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <MessageCircle className="h-4 w-4" />
              <AlertDescription>
                전문가: "볼륨을 조금 낮춰보겠습니다. 어떤가요?"
              </AlertDescription>
            </Alert>
            
            <div className="space-y-3">
              <div>
                <label className="text-sm">볼륨: {settings.volume}%</label>
                <Slider
                  value={[settings.volume]}
                  onValueChange={(value) => updateSetting('volume', value[0])}
                  max={100}
                  step={1}
                  className="mt-2"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button variant="outline" className="flex-1">
            설정 저장
          </Button>
          <Button 
            variant="destructive" 
            className="flex-1"
            onClick={() => setActiveConsultation(false)}
          >
            상담 종료
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      <div className="text-center space-y-2">
        <h2>보청기 원격 피팅</h2>
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-sm text-green-600">보청기 연결됨</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button onClick={startConsultation} className="h-20 flex flex-col gap-2">
          <Video className="w-6 h-6" />
          <span>전문가 상담</span>
        </Button>
        <Button variant="outline" className="h-20 flex flex-col gap-2">
          <MessageCircle className="w-6 h-6" />
          <span>채팅 상담</span>
        </Button>
      </div>

      {/* Settings Panel */}
      <Card>
        <CardHeader>
          <CardTitle>설정 조정</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <div>
              <label className="text-sm">전체 볼륨: {settings.volume}%</label>
              <Slider
                value={[settings.volume]}
                onValueChange={(value) => updateSetting('volume', value[0])}
                max={100}
                step={1}
                className="mt-2"
              />
            </div>

            <div>
              <label className="text-sm">저음: {settings.bass}%</label>
              <Slider
                value={[settings.bass]}
                onValueChange={(value) => updateSetting('bass', value[0])}
                max={100}
                step={1}
                className="mt-2"
              />
            </div>

            <div>
              <label className="text-sm">고음: {settings.treble}%</label>
              <Slider
                value={[settings.treble]}
                onValueChange={(value) => updateSetting('treble', value[0])}
                max={100}
                step={1}
                className="mt-2"
              />
            </div>

            <div>
              <label className="text-sm">소음 감소: {settings.noiseReduction}%</label>
              <Slider
                value={[settings.noiseReduction]}
                onValueChange={(value) => updateSetting('noiseReduction', value[0])}
                max={100}
                step={1}
                className="mt-2"
              />
            </div>

            <div>
              <label className="text-sm">음성 명료도: {settings.speechClarity}%</label>
              <Slider
                value={[settings.speechClarity]}
                onValueChange={(value) => updateSetting('speechClarity', value[0])}
                max={100}
                step={1}
                className="mt-2"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              초기화
            </Button>
            <Button className="flex-1">
              설정 저장
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Presets */}
      <Card>
        <CardHeader>
          <CardTitle>환경 프리셋</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" size="sm">조용한 실내</Button>
            <Button variant="outline" size="sm">시끄러운 식당</Button>
            <Button variant="outline" size="sm">야외 활동</Button>
            <Button variant="outline" size="sm">음악 감상</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}