export type Role = 'frontend' | 'backend' | 'qa' | 'fullstack';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  text: string;
  role: Role;
  difficulty: Difficulty;
}

export interface Answer {
  questionId: string;
  text: string;
  submittedAt: Date;
}

export interface Feedback {
  score: number;
  strengths: string[];
  improvements: string[];
  summary: string;
}

export interface SessionResult {
  question: Question;
  answer: Answer;
  feedback: Feedback;
}