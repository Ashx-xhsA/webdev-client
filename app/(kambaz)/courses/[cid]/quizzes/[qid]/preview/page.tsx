'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { FaPencilAlt } from 'react-icons/fa';
import * as client from '../../../../client';
import type { Quiz } from '../../../../../store/quizzesStore';
import { useAccountContext } from '../../../../../account/AccountContext';
import QuizTaker from '../QuizTaker';

export default function QuizPreview() {
  const { cid, qid } = useParams();
  const courseId = typeof cid === 'string' ? cid : '';
  const quizId = typeof qid === 'string' ? qid : '';
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === 'FACULTY';

  useEffect(() => {
    const load = async () => {
      setQuiz(await client.findQuizById(quizId));
    };
    load();
  }, [quizId]);

  if (!isFaculty) {
    return <p className="text-neutral-600">Only faculty can preview.</p>;
  }
  if (!quiz) {
    return <p className="text-neutral-600">Loading...</p>;
  }

  return (
    <div id="wd-quiz-preview">
      <h2 className="mb-3 text-2xl font-semibold">{quiz.title}</h2>
      <div className="mb-4 rounded bg-red-50 px-3 py-2 text-sm text-red-700">
        This is a preview of the quiz. Your answers will not be saved.
      </div>

      <QuizTaker quiz={quiz} />

      <hr className="my-4" />
      <Link
        id="wd-quiz-preview-edit"
        href={`/courses/${courseId}/quizzes/${quizId}/edit?tab=questions`}
        className="inline-flex items-center gap-2 rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 text-sm text-neutral-900 no-underline"
      >
        <FaPencilAlt /> Edit Quiz
      </Link>
    </div>
  );
}
