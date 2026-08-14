import React, { useState } from 'react';
import { 
  Rocket, Sparkles, Award, Brain, Users, Lightbulb, 
  ArrowRight, Zap, MessageSquare, CheckCircle2, Star, Target, Compass
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { AuthModal } from '../auth/AuthModal';

const DOMAIN_SAMPLES = [
  {
    id: 'edtech',
    name: 'EdTech',
    icon: '📚',
    color: 'from-blue-500 to-indigo-600',
    tagColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
    title: 'Interactive Gamified Learning App',
    problem: 'Students get bored reading heavy textbooks without interactive quizzes and real-time rewards.',
    customer: '"I wish learning math felt as fun as playing my favorite mobile game!" — Class 8 Student',
    mentorTip: 'Focus on micro-lessons, daily XP streaks, and avatar customization to boost engagement!'
  },
  {
    id: 'agritech',
    name: 'AgriTech',
    icon: '🌱',
    color: 'from-emerald-500 to-green-600',
    tagColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    title: 'Smart Solar Crop Moisture Sensor',
    problem: 'Small farmers lose crops during sudden weather changes due to lack of real-time soil moisture updates.',
    customer: '"If I get SMS alerts before soil dries out, I can save 30% water and protect my harvest." — Local Farmer',
    mentorTip: 'Validate if farmers prefer simple SMS alerts over complex smartphone apps!'
  },
  {
    id: 'healthtech',
    name: 'HealthTech',
    icon: '🏥',
    color: 'from-cyan-500 to-blue-600',
    tagColor: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300',
    title: 'School Mental Health & Wellness App',
    problem: 'Students suffer exam stress and lack a safe, anonymous channel to talk to school counselors.',
    customer: '"I need someone to guide me during exam stress without feeling judged." — Class 10 Student',
    mentorTip: 'Privacy and student anonymity must be your top product priority!'
  },
  {
    id: 'fintech',
    name: 'FinTech',
    icon: '💳',
    color: 'from-amber-500 to-orange-600',
    tagColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    title: 'Teen Smart Allowance & Savings Card',
    problem: 'Teens want to manage digital pocket money and build savings habits early under parent controls.',
    customer: '"I want to save money for my first laptop while my parents set safe spending limits." — Teen Founder',
    mentorTip: 'Design parent oversight controls alongside rewarding saving milestones for teens!'
  },
  {
    id: 'ai',
    name: 'AI & SaaS',
    icon: '🤖',
    color: 'from-purple-500 to-violet-600',
    tagColor: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
    title: 'AI Homework Tutor & Study Companion',
    problem: 'Students get stuck on difficult homework problems late at night when tutors are unavailable.',
    customer: '"When I get stuck on physics problems at 10 PM, I need step-by-step hints, not direct answers." — Student',
    mentorTip: 'Make your AI act like a Socratic tutor that guides rather than just solving the homework!'
  }
];

export const LandingPage: React.FC = () => {
  const { state, setView, setStage } = useGame();
  const [activeDomain, setActiveDomain] = useState(DOMAIN_SAMPLES[0]);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50/50 dark:bg-slate-950/50">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 text-center relative z-10">
        
        {/* Top Figma Badge Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/80 text-orange-700 dark:text-orange-300 font-extrabold text-xs sm:text-sm mb-6 border border-orange-200/80 dark:border-orange-800/80 shadow-xs">
          <Sparkles className="w-4 h-4 text-orange-500" />
          <span>Virtual for Students • Classes 6 to 12</span>
          <span className="bg-orange-500 text-white text-[10px] uppercase font-black px-2.5 py-0.5 rounded-full">
            8 Missions
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-6 max-w-4xl mx-auto font-display">
          Turn Your Ideas Into <br className="hidden sm:inline" />
          <span className="gradient-text-orange">Real-World Startups</span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
          Step into an interactive virtual startup simulation. Validate real-world problems, build co-founder teams, allocate seed budgets, test decisions with virtual customers, and earn your digital Founder Passport!
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-14">
          <button
            onClick={() => {
              if (state.isLoggedIn) {
                setView('onboarding');
              } else {
                setIsAuthOpen(true);
              }
            }}
            className="w-full sm:w-auto bpt-btn-primary px-8 py-3.5 text-sm sm:text-base font-extrabold shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Rocket className="w-5 h-5 text-white" />
            <span>Start Free Founder Journey</span>
            <ArrowRight className="w-5 h-5 text-white" />
          </button>

          <button
            onClick={() => {
              if (state.isLoggedIn) {
                setStage(0);
              } else {
                setIsAuthOpen(true);
              }
            }}
            className="w-full sm:w-auto bpt-btn-secondary px-8 py-3.5 text-sm sm:text-base font-extrabold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Zap className="w-5 h-5 text-orange-500" />
            <span>Explore Mission 1</span>
          </button>
        </div>

        {/* Interactive Domain Explorer Component Card */}
        <div className="max-w-4xl mx-auto figma-card p-6 sm:p-8 space-y-6 text-left border-slate-200/90 dark:border-slate-800/80 shadow-xl">
          
          <div className="flex items-center justify-between flex-wrap gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                <Brain className="w-4 h-4 text-orange-500" /> Live Virtual Showcase
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-display mt-0.5">
                Explore Real Student Startup Domains
              </h3>
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Select a domain track:
            </span>
          </div>

          {/* Domain Filter Switcher */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {DOMAIN_SAMPLES.map(domain => (
              <button
                key={domain.id}
                onClick={() => setActiveDomain(domain)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeDomain.id === domain.id
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                <span>{domain.icon}</span>
                <span>{domain.name}</span>
              </button>
            ))}
          </div>

          {/* Active Domain Preview Showcase Card */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className={`text-xs font-extrabold px-3 py-1 rounded-full ${activeDomain.tagColor}`}>
                {activeDomain.name} Innovation Track
              </span>
              <span className="text-xs font-bold text-slate-400">Virtual Room #0 Active</span>
            </div>

            <div className="space-y-1">
              <h4 className="text-lg font-extrabold text-white font-display">
                {activeDomain.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-orange-400">Problem:</strong> {activeDomain.problem}
              </p>
            </div>

            {/* Virtual Customer Voice */}
            <div className="bg-slate-800/90 rounded-xl p-3.5 border border-slate-700 text-xs text-slate-200 flex items-start gap-2.5">
              <MessageSquare className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-orange-400 block mb-0.5">
                  Virtual Customer Reaction
                </span>
                <p className="italic font-medium">{activeDomain.customer}</p>
              </div>
            </div>

            {/* Mentor Sage Advice */}
            <div className="bg-orange-950/60 rounded-xl p-3.5 border border-orange-800/60 text-xs text-orange-200 flex items-start gap-2.5">
              <Brain className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-orange-400 block mb-0.5">
                  Mentor Sage Feedback
                </span>
                <p className="font-medium">{activeDomain.mentorTip}</p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setStage(0)}
                className="bpt-btn-primary py-2 px-5 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
              >
                <span>Launch {activeDomain.name} Venture</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          </div>

        </div>

      </section>

      {/* 8-Stage Interactive Incubator Roadmap Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-2">
            <Compass className="w-4 h-4" /> Structured Learning Path
          </div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white font-display mb-3">
            The 8 Incubator Missions
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            From discovering a real-world problem to pitching your venture and claiming your digital Founder Passport.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { step: '0', title: 'Spark Discovery', desc: 'Identify real community challenges and select your startup domain.', icon: '💡' },
            { step: '1', title: 'Customer Validation', desc: 'Interview virtual users and measure problem urgency score.', icon: '💬' },
            { step: '2', title: 'Canvas Strategy', desc: 'Map out value proposition, revenue model, and key metrics.', icon: '📋' },
            { step: '3', title: 'Co-Founder HQ', desc: 'Recruit tech, design, and marketing co-founders.', icon: '👥' },
            { step: '4', title: 'MVP Studio', desc: 'Allocate seed budget and build your minimum viable product.', icon: '🚀' },
            { step: '5', title: 'Crisis Arena', desc: 'Navigate emergency customer feedback and pivot under pressure.', icon: '🛡️' },
            { step: '6', title: 'Growth Engine', desc: 'Run 6 months of user acquisition & marketing experiments.', icon: '📈' },
            { step: '7', title: 'Founder Passport', desc: 'Present to virtual investors and claim your graduation pass.', icon: '🎓' }
          ].map((m, idx) => (
            <div
              key={idx}
              onClick={() => setStage(idx)}
              className="figma-card p-5 space-y-3 cursor-pointer hover:border-orange-400 transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-xl bg-orange-100 dark:bg-orange-950 text-orange-600 dark:text-orange-400 flex items-center justify-center text-sm font-black">
                  {m.icon}
                </span>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                  Mission {m.step}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display group-hover:text-orange-600 transition-colors">
                {m.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Pillar Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="figma-card p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-display">1. Virtual Mentor Sage</h3>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed font-medium">
              Virtual Mentor Sage guides you step-by-step through startup decisions, providing constructive feedback and celebratory XP boosts.
            </p>
          </div>

          <div className="figma-card p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold">
              <Users className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-display">2. Simulated Customer Feedback</h3>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed font-medium">
              Test your ideas against virtual avatars (students, teachers, farmers, doctors) who express real customer needs and objections.
            </p>
          </div>

          <div className="figma-card p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold">
              <Award className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-display">3. Founder Passport Pass</h3>
            <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed font-medium">
              Earn level badges, build your founder profile, and receive a verified digital Founder Passport and completion certificate.
            </p>
          </div>

        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="cta-banner-bg rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <h2 className="text-2xl sm:text-4xl font-black font-display text-white tracking-tight">
              Ready to Launch Your Founder Journey?
            </h2>
            <p className="text-orange-100 text-sm sm:text-base max-w-xl mx-auto font-medium">
              Join thousands of school founders exploring innovation, team building, and creative problem solving.
            </p>
            <button
              onClick={() => {
                if (state.isLoggedIn) {
                  setView('onboarding');
                } else {
                  setIsAuthOpen(true);
                }
              }}
              className="px-8 py-3.5 rounded-2xl bg-white text-orange-600 hover:bg-orange-50 font-extrabold text-sm shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <Rocket className="w-5 h-5 text-orange-600" />
              <span>Start Free Adventure Now</span>
            </button>
          </div>
        </div>
      </section>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialRole="student"
        initialMode="signup"
      />

    </div>
  );
};

