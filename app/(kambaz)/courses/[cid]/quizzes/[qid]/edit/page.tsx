'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import * as client from '../../../../client';
import { useQuizzesStore, type Quiz } from '../../../../../store/quizzesStore';
import { useAccountContext } from '../../../../../account/AccountContext';
import DetailsEditor from './DetailsEditor';
import QuestionsEditor from './QuestionsEditor';

export default function QuizEditor() {
  const { cid, qid } = useParams();
  const courseId = typeof cid === 'string' ? cid : '';
  const quizId = typeof qid === 'string' ? qid : '';
  const router = useRouter();
  const updateQuiz = useQuizzesStore((state) => state.updateQuiz);
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === 'FACULTY';
  const [draft, setDraft] = useState<Quiz | null>(null);
  const searchParams = useSearchParams();
  const [tab, setTab] = useState(searchParams.get('tab') || 'details');

  const listUrl = `/courses/${courseId}/quizzes`;
  const detailsUrl = `${listUrl}/${quizId}`;

  useEffect(() => {
    const load = async () => {
      setDraft(await client.findQuizById(quizId));
    };
    load();
  }, [quizId]);

  if (!isFaculty) {
    return <p className="text-neutral-600">Only faculty can edit quizzes.</p>;
  }
  if (!draft) {
    return <p className="text-neutral-600">Loading...</p>;
  }

  const save = async (quiz: Quiz) => {
    const saved = await client.updateQuiz(quiz);
    updateQuiz(saved);
  };

  const onSave = async () => {
    await save(draft);
    router.push(detailsUrl);
  };

  const onSaveAndPublish = async () => {
    await save({ ...draft, published: true });
    router.push(listUrl);
  };

  const tabClass = (name: string) =>
    `-mb-px border-0 bg-transparent px-4 py-2 font-sans text-sm ${
      tab === name
        ? 'border-x border-t border-neutral-300 bg-white text-neutral-900'
        : 'text-red-600'
    }`;

  return (
    <div id="wd-quiz-editor">
      <div className="mb-4 flex border-b border-neutral-300">
        <button
          type="button"
          id="wd-quiz-tab-details"
          onClick={() => setTab('details')}
          className={tabClass('details')}
        >
          Details
        </button>
        <button
          type="button"
          id="wd-quiz-tab-questions"
          onClick={() => setTab('questions')}
          className={tabClass('questions')}
        >
          Questions
        </button>
      </div>

      {tab === 'details' ? (
        <DetailsEditor draft={draft} setDraft={setDraft} />
      ) : (
        <QuestionsEditor draft={draft} setDraft={setDraft} />
      )}

      <hr className="my-4" />
      <div className="flex justify-end gap-2">
        <button
          type="button"
          id="wd-quiz-cancel"
          onClick={() => router.push(listUrl)}
          className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 font-sans text-sm"
        >
          Cancel
        </button>
        <button
          type="button"
          id="wd-quiz-save-publish"
          onClick={onSaveAndPublish}
          className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 font-sans text-sm"
        >
          Save &amp; Publish
        </button>
        <button
          type="button"
          id="wd-quiz-save"
          onClick={onSave}
          className="rounded border-0 bg-red-600 px-3 py-1.5 font-sans text-sm text-white"
        >
          Save
        </button>
      </div>
    </div>
  );
}
