import React from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LandingPage } from './components/landing/LandingPage';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { StudentDashboard } from './components/dashboard/StudentDashboard';
import { Stage0Spark } from './components/stages/Stage0Spark';
import { Stage1Idea } from './components/stages/Stage1Idea';
import { Stage2Plan } from './components/stages/Stage2Plan';
import { Stage3Team } from './components/stages/Stage3Team';
import { Stage4Build } from './components/stages/Stage4Build';
import { Stage5Wall } from './components/stages/Stage5Wall';
import { Stage6Growth } from './components/stages/Stage6Growth';
import { Stage7Decision } from './components/stages/Stage7Decision';
import { Stage8Journey } from './components/stages/Stage8Journey';
import { FounderPassport } from './components/passport/FounderPassport';
import { DigitalCertificate } from './components/certificate/DigitalCertificate';
import { Leaderboard } from './components/gamification/Leaderboard';
import { TeacherDashboard } from './components/dashboards/TeacherDashboard';
import { ParentDashboard } from './components/dashboards/ParentDashboard';
import { AdminDashboard } from './components/dashboards/AdminDashboard';
import { AnimatedStudentBackground } from './components/common/AnimatedStudentBackground';

const BespokeSidebar: React.FC = () => {
  const { state, setView, setStage } = useGame();
  const isAdmin = state.isLoggedIn && state.studentProfile.role === 'admin';

  const pages = [
    { id: 'dashboard', name: isAdmin ? 'Admin Console' : 'Founder Dashboard', icon: isAdmin ? '🛡️' : '🏠', view: isAdmin ? 'admin' : 'dashboard' },
    { id: 'leaderboard', name: 'Leaderboard', icon: '🏆', view: 'leaderboard' },
    ...(!isAdmin ? [
      { id: 'passport', name: 'Founder Passport', icon: '🎫', view: 'passport' },
      { id: 'certificate', name: 'Digital Certificate', icon: '📜', view: 'certificate' }
    ] : [])
  ];

  const missions = [
    { idx: 0, title: 'Spark Discovery', icon: '💡' },
    { idx: 1, title: 'Validate Idea', icon: '💬' },
    { idx: 2, title: 'Create Plan', icon: '📋' },
    { idx: 3, title: 'Dream Team HQ', icon: '👥' },
    { idx: 4, title: 'Build Your MVP', icon: '🚀' },
    { idx: 5, title: 'Handle The Wall', icon: '🛡️' },
    { idx: 6, title: 'Grow Startup', icon: '📈' },
    { idx: 7, title: 'Scale or Pivot', icon: '⚖️' },
    { idx: 8, title: 'Founder Journey', icon: '🎓' }
  ];

  const xpProgress = (state.xp % 300) / 3;

  return (
    <div className="bespoke-sidebar flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 select-none">
      
      {/* Profile HUD Block inside Sidebar */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 space-y-3.5">
        <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-white flex items-center justify-center text-xl font-bold">
            {state.studentProfile.avatar.type === 'boy' ? '👦' : state.studentProfile.avatar.type === 'girl' ? '👧' : '🧑'}
          </div>
          <div className="truncate flex-1">
            <h5 className="text-xs font-black text-slate-800 dark:text-white leading-tight truncate">{state.studentProfile.name}</h5>
            <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400">Level {state.level} Founder</span>
          </div>
        </div>

        {/* Level XP Bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[9px] font-black text-slate-400">
            <span>LEVEL PROGRESS</span>
            <span>{state.xp} XP</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-200/60 dark:border-slate-700">
            <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(xpProgress, 100)}%` }} />
          </div>
        </div>
      </div>

      {/* Pages list */}
      <div className="p-3 border-b border-slate-100 dark:border-slate-800">
        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2 px-2">Navigation</span>
        <div className="space-y-1">
          {pages.map(page => {
            const isActive = state.currentView === page.view;
            return (
              <button
                key={page.id}
                onClick={() => setView(page.view as any)}
                className={`w-full bespoke-nav-item cursor-pointer ${
                  isActive ? 'bespoke-nav-item-active' : ''
                }`}
              >
                <span>{page.icon}</span>
                <span className="truncate">{page.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Missions list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2 px-2">Simulation Rooms</span>
        {missions.map(m => {
          const isDone = state.completedStages.includes(m.idx);
          const isCurrent = state.currentView === 'stage' && state.currentStage === m.idx;
          
          return (
            <button
              key={m.idx}
              onClick={() => setStage(m.idx)}
              className={`w-full bespoke-nav-item cursor-pointer ${
                isCurrent 
                  ? 'bespoke-nav-item-active' 
                  : ''
              }`}
            >
              <span>{m.icon}</span>
              <span className="truncate flex-1 text-left">{m.title}</span>
              {isDone && (
                <span className="badge-accent text-[9px]">✓</span>
              )}
            </button>
          );
        })}
      </div>

    </div>
  );
};

const MainRouter: React.FC = () => {
  const { state } = useGame();

  const renderStage = () => {
    switch (state.currentStage) {
      case 0: return <Stage0Spark />;
      case 1: return <Stage1Idea />;
      case 2: return <Stage2Plan />;
      case 3: return <Stage3Team />;
      case 4: return <Stage4Build />;
      case 5: return <Stage5Wall />;
      case 6: return <Stage6Growth />;
      case 7: return <Stage7Decision />;
      case 8: return <Stage8Journey />;
      default: return <Stage0Spark />;
    }
  };

  const renderView = () => {
    switch (state.currentView) {
      case 'landing': return <LandingPage />;
      case 'onboarding': return <OnboardingFlow />;
      case 'dashboard': return <StudentDashboard />;
      case 'stage': return renderStage();
      case 'passport': return <FounderPassport />;
      case 'certificate': return <DigitalCertificate />;
      case 'leaderboard': return <Leaderboard />;
      case 'teacher': return <TeacherDashboard />;
      case 'parent': return <ParentDashboard />;
      case 'admin': return <AdminDashboard />;
      case 'profile': return <OnboardingFlow />;
      default: return <LandingPage />;
    }
  };

  const isWorkspaceView = [
    'dashboard', 'stage', 'passport', 'certificate', 'leaderboard', 'teacher', 'parent', 'admin'
  ].includes(state.currentView);

  if (isWorkspaceView) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:text-white font-sans antialiased relative overflow-hidden">
        <AnimatedStudentBackground />
        <Navbar />
        
        {/* Bespoke Premium Layout Grid */}
        <div className="bespoke-workspace flex-1 relative z-10">
          {/* Left Vertical Glass Sidebar */}
          <div className="hidden lg:block">
            <BespokeSidebar />
          </div>

          {/* Central Main Viewport */}
          <main className="bespoke-content-area">
            <div className="bespoke-content-inner">
              {renderView()}
            </div>
          </main>
        </div>
      </div>
    );
  }

  // Fallback to normal layout for landing/onboarding page
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased relative">
      <AnimatedStudentBackground />
      <Navbar />
      <main className="flex-1 relative z-10">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
};

export function App() {
  return (
    <GameProvider>
      <MainRouter />
    </GameProvider>
  );
}

export default App;

