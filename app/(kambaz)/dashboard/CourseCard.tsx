'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useAccountContext } from '../account/AccountContext';

export default function CourseCard({
  _id,
  name,
  description,
  image,
  onEdit,
  onDelete,
  enrolled,
  onToggleEnrollment,
}: {
  _id: string;
  name: string;
  description: string;
  image: string;
  onEdit: () => void;
  onDelete: () => void;
  enrolled?: boolean;
  onToggleEnrollment?: () => void;
}) {
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === 'FACULTY';
  return (
    <div className="wd-dashboard-course w-[300px] max-w-full overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
      <Link
        href={`/courses/${_id}/home`}
        className="wd-dashboard-course-link block text-neutral-900 no-underline"
      >
        <Image
          src={image}
          width={300}
          height={160}
          alt={name}
          className="h-40 w-full object-cover"
        />
        <div className="p-4">
          <h5 className="wd-dashboard-course-title m-0 mb-2 truncate text-lg font-semibold whitespace-nowrap">
            {name}
          </h5>
          <p className="wd-dashboard-course-description m-0 mb-3 h-[100px] overflow-hidden text-sm text-neutral-600">
            {description}
          </p>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            Go
          </button>
          {/* Edit and Delete buttons for faculty members */}
          {isFaculty && (
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                id="wd-edit-course-click"
                className="inline-flex items-center justify-center rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
                onClick={(event) => {
                  event.preventDefault();
                  onEdit();
                }}
              >
                Edit
              </button>
              <button
                type="button"
                id="wd-delete-course-click"
                className="ms-2 inline-flex items-center justify-center rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
                onClick={(event) => {
                  event.preventDefault();
                  onDelete();
                }}
              >
                Delete
              </button>
            </div>
          )}

          {onToggleEnrollment && (
            <button
              type="button"
              id={`wd-enroll-toggle-${_id}`}
              className={`mt-2 block w-full rounded px-3 py-1.5 text-sm font-medium text-white ${
                enrolled ? 'bg-red-600' : 'bg-green-600'
              }`}
              onClick={(event) => {
                event.preventDefault();
                onToggleEnrollment();
              }}
            >
              {enrolled ? 'Unenroll' : 'Enroll'}
            </button>
          )}
        </div>
      </Link>
    </div>
  );
}
