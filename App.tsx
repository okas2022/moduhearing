import React, { useState, useEffect } from 'react';
import { Home, Target, Headphones, Volume2, User } from 'lucide-react';
import { Onboarding } from './components/Onboarding';
import { GameHomeScreen } from './components/GameHomeScreen';
import { HearingMission } from './components/HearingMission';
import { BirdSoundMission } from './components/BirdSoundMission';
import { FrequencyMission } from './components/FrequencyMission';
import { WordMission } from './components/WordMission';
import { EnvironmentSoundMission } from './components/EnvironmentSoundMission';
import { SyllableCountMission } from './components/SyllableCountMission';
import { HearingTest } from './components/HearingTest';
import { ComprehensiveHealthCheck } from './components/ComprehensiveHealthCheck';
import { HearingTestMenu } from './components/HearingTestMenu';
import { WhiteNoisePlayer } from './components/WhiteNoisePlayer';
import { MyPage } from './components/MyPage';

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

  // Check if user has seen onboarding before
  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding');
    if (hasSeenOnboarding) {
      setShowOnboarding(false);
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('hasSeenOnboarding', 'true');
    setShowOnboarding(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <GameHomeScreen onNavigate={setActiveTab} />;
      case 'mission':
        return <HearingMission onNavigate={setActiveTab} />;
      case 'mission-bird-sound':
        return <BirdSoundMission onBack={() => setActiveTab('mission')} />;
      case 'mission-frequency':
        return <FrequencyMission onBack={() => setActiveTab('mission')} />;
      case 'mission-word':
        return <WordMission onBack={() => setActiveTab('mission')} />;
      case 'mission-environment':
        return <EnvironmentSoundMission onBack={() => setActiveTab('mission')} />;
      case 'mission-syllable':
        return <SyllableCountMission onBack={() => setActiveTab('mission')} />;
      case 'hearing-test':
        return <HearingTestMenu onNavigate={setActiveTab} />;
      case 'hearing-test-basic':
        return <HearingTest />;
      case 'hearing-test-comprehensive':
        return <ComprehensiveHealthCheck />;
      case 'player':
        return <WhiteNoisePlayer />;
      case 'mypage':
        return <MyPage />;
      default:
        return <GameHomeScreen onNavigate={setActiveTab} />;
    }
  };

  if (showOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto relative">
      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-20">
        {renderContent()}
      </main>

      {/* Bottom Navigation - 심플하고 깔끔한 디자인 */}
      <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white shadow-lg border-t border-gray-100 z-50">
        <div className="flex safe-area-inset-bottom">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex-1 px-2 py-4 flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              activeTab === 'home' 
                ? 'text-blue-500' 
                : 'text-gray-400'
            }`}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs font-medium">홈</span>
          </button>
          
          <button
            onClick={() => setActiveTab('mission')}
            className={`flex-1 px-2 py-4 flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              activeTab.startsWith('mission') 
                ? 'text-blue-500' 
                : 'text-gray-400'
            }`}
          >
            <Target className="w-6 h-6" />
            <span className="text-xs font-medium">미션</span>
          </button>
          
          <button
            onClick={() => setActiveTab('hearing-test')}
            className={`flex-1 px-2 py-4 flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              activeTab.startsWith('hearing-test') 
                ? 'text-blue-500' 
                : 'text-gray-400'
            }`}
          >
            <Headphones className="w-6 h-6" />
            <span className="text-xs font-medium">청력검사</span>
          </button>
          
          <button
            onClick={() => setActiveTab('player')}
            className={`flex-1 px-2 py-4 flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              activeTab === 'player' 
                ? 'text-blue-500' 
                : 'text-gray-400'
            }`}
          >
            <Volume2 className="w-6 h-6" />
            <span className="text-xs font-medium">플레이어</span>
          </button>
          
          <button
            onClick={() => setActiveTab('mypage')}
            className={`flex-1 px-2 py-4 flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
              activeTab === 'mypage' 
                ? 'text-blue-500' 
                : 'text-gray-400'
            }`}
          >
            <User className="w-6 h-6" />
            <span className="text-xs font-medium">마이페이지</span>
          </button>
        </div>
      </nav>
    </div>
  );
}