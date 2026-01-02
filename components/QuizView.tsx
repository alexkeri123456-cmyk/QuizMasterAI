
import React, { useState } from 'react';
import { QuizData, QuizResult } from '../types';
import { CheckCircle2, XCircle, Info, Play } from './ui/Icons';

interface QuizViewProps {
  quiz: QuizData;
  onReset: () => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ quiz, onReset }) => {
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleOptionSelect = (qNum: number, option: string) => {
    if (isSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [qNum]: option }));
  };

  const handleSubmit = () => {
    if (Object.keys(userAnswers).length < quiz.questions.length) {
      if (!confirm("You haven't answered all questions. Submit anyway?")) return;
    }
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const calculateScore = () => {
    let score = 0;
    quiz.questions.forEach(q => {
      if (userAnswers[q.question_number] === q.correct_option) {
        score++;
      }
    });
    return score;
  };

  const score = calculateScore();
  const percentage = Math.round((score / quiz.questions.length) * 100);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 animate-in fade-in duration-700">
      {/* Header Info */}
      <div className="bg-white rounded-3xl shadow-md p-8 border border-slate-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">{quiz.quiz_metadata.title}</h2>
            <div className="flex gap-4 mt-3 text-sm text-slate-500 font-medium">
              <span className="bg-slate-100 px-3 py-1 rounded-full text-slate-600">{quiz.quiz_metadata.difficulty_level}</span>
              <span className="flex items-center gap-1">
                <Info className="w-4 h-4 text-indigo-500" /> {quiz.quiz_metadata.estimated_reading_time_minutes} min estimated read
              </span>
            </div>
          </div>
          <button
            onClick={onReset}
            className="text-indigo-600 font-bold hover:text-indigo-700 flex items-center gap-2 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span> Create New Quiz
          </button>
        </div>
      </div>

      {/* Results Header */}
      {isSubmitted && (
        <div className="bg-white rounded-3xl shadow-2xl p-10 border-t-8 border-indigo-600 text-center space-y-4 animate-in zoom-in-95 duration-500">
          <div className="text-6xl font-black text-indigo-600 tracking-tighter">{percentage}%</div>
          <p className="text-xl text-slate-600">
            You achieved <span className="font-bold text-slate-900">{score}</span> out of <span className="font-bold text-slate-900">{quiz.questions.length}</span> correct answers.
          </p>
          <div className="w-full bg-slate-100 rounded-full h-4 max-w-md mx-auto overflow-hidden shadow-inner">
            <div 
              className="bg-indigo-600 h-full transition-all duration-1000 ease-out" 
              style={{ width: `${percentage}%` }}
            />
          </div>
          <p className="text-sm text-slate-400 pt-2 italic">Use the AI Tutor in the bottom right for any questions!</p>
        </div>
      )}

      {/* Questions */}
      <div className="space-y-6">
        {quiz.questions.map((q) => {
          const isCorrect = userAnswers[q.question_number] === q.correct_option;
          const isUserSelection = (opt: string) => userAnswers[q.question_number] === opt;

          return (
            <div 
              key={q.question_number}
              className={`bg-white rounded-3xl p-8 shadow-sm border transition-all duration-300 
                ${isSubmitted ? (isCorrect ? 'border-green-200' : 'border-red-200 shadow-red-50') : 'border-slate-100 hover:shadow-md'}`}
            >
              <div className="flex gap-6">
                <span className="flex-shrink-0 w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-lg">
                  {q.question_number}
                </span>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-slate-800 mb-8 leading-snug">
                    {q.question_text}
                  </h3>

                  <div className="grid grid-cols-1 gap-4">
                    {Object.entries(q.options).map(([key, value]) => {
                      let btnClasses = "w-full text-left p-5 rounded-2xl border text-slate-700 transition-all flex items-center justify-between group ";
                      
                      if (isSubmitted) {
                        if (key === q.correct_option) {
                          btnClasses += "bg-green-50 border-green-500 ring-2 ring-green-500/20";
                        } else if (isUserSelection(key)) {
                          btnClasses += "bg-red-50 border-red-500 ring-2 ring-red-500/20";
                        } else {
                          btnClasses += "bg-white border-slate-100 opacity-40";
                        }
                      } else {
                        btnClasses += isUserSelection(key) 
                          ? "bg-indigo-50 border-indigo-500 ring-4 ring-indigo-500/10 shadow-lg translate-x-1" 
                          : "bg-white border-slate-200 hover:border-indigo-300 hover:bg-slate-50 hover:translate-x-1";
                      }

                      return (
                        <button
                          key={key}
                          onClick={() => handleOptionSelect(q.question_number, key)}
                          disabled={isSubmitted}
                          className={btnClasses}
                        >
                          <span className="flex items-baseline gap-4">
                            <span className={`font-black uppercase text-sm ${isUserSelection(key) ? 'text-indigo-600' : 'text-slate-400'}`}>
                              {key}
                            </span> 
                            <span className="font-medium">{value}</span>
                          </span>
                          {isSubmitted && key === q.correct_option && <CheckCircle2 className="text-green-600 w-6 h-6" />}
                          {isSubmitted && isUserSelection(key) && key !== q.correct_option && <XCircle className="text-red-600 w-6 h-6" />}
                        </button>
                      );
                    })}
                  </div>

                  {isSubmitted && (
                    <div className="mt-10 pt-8 border-t border-slate-100 space-y-4 animate-in slide-in-from-top-2 duration-500">
                      <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100 shadow-sm">
                        <h4 className="font-black text-blue-800 text-xs mb-2 uppercase tracking-widest flex items-center gap-2">
                           <Info className="w-4 h-4" /> Professional Explanation
                        </h4>
                        <p className="text-blue-900 leading-relaxed font-medium">{q.explanation}</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                        <span>Pedagogical Goal:</span>
                        <span className="text-slate-600">{q.pedagogical_goal}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {!isSubmitted && (
        <div className="sticky bottom-8 flex justify-center pt-8">
          <button
            onClick={handleSubmit}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 px-14 rounded-2xl shadow-2xl transform transition hover:scale-105 active:scale-95 flex items-center gap-3"
          >
            <Play className="w-5 h-5" /> Complete and Review Results
          </button>
        </div>
      )}
    </div>
  );
};
