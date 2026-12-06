'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import * as client from '../../../client';
import {
  quizPoints,
  quizTypeLabels,
  useQuizzesStore,
  type Quiz,
} from '../../../../store/quizzesStore';
import { useAccountContext } from '../../../../account/AccountContext';

const yesNo = (value: boolean) => (value ? 'Yes' : 'No');

export default function QuizDetails() {
  const { cid, qid } = useParams();
  const courseId = typeof cid === 'string' ? cid : '';
  const quizId = typeof qid === 'string' ? qid : '';
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const addQuiz = useQuizzesStore((state) => state.addQuiz);
  const updateQuiz = useQuizzesStore((state) => state.updateQuiz);
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === 'FACULTY';

  useEffect(() => {
    const load = async () => {
      const data = await client.findQuizById(quizId);
      setQuiz(data);
      const inStore = useQuizzesStore
        .getState()
        .quizzes.some((q) => q._id === data._id);
      if (inStore) {
        updateQuiz(data);
      } else {
        addQuiz(data);
      }
    };
    load();
  }, [quizId, addQuiz, updateQuiz]);

  if (!quiz) {
    return <p className="text-neutral-600">Loading...</p>;
  }

  const rows: [string, string | number][] = [
    ['Quiz Type', quizTypeLabels[quiz.quizType]],
    ['Points', quizPoints(quiz)],
    ['Assignment Group', quiz.assignmentType],
    ['Shuffle Answers', yesNo(quiz.shuffleAnswers)],
    ['Time Limit', `${quiz.timeLimit} Minutes`],
    ['Multiple Attempts', yesNo(quiz.multipleAttempts)],
    ['How Many Attempts', quiz.howManyAttempts],
    ['Show Correct Answers', yesNo(quiz.showCorrectAnswers)],
    ['Access Code', quiz.accessCode || '-'],
    ['One Question at a Time', yesNo(quiz.oneQuestionAtATime)],
    ['Webcam Required', yesNo(quiz.webCamRequired)],
    ['Lock Questions After Answering', yesNo(quiz.lockQuestionsAfterAnswering)],
  ];

  const dates: [string, string][] = [
    ['Due', quiz.dueDate],
    ['Available from', quiz.availableDate],
    ['Until', quiz.untilDate],
  ];

  const base = `/courses/${courseId}/quizzes/${quizId}`;

  return (
    <div id="wd-quiz-details">
      <h1 className="text-2xl font-semibold">{quiz.title}</h1>

      {isFaculty && (
        <table className="mb-6 text-sm">
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}>
                <td className="py-1 pr-4 text-right font-semibold">{label}</td>
                <td className="py-1">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            {dates.map(([label]) => (
              <th key={label} className="py-2 text-left font-semibold">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-neutral-300">
            {dates.map(([label, value]) => (
              <td key={label} className="py-2">
                {value || '-'}
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      {isFaculty && (
        <div className="mt-4 flex justify-center gap-2 pt-4 pb-4">
          <Link
            id="wd-quiz-preview"
            href={`${base}/preview`}
            className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm text-neutral-900 no-underline"
          >
            Preview
          </Link>
          <Link
            id="wd-quiz-edit"
            href={`${base}/edit`}
            className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm text-neutral-900 no-underline"
          >
            Edit
          </Link>
        </div>
      )}
    </div>
  );
}
