'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaRocket, FaBan, FaCheckCircle, FaEllipsisV } from 'react-icons/fa';
import {
  quizPoints,
  type Quiz,
  type QuizSortKey,
} from '../../../store/quizzesStore';

export function availability(quiz: Quiz) {
  const today = new Date().toLocaleDateString('en-CA');
  if (quiz.availableDate && today < quiz.availableDate) {
    return `Not available until ${quiz.availableDate}`;
  }
  if (quiz.untilDate && today > quiz.untilDate) {
    return 'Closed';
  }
  return 'Available';
}

export default function QuizItem({
  cid,
  quiz,
  isFaculty,
  onTogglePublish,
  onDelete,
  onSort,
  score,
}: {
  cid: string;
  quiz: Quiz;
  isFaculty: boolean;
  onTogglePublish: (quiz: Quiz) => void;
  onDelete: (quizId: string) => void;
  onSort: (key: QuizSortKey) => void;
  score?: number;
}) {
  const status = availability(quiz);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <li className="wd-quiz-list-item mb-3 flex gap-3 border border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3">
      <FaRocket className="mt-1 shrink-0 text-xl text-green-700" />
      <div className="flex-1">
        <Link
          href={`/courses/${cid}/quizzes/${quiz._id}`}
          className="wd-quiz-link font-semibold text-neutral-900 no-underline"
        >
          {quiz.title}
        </Link>
        <div className="wd-quiz-details mt-1 text-sm text-neutral-600">
          <span className="font-semibold">{status}</span>
          {' | '}
          {quiz.dueDate ? `Due ${quiz.dueDate}` : 'No due date'}
          {' | '}
          {quizPoints(quiz)} pts
          {' | '}
          {quiz.questions.length} Questions
          {score !== undefined && (
            <>
              {' | '}
              <span className="font-semibold">
                Score: {score} / {quizPoints(quiz)}
              </span>
            </>
          )}
        </div>
      </div>

      {isFaculty && (
        <div className="relative flex shrink-0 items-center gap-3">
          <button
            type="button"
            id={`wd-publish-quiz-${quiz._id}`}
            title={
              quiz.published
                ? 'Published (click to unpublish)'
                : 'Unpublished (click to publish)'
            }
            onClick={() => onTogglePublish(quiz)}
            className="text-xl border-0 bg-transparent"
          >
            {quiz.published ? (
              <FaCheckCircle className="text-green-600" />
            ) : (
              <FaBan className="text-red-600" />
            )}
          </button>
          <button
            type="button"
            id={`wd-quiz-menu-${quiz._id}`}
            title="Quiz options"
            onClick={() => setMenuOpen(!menuOpen)}
            className=" text-lg text-neutral-600 border-0 bg-transparent"
          >
            <FaEllipsisV />
          </button>

          {
            //  menu
            menuOpen && (
              <div className="wd-quiz-context-menu absolute top-full right-0 z-10 mt-1 w-36 rounded border border-neutral-300 bg-white py-1 text-sm shadow">
                <Link
                  href={`/courses/${cid}/quizzes/${quiz._id}`}
                  onClick={() => setMenuOpen(false)}
                  className="border-0 bg-transparent font-sans text-sm block px-3 py-1.5 text-neutral-900 no-underline hover:bg-neutral-100"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    if (window.confirm(`Delete "${quiz.title}"?`)) {
                      onDelete(quiz._id);
                    }
                  }}
                  className="border-0 bg-transparent font-sans text-sm block w-full px-3 py-1.5 text-left text-red-600 hover:bg-neutral-100"
                >
                  Delete
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onTogglePublish(quiz);
                  }}
                  className="border-0 bg-transparent font-sans text-sm block w-full px-3 py-1.5 text-left hover:bg-neutral-100 "
                >
                  {quiz.published ? 'Unpublish' : 'Publish'}
                </button>
                <hr className="my-1 border-neutral-200" />
                {(
                  [
                    ['title', 'Sort by name'],
                    ['dueDate', 'Sort by due date'],
                    ['availableDate', 'Sort by available date'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onSort(key);
                    }}
                    className="block w-full border-0 bg-transparent px-3 py-1.5 text-left font-sans text-sm hover:bg-neutral-100"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )
          }
        </div>
      )}
    </li>
  );
}
