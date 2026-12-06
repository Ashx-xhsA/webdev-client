import type { ReactNode } from 'react';
import ModuleControlButtons from './ModuleControlButtons';
import { useAccountContext } from '../../../account/AccountContext';

export default function Module({
  title,
  moduleId,
  deleteModule,
  editModule,
  children,
}: {
  title: ReactNode;
  moduleId: string;
  deleteModule: (moduleId: string) => void;
  editModule: (moduleId: string) => void;
  children?: ReactNode;
}) {
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === 'FACULTY';
  return (
    <li className="wd-module mb-5 overflow-hidden border border-neutral-400 p-0 text-xl">
      <div className="wd-title flex items-center justify-between bg-neutral-200 p-3 ps-2">
        <span>{title}</span>
        {isFaculty && (
          <ModuleControlButtons
            moduleId={moduleId}
            deleteModule={deleteModule}
            editModule={editModule}
          />
        )}
      </div>
      <ul className="wd-lessons m-0 list-none p-0">{children}</ul>
    </li>
  );
}
