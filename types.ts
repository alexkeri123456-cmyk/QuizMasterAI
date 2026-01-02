
export interface QuizMetadata {
  title: string;
  difficulty_level: 'Beginner' | 'Intermediate' | 'Advanced';
  estimated_reading_time_minutes: number;
}

export interface QuizQuestion {
  question_number: number;
  question_text: string;
  options: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  correct_option: 'a' | 'b' | 'c' | 'd';
  explanation: string;
  pedagogical_goal: string;
}

export interface QuizData {
  quiz_metadata: QuizMetadata;
  questions: QuizQuestion[];
}

export interface QuizResult {
  score: number;
  total: number;
  answers: Record<number, string>;
  isSubmitted: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
