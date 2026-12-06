'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import * as client from '../../../../client';
import type { Answers, Quiz } from '../../../../../store/quizzesStore';
import { useAccountContext } from '../../../../../account/AccountContext';
import QuizTaker from '../QuizTaker';
import { availability } from '../../QuizItem';

export default function TakeQuiz() {
  const { cid, qid } = useParams();
  const courseId = typeof cid === 'string' ? cid : '';
  const quizId = typeof qid === 'string' ? qid : '';
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [count, setCount] = useState(0);
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === 'FACULTY';

  useEffect(() => {
    const load = async () => {
      setQuiz(await client.findQuizById(quizId));
      const latest = await client.findLatestAttempt(quizId);
      setCount(latest.count);
    };
    load();
  }, [quizId]);

  const detailsUrl = `/courses/${courseId}/quizzes/${quizId}`;

  if (isFaculty) {
    return (
      <p className="text-neutral-600">
        Faculty can use{' '}
        <Link href={`${detailsUrl}/preview`}>Preview</Link> instead.
      </p>
    );
  }
  if (!quiz) {
    return <p className="text-neutral-600">Loading...</p>;
  }

  const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
  const status = availability(quiz);

  const onSubmit = async (answers: Answers, score: number) => {
    try {
      await client.submitAttempt(quizId, answers, score);
    } catch {
      alert('Your answers could not be saved. You may have no attempts left.');
    }
  };

  let blockedMessage = '';
  if (!quiz.published) {
    blockedMessage = 'This quiz is not published.';
  } else if (status !== 'Available') {
    blockedMessage = `This quiz is not available: ${status}.`;
  } else if (count >= allowed) {
    blockedMessage = 'You have no attempts left for this quiz.';
  }

  return (
    <div id="wd-take-quiz">
      <h2 className="mb-3 text-2xl font-semibold">{quiz.title}</h2>

      {blockedMessage ? (
        <p className="text-red-600">{blockedMessage}</p>
      ) : (
        <>
          <p className="mb-4 text-sm text-neutral-600">
            Attempt {count + 1} of {allowed}
          </p>
          <QuizTaker quiz={quiz} onSubmit={onSubmit} />
        </>
      )}

      <hr className="my-4" />
      <Link href={detailsUrl} className="text-red-600">
        Back to quiz details
      </Link>
    </div>
  );
}
