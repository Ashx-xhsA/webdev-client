'use client';

import { useState } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';
import {
  quizPoints,
  type Question,
  type Quiz,
} from '../../../../../store/quizzesStore';
import QuestionEditor from './QuestionEditor';

export default function QuestionsEditor({
  draft,
  setDraft,
}: {
  draft: Quiz;
  setDraft: (quiz: Quiz) => void;
}) {
  const [editingId, setEditingId] = useState('');

  const addQuestion = () => {
    const newQuestion: Question = {
      _id: new Date().getTime().toString(),
      type: 'MULTIPLE_CHOICE',
      title: 'New Question',
      points: 1,
      question: '',
      choices: [],
      correctAnswer: true,
      possibleAnswers: [],
    };
    setDraft({ ...draft, questions: [...draft.questions, newQuestion] });
    setEditingId(newQuestion._id);
  };

  const saveQuestion = (question: Question) => {
    const questions = draft.questions.map((q) =>
      q._id === question._id ? question : q,
    );
    setDraft({ ...draft, questions: questions });
    setEditingId('');
  };

  const deleteQuestion = (questionId: string) => {
    const questions = draft.questions.filter((q) => q._id !== questionId);
    setDraft({ ...draft, questions: questions });
  };

  return (
    <div id="wd-quiz-questions-editor">
      <div className="mb-4 text-right">Points: {quizPoints(draft)}</div>

      {draft.questions.length === 0 && (
        <p className="text-neutral-600">No questions yet.</p>
      )}

      {draft.questions.map((question) =>
        question._id === editingId ? (
          <QuestionEditor
            key={question._id}
            question={question}
            onSave={saveQuestion}
            onCancel={() => setEditingId('')}
          />
        ) : (
          <div
            key={question._id}
            className="wd-question-preview mb-4 rounded border border-neutral-300 bg-white p-3"
          >
            <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
              <span className="font-semibold">{question.title}</span>
              <span className="text-sm text-neutral-600">
                {question.points} pts
              </span>
            </div>
            <div
              className="my-2"
              dangerouslySetInnerHTML={{ __html: question.question }}
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setEditingId(question._id)}
                className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1 font-sans text-sm"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => deleteQuestion(question._id)}
                title="Delete question"
                className="border-0 bg-transparent p-0 text-red-600"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ),
      )}

      <div className="text-center">
        <button
          type="button"
          id="wd-new-question"
          onClick={addQuestion}
          className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 font-sans text-sm"
        >
          <FaPlus /> New Question
        </button>
      </div>
    </div>
  );
}
