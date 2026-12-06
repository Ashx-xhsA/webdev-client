'use client';

import { useState } from 'react';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import {
  gradeQuiz,
  isCorrect,
  quizPoints,
  type Answers,
  type Attempt,
  type Quiz,
} from '../../../../store/quizzesStore';

export default function QuizTaker({
  quiz,
  onSubmit,
  lastAttempt,
}: {
  quiz: Quiz;
  onSubmit?: (answers: Answers, score: number) => void;
  lastAttempt?: Attempt;
}) {
  const [answers, setAnswers] = useState<Answers>(
    lastAttempt ? lastAttempt.answers : {},
  );
  const [submitted, setSubmitted] = useState(lastAttempt ? true : false);

  const setAnswer = (questionId: string, value: string) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const submit = () => {
    setSubmitted(true);
    if (onSubmit) {
      onSubmit(answers, gradeQuiz(quiz, answers));
    }
  };

  return (
    <div id="wd-quiz-taker">
      {submitted && (
        <div
          id="wd-quiz-score"
          className="mb-4 rounded border border-neutral-300 bg-neutral-50 p-3 text-lg font-semibold"
        >
          Score: {lastAttempt ? lastAttempt.score : gradeQuiz(quiz, answers)} /{' '}
          {quizPoints(quiz)}
        </div>
      )}

      {quiz.questions.map((question, number) => (
        <div
          key={question._id}
          className="wd-quiz-question mb-4 rounded border border-neutral-300 bg-white"
        >
          <div className="flex items-center justify-between border-b border-neutral-300 bg-neutral-100 px-3 py-2">
            <span className="font-semibold">
              Question {number + 1}: {question.title}
            </span>
            <span className="text-sm text-neutral-600">
              {question.points} pts
            </span>
          </div>

          <div className="p-3">
            <div
              className="mb-3"
              dangerouslySetInnerHTML={{ __html: question.question }}
            />

            {question.type === 'MULTIPLE_CHOICE' &&
              question.choices.map((choice, index) => (
                <label
                  key={index}
                  className="mb-2 flex items-center gap-2 border-t border-neutral-200 pt-2"
                >
                  <input
                    type="radio"
                    name={`answer-${question._id}`}
                    checked={answers[question._id] === String(index)}
                    onChange={() => setAnswer(question._id, String(index))}
                    disabled={submitted}
                  />
                  {choice.text}
                </label>
              ))}

            {question.type === 'TRUE_FALSE' && (
              <div>
                <label className="mb-2 flex items-center gap-2 border-t border-neutral-200 pt-2">
                  <input
                    type="radio"
                    name={`answer-${question._id}`}
                    checked={answers[question._id] === 'true'}
                    onChange={() => setAnswer(question._id, 'true')}
                    disabled={submitted}
                  />
                  True
                </label>
                <label className="mb-2 flex items-center gap-2 border-t border-neutral-200 pt-2">
                  <input
                    type="radio"
                    name={`answer-${question._id}`}
                    checked={answers[question._id] === 'false'}
                    onChange={() => setAnswer(question._id, 'false')}
                    disabled={submitted}
                  />
                  False
                </label>
              </div>
            )}

            {question.type === 'FILL_IN_BLANK' && (
              <input
                value={answers[question._id] || ''}
                onChange={(e) => setAnswer(question._id, e.target.value)}
                disabled={submitted}
                className="w-full rounded border border-neutral-300 px-3 py-1.5"
              />
            )}

            {submitted &&
              (isCorrect(question, answers[question._id]) ? (
                <div className="mt-2 flex items-center gap-1 text-green-700">
                  <FaCheckCircle /> Correct
                </div>
              ) : (
                <div className="mt-2 flex items-center gap-1 text-red-600">
                  <FaTimesCircle /> Incorrect
                </div>
              ))}
          </div>
        </div>
      ))}

      {!submitted && (
        <div className="text-right">
          <button
            type="button"
            id="wd-quiz-submit"
            onClick={submit}
            className="rounded border-0 bg-red-600 px-3 py-1.5 font-sans text-sm text-white"
          >
            Submit Quiz
          </button>
        </div>
      )}
    </div>
  );
}
