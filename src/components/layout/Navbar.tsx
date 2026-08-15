import React, { useState } from 'react';
import { 
  Rocket, ShieldCheck, Trophy, Sparkles, LogOut, GraduationCap, 
  Sun, Moon, Menu, X, Home, Share2, ChevronDown, Compass, Award
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { AuthModal } from '../auth/AuthModal';

export const Navbar: React.FC = () => {
  const { state, setView, setStage, logoutUser, toggleTheme } = useGame();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authRole, setAuthRole] = useState<'student' | 'admin'>('student');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProjMenuOpen, setIsProjMenuOpen] = useState(false);

  const openAuth = (role: 'student' | 'admin' = 'student', mode: 'login' | 'signup' = 'login') => {
    setAuthRole(role);
    setAuthMode(mode);
    setIsAuthOpen(true);
    setIsMobileMenuOpen(false);
  };

  const isAdmin = state.isLoggedIn && state.studentProfile.role === 'admin';

  const isWorkspaceView = [
    'dashboard', 'stage', 'passport', 'certificate', 'leaderboard', 'teacher', 'parent', 'admin'
  ].includes(state.currentView);

  // 1. Render Bespoke Premium Header for active simulation/workspace views
  if (isWorkspaceView) {
    return (
      <>
        <header className="sticky top-0 z-40 bg-slate-900 text-white border-b border-slate-800 h-16 select-none shadow-md">
          <div className="max-w-full mx-auto px-4 h-full flex items-center justify-between gap-4">
            
            {/* Left: Project Selector Dropdown */}
            <div className="flex items-center gap-2 relative">
              <button 
                onClick={() => setView('landing')} 
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-slate-800 transition cursor-pointer text-left font-display"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-550">
                  <Rocket className="w-4 h-4 text-white" />
                </div>
                <div>
                  <span className="text-sm font-black text-white tracking-tight flex items-center gap-1.5 font-display">
                    StartupSage <span className="text-[10px] text-indigo-400 bg-indigo-950/80 font-black px-1.5 py-0.5 rounded-md border border-indigo-900/30">V1.0</span>
                  </span>
                  <span className="text-[9px] font-bold text-slate-400 block -mt-0.5">
                    Draft • {isAdmin ? 'Director Center' : 'Founder Lab'}
                  </span>
                </div>
              </button>

              <button 
                onClick={() => setIsProjMenuOpen(!isProjMenuOpen)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" />
              </button>

              {isProjMenuOpen && (
                <div className="absolute top-12 left-0 w-56 bg-slate-800 border border-slate-700 rounded-xl p-2 shadow-2xl space-y-1 animate-in fade-in slide-in-from-top-2 duration-100 z-50 text-xs text-left">
                  <button 
                    onClick={() => { setView('landing'); setIsProjMenuOpen(false); }}
                    className="w-full text-left font-bold px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white"
                  >
                    🏠 Back to Main Landing
                  </button>
                  <button 
                    onClick={() => { setView(isAdmin ? 'admin' : 'dashboard'); setIsProjMenuOpen(false); }}
                    className="w-full text-left font-bold px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white"
                  >
                    🎨 Reset Dashboard View
                  </button>
                  <div className="h-px bg-slate-700 my-1"></div>
                  <div className="px-3 py-1 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                    Venture Details
                  </div>
                  <div className="px-3 py-1.5 text-[10px] font-semibold text-slate-400">
                    Track: <span className="text-indigo-400 font-black">{state.problemCategory || 'Not Selected'}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Center: Breadcrumbs */}
            <div className="hidden md:flex items-center gap-1.5 text-[11px] font-bold text-slate-400 select-none">
              <span>Incubator Room</span>
              <span>/</span>
              <span className="text-indigo-400 font-extrabold">{isAdmin ? 'Admin analytics portal' : state.problemCategory || 'Startup Workspace'}</span>
              <span>/</span>
              <span className="text-slate-500">{state.studentProfile.school}</span>
            </div>

            {/* Right: Actions Menu */}
            <div className="flex items-center gap-2">
              
              {/* Share Project */}
              <button
                onClick={() => alert(`Startup Portfolio Link: https://startupsage.vercel.app/portfolio/${state.studentProfile.name.toLowerCase().replace(/\s+/g, '-')}`)}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 font-black text-[11px] border border-slate-700 transition cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Portfolio</span>
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                title={state.themeMode === 'dark' ? 'Light Mode' : 'Dark Mode'}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-amber-400 hover:bg-slate-755 transition border border-slate-700 cursor-pointer"
              >
                {state.themeMode === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-450" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              {/* Profile button */}
              <button
                onClick={() => setView(isAdmin ? 'admin' : 'dashboard')}
                className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-slate-855 hover:bg-slate-800 text-white border border-slate-700 text-xs font-black cursor-pointer"
              >
                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-600 text-white flex items-center justify-center font-black text-[11px]">
                  {isAdmin ? '🛡️' : '🎓'}
                </div>
                <span className="hidden sm:inline truncate max-w-[80px]">{state.studentProfile.name.split(' ')[0]}</span>
              </button>

              {/* Logout */}
              <button
                onClick={logoutUser}
                title="Log Out"
                className="p-2 rounded-xl bg-red-955/40 border border-red-900/60 text-red-400 hover:bg-red-900/50 hover:text-white transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>

            </div>

          </div>
        </header>

        {/* Auth Modal */}
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          initialRole={authRole}
          initialMode={authMode}
        />
      </>
    );
  }

  // 2. Render normal marketing Navbar for public / landing / onboarding views
  return (
    <>
      <header className="sticky top-0 z-40 glass-header border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          
          {/* Brand Logo */}
          <button 
            onClick={() => setView('landing')} 
            className="flex items-center gap-2 focus:outline-none rounded-xl cursor-pointer shrink-0 text-left group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-550 group-hover:scale-105 transition-transform">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white font-display leading-none tracking-tight block">
                Startup<span className="text-indigo-600 dark:text-indigo-400">Sage</span>
              </span>
              <span className="hidden sm:block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mt-0.5">
                Virtual {/* Logo Subtitle */}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/70 dark:bg-slate-800/60 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
            <button 
              onClick={() => setView('landing')} 
              className={`text-xs font-extrabold px-4 py-2 rounded-xl transition-all cursor-pointer ${
                state.currentView === 'landing' 
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-450 shadow-xs' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Home
            </button>

            <button 
              onClick={() => {
                if (state.isLoggedIn) {
                  setView(isAdmin ? 'admin' : 'dashboard');
                } else {
                  openAuth('student', 'login');
                }
              }} 
              className={`text-xs font-extrabold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                (state.currentView === 'dashboard' || state.currentView === 'admin') 
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-455 shadow-xs' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {isAdmin ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Admin Portal</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-indigo-550" />
                  <span>Founder Journey</span>
                </>
              )}
            </button>

            <button 
              onClick={() => setView('leaderboard')} 
              className={`text-xs font-extrabold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                state.currentView === 'leaderboard' 
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-455 shadow-xs' 
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>Leaderboard</span>
            </button>
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 shrink-0">
            
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              title={state.themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition border border-slate-200/80 dark:border-slate-700/80 cursor-pointer"
            >
              {state.themeMode === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            {state.isLoggedIn ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setView(isAdmin ? 'admin' : 'dashboard')}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-slate-800/80 text-slate-900 dark:text-white font-extrabold text-xs border border-indigo-200 dark:border-slate-700 cursor-pointer hover:border-indigo-300"
                >
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-600 text-white flex items-center justify-center font-black text-[11px]">
                    {isAdmin ? '🛡️' : '🎓'}
                  </div>
                  <div className="text-left hidden sm:block">
                    <span className="block text-xs font-black leading-none">{state.studentProfile.name}</span>
                    <span className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 uppercase">
                      {isAdmin ? 'Director' : `Lvl ${state.level} • ${state.xp} XP`}
                    </span>
                  </div>
                </button>

                <button
                  onClick={logoutUser}
                  title="Log Out"
                  className="p-2 rounded-xl bg-red-50 dark:bg-red-955/60 hover:bg-red-100 text-red-650 dark:text-red-350 font-bold text-xs border border-red-200/80 dark:border-red-850/80 transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openAuth('student', 'login')}
                  className="bpt-btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5 cursor-pointer"
                >
                  <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-450" />
                  <span>Student Login</span>
                </button>

                <button
                  onClick={() => openAuth('admin', 'login')}
                  className="bpt-btn-secondary text-xs py-1.5 px-3 hidden sm:flex items-center gap-1.5 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-455" />
                  <span>Admin</span>
                </button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 p-4 space-y-2 shadow-lg">
            <button 
              onClick={() => { setView('landing'); setIsMobileMenuOpen(false); }}
              className={`w-full text-left font-bold py-2.5 px-3 rounded-xl flex items-center gap-2 text-xs ${
                state.currentView === 'landing' ? 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </button>

            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (state.isLoggedIn) {
                  setView(isAdmin ? 'admin' : 'dashboard');
                } else {
                  openAuth('student', 'login');
                }
              }}
              className={`w-full text-left font-bold py-2.5 px-3 rounded-xl flex items-center gap-2 text-xs ${
                (state.currentView === 'dashboard' || state.currentView === 'admin') ? 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              {isAdmin ? <ShieldCheck className="w-4 h-4 text-indigo-600" /> : <Sparkles className="w-4 h-4 text-indigo-500" />}
              <span>{isAdmin ? 'Admin Portal' : 'Founder Journey'}</span>
            </button>

            <button 
              onClick={() => { setView('leaderboard'); setIsMobileMenuOpen(false); }}
              className={`w-full text-left font-bold py-2.5 px-3 rounded-xl flex items-center gap-2 text-xs ${
                state.currentView === 'leaderboard' ? 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Leaderboard</span>
            </button>
          </div>
        )}
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialRole={authRole}
        initialMode={authMode}
      />
    </>
  );
};
