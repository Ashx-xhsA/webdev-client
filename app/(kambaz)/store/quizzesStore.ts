'use client';

import { create } from 'zustand';

export type Question = {
  _id: string;
  type: 'MULTIPLE_CHOICE' | 'TRUE_FALSE' | 'FILL_IN_BLANK';
  title: string;
  points: number;
  question: string;
  choices: { _id?: string; text: string; correct: boolean }[];
  correctAnswer: boolean;
  possibleAnswers: string[];
};

export type Quiz = {
  _id: string;
  title: string;
  description: string;
  course: string;
  quizType: 'gradedQuiz' | 'practiceQuiz' | 'gradedSurvey' | 'ungradedSurvey';
  assignmentType: 'Quizzes' | 'Exams' | 'Assignments' | 'Project';
  shuffleAnswers: boolean;
  timeLimit: number;
  published: boolean;
  multipleAttempts: boolean;
  howManyAttempts: number;
  showCorrectAnswers: boolean;
  accessCode: string;
  oneQuestionAtATime: boolean;
  webCamRequired: boolean;
  lockQuestionsAfterAnswering: boolean;
  dueDate: string;
  availableDate: string;
  untilDate: string;
  questions: Question[];
};

export const emptyQuiz = { title: 'New Quiz' };

export const quizTypeLabels: Record<Quiz['quizType'], string> = {
  gradedQuiz: 'Graded Quiz',
  practiceQuiz: 'Practice Quiz',
  gradedSurvey: 'Graded Survey',
  ungradedSurvey: 'Ungraded Survey',
};

export type QuizSortKey = 'title' | 'dueDate' | 'availableDate';

export const quizPoints = (quiz: Quiz) =>
  quiz.questions.reduce((sum, q) => sum + (q.points || 0), 0);

export type Answers = { [questionId: string]: string };

export type Attempt = {
  _id: string;
  quiz: string;
  user: string;
  answers: Answers;
  score: number;
  attemptNumber: number;
  submittedAt: string;
};

export const isCorrect = (question: Question, answer: string | undefined) => {
  if (answer === undefined) {
    return false;
  }
  if (question.type === 'MULTIPLE_CHOICE') {
    const choice = question.choices[Number(answer)];
    return choice !== undefined && choice.correct;
  }
  if (question.type === 'TRUE_FALSE') {
    return answer === String(question.correctAnswer);
  }
  const typed = answer.trim().toLowerCase();
  return question.possibleAnswers.some(
    (possible) => possible.trim().toLowerCase() === typed,
  );
};

export const gradeQuiz = (quiz: Quiz, answers: Answers) => {
  let score = 0;
  for (const question of quiz.questions) {
    if (isCorrect(question, answers[question._id])) {
      score = score + question.points;
    }
  }
  return score;
};

type QuizzesStore = {
  quizzes: Quiz[];
  setQuizzes: (quizzes: Quiz[]) => void;
  addQuiz: (quiz: Quiz) => void;
  updateQuiz: (quiz: Quiz) => void;
  deleteQuiz: (quizId: string) => void;
};

export const useQuizzesStore = create<QuizzesStore>((set) => ({
  quizzes: [],
  setQuizzes: (quizzes) => set({ quizzes }),
  addQuiz: (quiz) =>
    set((state) => ({
      quizzes: [...state.quizzes, quiz],
    })),
  updateQuiz: (quiz) =>
    set((state) => ({
      quizzes: state.quizzes.map((q) => (q._id === quiz._id ? quiz : q)),
    })),
  deleteQuiz: (quizId) =>
    set((state) => ({
      quizzes: state.quizzes.filter((q) => q._id !== quizId),
    })),
}));
