'use client';

import dynamic from 'next/dynamic';
import 'react-quill-new/dist/quill.snow.css';
import { quizPoints, type Quiz } from '../../../../../store/quizzesStore';

const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

const inputClass =
  'w-full rounded border border-neutral-300 px-1 py-1 text-base h-9 bg-white';
export default function DetailsEditor({
  draft,
  setDraft,
}: {
  draft: Quiz;
  setDraft: (quiz: Quiz) => void;
}) {
  return (
    <div id="wd-quiz-details-editor">
      <div className="mb-3">
        <label htmlFor="wd-quiz-title" className="mb-1 block font-medium">
          Title
        </label>
        <input
          id="wd-quiz-title"
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          className={inputClass}
        />
      </div>

      <div className="mb-4">
        <label className="mb-1 block font-medium">Description</label>
        <ReactQuill
          theme="snow"
          value={draft.description}
          onChange={(html) => setDraft({ ...draft, description: html })}
        />
      </div>

      <div className="grid grid-cols-[200px_1fr] items-center gap-x-4 gap-y-3">
        <span className="text-right">Points</span>
        <span id="wd-quiz-points">{quizPoints(draft)}</span>

        <label htmlFor="wd-quiz-type" className="text-right">
          Quiz Type
        </label>
        <select
          id="wd-quiz-type"
          value={draft.quizType}
          onChange={(e) =>
            setDraft({
              ...draft,
              quizType: e.target.value as Quiz['quizType'],
            })
          }
          className={inputClass}
        >
          <option value="gradedQuiz">Graded Quiz</option>
          <option value="practiceQuiz">Practice Quiz</option>
          <option value="gradedSurvey">Graded Survey</option>
          <option value="ungradedSurvey">Ungraded Survey</option>
        </select>

        <label htmlFor="wd-assignment-group" className="text-right">
          Assignment Group
        </label>
        <select
          id="wd-assignment-group"
          value={draft.assignmentType}
          onChange={(e) =>
            setDraft({
              ...draft,
              assignmentType: e.target.value as Quiz['assignmentType'],
            })
          }
          className={inputClass}
        >
          <option value="Quizzes">Quizzes</option>
          <option value="Exams">Exams</option>
          <option value="Assignments">Assignments</option>
          <option value="Project">Project</option>
        </select>

        <label htmlFor="wd-time-limit" className="text-right">
          Time Limit (Minutes)
        </label>
        <input
          id="wd-time-limit"
          type="number"
          min={0}
          value={draft.timeLimit}
          onChange={(e) =>
            setDraft({ ...draft, timeLimit: Number(e.target.value) })
          }
          className={inputClass}
        />

        <label htmlFor="wd-multiple-attempts" className="text-right">
          Multiple Attempts
        </label>
        <input
          id="wd-multiple-attempts"
          type="checkbox"
          checked={draft.multipleAttempts}
          onChange={(e) =>
            setDraft({ ...draft, multipleAttempts: e.target.checked })
          }
          className="justify-self-start"
        />

        {draft.multipleAttempts && (
          <>
            <label htmlFor="wd-how-many-attempts" className="text-right">
              How Many Attempts
            </label>
            <input
              id="wd-how-many-attempts"
              type="number"
              min={1}
              value={draft.howManyAttempts}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  howManyAttempts: Number(e.target.value),
                })
              }
              className={inputClass}
            />
          </>
        )}

        <label htmlFor="wd-access-code" className="text-right">
          Access Code
        </label>
        <input
          id="wd-access-code"
          value={draft.accessCode}
          onChange={(e) => setDraft({ ...draft, accessCode: e.target.value })}
          className={inputClass}
        />

        <label htmlFor="wd-shuffle-answers" className="text-right">
          Shuffle Answers
        </label>
        <input
          id="wd-shuffle-answers"
          type="checkbox"
          checked={draft.shuffleAnswers}
          onChange={(e) =>
            setDraft({ ...draft, shuffleAnswers: e.target.checked })
          }
          className="justify-self-start"
        />

        <label htmlFor="wd-show-correct-answers" className="text-right">
          Show Correct Answers
        </label>
        <input
          id="wd-show-correct-answers"
          type="checkbox"
          checked={draft.showCorrectAnswers}
          onChange={(e) =>
            setDraft({ ...draft, showCorrectAnswers: e.target.checked })
          }
          className="justify-self-start"
        />

        <label htmlFor="wd-one-question-at-a-time" className="text-right">
          One Question at a Time
        </label>
        <input
          id="wd-one-question-at-a-time"
          type="checkbox"
          checked={draft.oneQuestionAtATime}
          onChange={(e) =>
            setDraft({ ...draft, oneQuestionAtATime: e.target.checked })
          }
          className="justify-self-start"
        />

        <label htmlFor="wd-webcam-required" className="text-right">
          Webcam Required
        </label>
        <input
          id="wd-webcam-required"
          type="checkbox"
          checked={draft.webCamRequired}
          onChange={(e) =>
            setDraft({ ...draft, webCamRequired: e.target.checked })
          }
          className="justify-self-start"
        />

        <label
          htmlFor="wd-lock-questions-after-answering"
          className="text-right"
        >
          Lock Questions After Answering
        </label>
        <input
          id="wd-lock-questions-after-answering"
          type="checkbox"
          checked={draft.lockQuestionsAfterAnswering}
          onChange={(e) =>
            setDraft({
              ...draft,
              lockQuestionsAfterAnswering: e.target.checked,
            })
          }
          className="justify-self-start"
        />

        <label htmlFor="wd-due-date" className="text-right">
          Due
        </label>
        <input
          id="wd-due-date"
          type="date"
          value={draft.dueDate}
          onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })}
          className={inputClass}
        />

        <label htmlFor="wd-available-date" className="text-right">
          Available from
        </label>
        <input
          id="wd-available-date"
          type="date"
          value={draft.availableDate}
          onChange={(e) =>
            setDraft({ ...draft, availableDate: e.target.value })
          }
          className={inputClass}
        />

        <label htmlFor="wd-until-date" className="text-right">
          Until
        </label>
        <input
          id="wd-until-date"
          type="date"
          value={draft.untilDate}
          onChange={(e) => setDraft({ ...draft, untilDate: e.target.value })}
          className={inputClass}
        />
      </div>
    </div>
  );
}
