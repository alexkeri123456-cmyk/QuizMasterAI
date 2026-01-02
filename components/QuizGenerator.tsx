
import React, { useState } from 'react';
import { generateQuiz } from '../services/geminiService';
import { QuizData } from '../types';
import { Loader2, BookOpen, Settings } from './ui/Icons';

interface QuizGeneratorProps {
  onQuizGenerated: (quiz: QuizData) => void;
  sourceText: string;
  setSourceText: (text: string) => void;
}

export const QuizGenerator: React.FC<QuizGeneratorProps> = ({ 
  onQuizGenerated, 
  sourceText, 
  setSourceText 
}) => {
  const [numQuestions, setNumQuestions] = useState<number | string>(5);
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInputCollapsed, setIsInputCollapsed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sourceText.trim()) {
      setError("Please provide some source text to analyze.");
      return;
    }
    
    const count = typeof numQuestions === 'string' ? parseInt(numQuestions) : numQuestions;
    if (isNaN(count) || count < 1) {
      setError("Please enter a valid number of questions.");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const quiz = await generateQuiz(sourceText, count, difficulty);
      onQuizGenerated(quiz);
      setIsInputCollapsed(true);
    } catch (err: any) {
      setError(err.message || "An error occurred while generating the quiz.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-gradient-to-r from-indigo-600 to-violet-700 p-8 text-white">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <BookOpen className="w-8 h-8" />
            Create Assessment
          </h2>
          <p className="mt-2 text-indigo-100 opacity-90">
            Paste your content in any language. Our AI will craft a professional assessment.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-slate-700 uppercase tracking-wider">
                Source Content
              </label>
              {sourceText.length > 0 && (
                <button 
                  type="button" 
                  onClick={() => setIsInputCollapsed(!isInputCollapsed)}
                  className="text-xs text-indigo-600 font-bold hover:underline"
                >
                  {isInputCollapsed ? 'Show Content' : 'Collapse'}
                </button>
              )}
            </div>
            {!isInputCollapsed ? (
              <textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder="Paste text from articles, textbooks, or transcripts..."
                className="w-full h-64 p-5 text-slate-700 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none shadow-inner bg-slate-50/50"
              />
            ) : (
              <div 
                onClick={() => setIsInputCollapsed(false)}
                className="w-full p-6 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-slate-500 text-sm cursor-pointer hover:bg-slate-100 transition-colors flex items-center justify-between"
              >
                <span>Content Hidden ({sourceText.split(/\s+/).filter(Boolean).length} words).</span>
                <span className="text-indigo-600 font-bold">Click to edit</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <Settings className="w-4 h-4 text-indigo-500" /> Number of Questions
              </label>
              <input
                type="number"
                min="1"
                max="20"
                value={numQuestions}
                onChange={(e) => setNumQuestions(e.target.value)}
                className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white transition-all shadow-sm text-slate-900 font-medium"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Target Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white transition-all shadow-sm text-slate-900 font-medium"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-5 px-6 rounded-2xl text-white font-bold text-lg shadow-xl transform transition-all flex items-center justify-center gap-3
              ${isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] hover:shadow-indigo-200'}`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-6 h-6" />
                Analyzing and Generating...
              </>
            ) : (
              'Generate Quiz'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
