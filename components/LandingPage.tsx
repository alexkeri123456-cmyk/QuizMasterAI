
import React from 'react';
import { BookOpen, Settings, Play } from './ui/Icons';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-20 px-6 text-center bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold tracking-wide uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
            </span>
            AI-Powered Learning
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight">
            Turn Any Text into a <span className="text-indigo-600">Professional Quiz</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Our world-class AI analyzes your educational content to generate pedagogically sound assessments and provide a personalized Socratic tutor.
          </p>
          <div className="pt-4">
            <button
              onClick={onStart}
              className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-xl shadow-2xl hover:bg-indigo-700 transform transition hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto"
            >
              Get Started for Free <Play className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6">
              <BookOpen className="text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Deep Analysis</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              Our AI doesn't just scan; it understands causal relationships and key concepts to build meaningful questions.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-violet-100 rounded-2xl flex items-center justify-center mb-6">
              <Settings className="text-violet-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Custom Difficulty</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              Tailor assessments for Beginners, Intermediate, or Advanced learners with specialized pedagogical goals.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-600"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8"/><path d="M8 13h6"/></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Socratic Tutor</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              Struggling with a concept? Chat with our AI Tutor that guides you to the answer instead of just giving it.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
