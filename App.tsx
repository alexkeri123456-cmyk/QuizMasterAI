
import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { QuizGenerator } from './components/QuizGenerator';
import { QuizView } from './components/QuizView';
import { TutorChat } from './components/TutorChat';
import { QuizData } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'generator' | 'quiz'>('landing');
  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [sourceText, setSourceText] = useState('');

  const handleQuizGenerated = (newQuiz: QuizData) => {
    setQuiz(newQuiz);
    setView('quiz');
  };

  const resetToGenerator = () => {
    setQuiz(null);
    setView('generator');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div 
              className="flex items-center gap-2 cursor-pointer group" 
              onClick={() => setView('landing')}
            >
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform">
                <span className="text-white font-black text-xl">Q</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                QuizMaster AI
              </span>
            </div>
            
            <div className="flex items-center gap-6">
              {view !== 'landing' && (
                <button 
                  onClick={() => setView('landing')}
                  className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
                >
                  Home
                </button>
              )}
              {view === 'landing' ? (
                <button 
                  onClick={() => setView('generator')}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md hover:bg-indigo-700 transition-all"
                >
                  Create Quiz
                </button>
              ) : (
                <button 
                  onClick={resetToGenerator}
                  className="text-sm font-bold text-indigo-600 hover:text-indigo-700"
                >
                  + New Assessment
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {view === 'landing' && <LandingPage onStart={() => setView('generator')} />}
        
        {view === 'generator' && (
          <div className="mt-8 px-4">
            <QuizGenerator 
              onQuizGenerated={handleQuizGenerated} 
              sourceText={sourceText} 
              setSourceText={setSourceText} 
            />
          </div>
        )}
        
        {view === 'quiz' && quiz && (
          <div className="mt-8 px-4">
            <QuizView quiz={quiz} onReset={resetToGenerator} />
          </div>
        )}
      </main>

      {/* AI Tutor Chat - Lowered threshold for visibility */}
      {sourceText.trim().length > 10 && (
        <TutorChat sourceText={sourceText} />
      )}

      {/* Footer */}
      <footer className="py-12 text-center text-slate-400 text-xs mx-auto max-w-4xl px-6 w-full mt-auto">
        <div className="h-[1px] w-full bg-slate-200 mb-8"></div>
        <p className="font-medium text-slate-500">© {new Date().getFullYear()} QuizMaster AI - Professional Instructional Design Tool.</p>
        <p className="mt-2 opacity-70">Powered by Gemini AI for pedagogically sound assessments in any language.</p>
      </footer>
    </div>
  );
};

export default App;
