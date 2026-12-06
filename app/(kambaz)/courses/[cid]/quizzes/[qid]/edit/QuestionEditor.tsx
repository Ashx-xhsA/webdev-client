'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill-new/dist/quill.snow.css';
import { FaTrash } from 'react-icons/fa';
import type { Question } from '../../../../../store/quizzesStore';

const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

const inputClass =
  'w-full rounded border border-neutral-300 px-1 py-1 text-base h-9 bg-white';

export default function QuestionEditor({
  question,
  onSave,
  onCancel,
}: {
  question: Question;
  onSave: (question: Question) => void;
  onCancel: () => void;
}) {
  const [q, setQ] = useState(question);

  const updateChoiceText = (index: number, text: string) => {
    const choices = q.choices.map((choice, i) =>
      i === index ? { ...choice, text: text } : choice,
    );
    setQ({ ...q, choices: choices });
  };

  const setCorrectChoice = (index: number) => {
    const choices = q.choices.map((choice, i) => ({
      ...choice,
      correct: i === index,
    }));
    setQ({ ...q, choices: choices });
  };

  const addChoice = () => {
    setQ({ ...q, choices: [...q.choices, { text: '', correct: false }] });
  };

  const removeChoice = (index: number) => {
    setQ({ ...q, choices: q.choices.filter((choice, i) => i !== index) });
  };

  const updateAnswer = (index: number, text: string) => {
    const answers = q.possibleAnswers.map((answer, i) =>
      i === index ? text : answer,
    );
    setQ({ ...q, possibleAnswers: answers });
  };

  const addAnswer = () => {
    setQ({ ...q, possibleAnswers: [...q.possibleAnswers, ''] });
  };

  const removeAnswer = (index: number) => {
    setQ({
      ...q,
      possibleAnswers: q.possibleAnswers.filter((answer, i) => i !== index),
    });
  };

  return (
    <div className="wd-question-editor mb-4 rounded border border-neutral-300 bg-white">
      <div className="flex gap-2 border-b border-neutral-300 p-3">
        <input
          value={q.title}
          onChange={(e) => setQ({ ...q, title: e.target.value })}
          placeholder="Question Title"
          className={inputClass + ' flex-1'}
        />
        <select
          value={q.type}
          onChange={(e) =>
            setQ({ ...q, type: e.target.value as Question['type'] })
          }
          className="rounded border border-neutral-300 px-1 py-1 text-sm h-9 bg-white"
        >
          <option value="MULTIPLE_CHOICE">Multiple Choice</option>
          <option value="TRUE_FALSE">True/False</option>
          <option value="FILL_IN_BLANK">Fill in the Blank</option>
        </select>
        <label className="flex items-center gap-1">
          pts:
          <input
            type="number"
            min={0}
            value={q.points}
            onChange={(e) => setQ({ ...q, points: Number(e.target.value) })}
            className="w-20 rounded border border-neutral-300 px-1 py-1 text-sm h-9 bg-white"
          />
        </label>
      </div>

      <div className="p-3">
        <p className="mb-2 text-sm text-neutral-600">
          Enter your question text, then define the correct answer.
        </p>
        <label className="mb-1 block font-medium">Question:</label>
        <ReactQuill
          theme="snow"
          value={q.question}
          onChange={(html) => setQ({ ...q, question: html })}
        />

        <label className="mt-4 mb-2 block font-medium">Answers:</label>

        {q.type === 'MULTIPLE_CHOICE' && (
          <div>
            {q.choices.map((choice, index) => (
              <div key={index} className="mb-2 flex items-center gap-2">
                <input
                  type="radio"
                  name={`correct-${q._id}`}
                  checked={choice.correct}
                  onChange={() => setCorrectChoice(index)}
                  title="Mark as correct answer"
                />
                <span
                  className={`w-32 shrink-0 text-sm ${
                    choice.correct ? 'text-green-700' : 'text-neutral-600'
                  }`}
                >
                  {choice.correct ? 'Correct Answer' : 'Possible Answer'}
                </span>
                <textarea
                  value={choice.text}
                  onChange={(e) => updateChoiceText(index, e.target.value)}
                  rows={2}
                  className={`${inputClass} font-sans`}
                />
                <button
                  type="button"
                  onClick={() => removeChoice(index)}
                  title="Remove choice"
                  className="border-0 bg-transparent p-0 text-red-600"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addChoice}
              className="border-0 bg-transparent p-0 font-sans text-sm text-red-600"
            >
              + Add Another Answer
            </button>
          </div>
        )}

        {q.type === 'TRUE_FALSE' && (
          <div>
            <label className="mb-2 flex items-center gap-2">
              <input
                type="radio"
                name={`tf-${q._id}`}
                checked={q.correctAnswer === true}
                onChange={() => setQ({ ...q, correctAnswer: true })}
              />
              True
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name={`tf-${q._id}`}
                checked={q.correctAnswer === false}
                onChange={() => setQ({ ...q, correctAnswer: false })}
              />
              False
            </label>
          </div>
        )}

        {q.type === 'FILL_IN_BLANK' && (
          <div>
            {q.possibleAnswers.map((answer, index) => (
              <div key={index} className="mb-2 flex items-center gap-2">
                <span className="w-32 shrink-0 text-sm text-neutral-600">
                  Possible Answer
                </span>
                <input
                  value={answer}
                  onChange={(e) => updateAnswer(index, e.target.value)}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => removeAnswer(index)}
                  title="Remove answer"
                  className="border-0 bg-transparent p-0 text-red-600"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addAnswer}
              className="border-0 bg-transparent p-0 font-sans text-sm text-red-600"
            >
              + Add Another Answer
            </button>
            <p className="mt-2 text-sm text-neutral-600">
              Answers are not case sensitive.
            </p>
          </div>
        )}

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1.5 font-sans text-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSave(q)}
            className="rounded border-0 bg-red-600 px-3 py-1.5 font-sans text-sm text-white"
          >
            Update Question
          </button>
        </div>
      </div>
    </div>
  );
}
