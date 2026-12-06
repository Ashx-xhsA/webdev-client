'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import * as client from '../../../client';
import {
  quizPoints,
  quizTypeLabels,
  useQuizzesStore,
  type Attempt,
  type Quiz,
} from '../../../../store/quizzesStore';
import { useAccountContext } from '../../../../account/AccountContext';
import QuizTaker from './QuizTaker';
import { availability } from '../QuizItem';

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
  const [lastAttempt, setLastAttempt] = useState<Attempt | null>(null);
  const [attemptCount, setAttemptCount] = useState(0);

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

  useEffect(() => {
    if (!currentUser || isFaculty) {
      return;
    }
    const loadAttempt = async () => {
      const latest = await client.findLatestAttempt(quizId);
      setLastAttempt(latest.attempt);
      setAttemptCount(latest.count);
    };
    loadAttempt();
  }, [quizId, currentUser, isFaculty]);

  if (!quiz) {
    return <p className="text-neutral-600">Loading...</p>;
  }

  const base = `/courses/${courseId}/quizzes/${quizId}`;
  const allowedAttempts = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
  const canStart =
    quiz.published &&
    availability(quiz) === 'Available' &&
    attemptCount < allowedAttempts;

  return (
    <div id="wd-quiz-details">
      <h1 className="text-2xl font-semibold">{quiz.title}</h1>

      {isFaculty && (
        <table className="mb-6 text-sm">
          <tbody>
            <tr>
              <td className="py-1 pr-4 text-right font-semibold">Quiz Type</td>
              <td className="py-1">{quizTypeLabels[quiz.quizType]}</td>
            </tr>
            <tr>
              <td className="py-1 pr-4 text-right font-semibold">Points</td>
              <td className="py-1">{quizPoints(quiz)}</td>
            </tr>
            <tr>
              <td className="py-1 pr-4 text-right font-semibold">Assignment Group</td>
              <td className="py-1">{quiz.assignmentType}</td>
            </tr>
            <tr>
              <td className="py-1 pr-4 text-right font-semibold">Shuffle Answers</td>
              <td className="py-1">{yesNo(quiz.shuffleAnswers)}</td>
            </tr>
            <tr>
              <td className="py-1 pr-4 text-right font-semibold">Time Limit</td>
              <td className="py-1">{quiz.timeLimit} Minutes</td>
            </tr>
            <tr>
              <td className="py-1 pr-4 text-right font-semibold">Multiple Attempts</td>
              <td className="py-1">{yesNo(quiz.multipleAttempts)}</td>
            </tr>
            <tr>
              <td className="py-1 pr-4 text-right font-semibold">How Many Attempts</td>
              <td className="py-1">{quiz.howManyAttempts}</td>
            </tr>
            <tr>
              <td className="py-1 pr-4 text-right font-semibold">Show Correct Answers</td>
              <td className="py-1">{yesNo(quiz.showCorrectAnswers)}</td>
            </tr>
            <tr>
              <td className="py-1 pr-4 text-right font-semibold">Access Code</td>
              <td className="py-1">{quiz.accessCode || '-'}</td>
            </tr>
            <tr>
              <td className="py-1 pr-4 text-right font-semibold">One Question at a Time</td>
              <td className="py-1">{yesNo(quiz.oneQuestionAtATime)}</td>
            </tr>
            <tr>
              <td className="py-1 pr-4 text-right font-semibold">Webcam Required</td>
              <td className="py-1">{yesNo(quiz.webCamRequired)}</td>
            </tr>
            <tr>
              <td className="py-1 pr-4 text-right font-semibold">Lock Questions After Answering</td>
              <td className="py-1">{yesNo(quiz.lockQuestionsAfterAnswering)}</td>
            </tr>
          </tbody>
        </table>
      )}

      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="py-2 text-left font-semibold">Due</th>
            <th className="py-2 text-left font-semibold">Available from</th>
            <th className="py-2 text-left font-semibold">Until</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-neutral-300">
            <td className="py-2">{quiz.dueDate || '-'}</td>
            <td className="py-2">{quiz.availableDate || '-'}</td>
            <td className="py-2">{quiz.untilDate || '-'}</td>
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

      {!isFaculty && (
        <div id="wd-quiz-student" className="mt-4">
          <p className="mb-3 text-sm">
            Attempts used: {attemptCount} / {allowedAttempts}
          </p>
          {canStart ? (
            <div className="mb-6 flex justify-center">
              <Link
                id="wd-quiz-start"
                href={`${base}/take`}
                className="rounded bg-red-600 px-4 py-2 text-sm text-white no-underline"
              >
                Start Quiz
              </Link>
            </div>
          ) : (
            <p className="mb-6 text-neutral-600">
              {attemptCount >= allowedAttempts
                ? 'You have no attempts left for this quiz.'
                : 'This quiz is not available right now.'}
            </p>
          )}

          {lastAttempt && (
            <div id="wd-quiz-last-attempt">
              <h3 className="mb-1 text-lg font-semibold">Last Attempt</h3>
              <p className="mb-3 text-sm text-neutral-600">
                Submitted {new Date(lastAttempt.submittedAt).toLocaleString()}
              </p>
              <QuizTaker
                key={lastAttempt._id}
                quiz={quiz}
                lastAttempt={lastAttempt}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
