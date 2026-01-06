
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import HomeHero from './components/HomeHero';
import Uploader from './components/Uploader';
import ChatSession from './components/ChatSession';
import ResultView from './components/ResultView';
import MedicalHistory from './components/MedicalHistory';
import Login from './components/Login';
import { AppStage, PredictionResult, MedicalHistory as HistoryType, UserProfile } from './types';

export type ModalType = 'none' | 'how' | 'privacy' | 'support';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>('home');
  const [activeModal, setActiveModal] = useState<ModalType>('none');
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<PredictionResult | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: '',
    age: '',
    phone: '',
    weight: '',
    bloodGroup: ''
  });

  const [medicalHistory, setMedicalHistory] = useState<HistoryType>({
    pastIssues: '',
    treatments: '',
    allergies: ''
  });
  
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleStart = () => {
    setStage('login');
  };

  const handleLoginComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    setStage('history');
  };

  const handleHistorySave = (history: HistoryType, symptoms: string[]) => {
    setMedicalHistory(history);
    setSelectedSymptoms(symptoms);
    setStage('upload');
  };

  const handleImageSelected = (base64: string) => {
    setCurrentImage(base64);
    setStage('chat');
  };

  const handleAnalysisFinish = (result: PredictionResult) => {
    setAnalysisResult(result);
    setStage('result');
  };

  const reset = () => {
    setStage('home');
    setCurrentImage(null);
    setAnalysisResult(null);
  };

  return (
    <Layout activeModal={activeModal} setActiveModal={setActiveModal}>
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="w-14 h-14 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-yellow-400 hover:scale-110 transition-all active:scale-95"
          title={isDarkMode ? "Light Mode" : "Dark Mode"}
        >
          <i className={`fa-solid ${isDarkMode ? 'fa-sun' : 'fa-moon'} text-xl`}></i>
        </button>
      </div>

      {stage === 'home' && (
        <HomeHero onStart={handleStart} onShowInfo={(type) => setActiveModal(type as any)} />
      )}

      {stage === 'login' && (
        <Login 
          onComplete={handleLoginComplete} 
          onCancel={reset} 
        />
      )}

      {stage === 'history' && (
        <MedicalHistory 
          history={medicalHistory} 
          onSave={handleHistorySave} 
          onCancel={() => setStage('login')} 
        />
      )}

      {stage === 'upload' && (
        <Uploader 
          onImageSelect={handleImageSelected} 
          onCancel={() => setStage('history')} 
        />
      )}

      {stage === 'chat' && currentImage && (
        <ChatSession 
          base64Image={currentImage} 
          symptoms={selectedSymptoms}
          history={medicalHistory}
          profile={userProfile}
          onFinish={handleAnalysisFinish}
          onCancel={reset}
        />
      )}

      {stage === 'result' && analysisResult && currentImage && (
        <ResultView 
          result={analysisResult} 
          base64Image={currentImage}
          onRestart={reset}
        />
      )}
    </Layout>
  );
};

export default App;
