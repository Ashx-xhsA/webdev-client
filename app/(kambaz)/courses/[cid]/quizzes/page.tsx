'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { FaPlus } from 'react-icons/fa';
import * as client from '../../client';
import {
  emptyQuiz,
  useQuizzesStore,
  type Quiz,
  type QuizSortKey,
} from '../../../store/quizzesStore';
import { useAccountContext } from '../../../account/AccountContext';
import QuizItem from './QuizItem';

export default function Quizzes() {
  const { cid } = useParams();
  const courseId = typeof cid === 'string' ? cid : '';
  const router = useRouter();
  const quizzes = useQuizzesStore((state) => state.quizzes);
  const setQuizzes = useQuizzesStore((state) => state.setQuizzes);
  const addQuiz = useQuizzesStore((state) => state.addQuiz);
  const updateQuiz = useQuizzesStore((state) => state.updateQuiz);
  const deleteQuiz = useQuizzesStore((state) => state.deleteQuiz);
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === 'FACULTY';
  // how the whole list is sorted; changed from any quiz's context menu
  const [sortBy, setSortBy] = useState<QuizSortKey>('title');

  useEffect(() => {
    const load = async () => {
      try {
        setQuizzes(await client.findQuizzesForCourse(courseId));
      } catch {
        setQuizzes([]);
      }
    };
    load();
  }, [courseId, setQuizzes]);

  const onAddQuiz = async () => {
    const created = await client.createQuizForCourse(courseId, emptyQuiz);
    addQuiz(created);
    router.push(`/courses/${courseId}/quizzes/${created._id}`);
  };

  const onTogglePublish = async (quiz: Quiz) => {
    const saved = await client.updateQuiz({
      ...quiz,
      published: !quiz.published,
    });
    updateQuiz(saved);
  };

  const onDeleteQuiz = async (quizId: string) => {
    await client.deleteQuiz(quizId);
    deleteQuiz(quizId);
  };

  const sorted = [...quizzes].sort((a, b) =>
    a[sortBy].localeCompare(b[sortBy]),
  );

  return (
    <div id="wd-quizzes">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">Quizzes</h2>
        {isFaculty && (
          <button
            id="wd-add-quiz"
            type="button"
            onClick={onAddQuiz}
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            <FaPlus /> Quiz
          </button>
        )}
      </div>

      {quizzes.length === 0 ? (
        <p id="wd-quizzes-empty" className="text-neutral-600">
          No quizzes yet.
          {isFaculty && ' Click the + Quiz button to add a quiz.'}
        </p>
      ) : (
        <ul id="wd-quiz-list" className="m-0 list-none p-0">
          {sorted.map((quiz) => (
            <QuizItem
              key={quiz._id}
              cid={courseId}
              quiz={quiz}
              isFaculty={isFaculty}
              onTogglePublish={onTogglePublish}
              onDelete={onDeleteQuiz}
              onSort={setSortBy}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
