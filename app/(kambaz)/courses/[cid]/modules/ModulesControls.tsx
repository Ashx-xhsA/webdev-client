'use client';

import { useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import ModuleEditor from './ModuleEditor';
import { useAccountContext } from '../../../account/AccountContext';

export default function ModulesControls({
  moduleName,
  setModuleName,
  addModule,
}: {
  moduleName: string;
  setModuleName: (title: string) => void;
  addModule: () => void;
}) {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === 'FACULTY';
  if (!isFaculty) {
    return null;
  }
  return (
    <div
      id="wd-modules-controls"
      className="mb-3 flex flex-wrap items-center gap-2"
    >
      <button
        type="button"
        className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
      >
        Collapse All
      </button>
      <button
        type="button"
        className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
      >
        View Progress
      </button>
      <select
        defaultValue="publish-all"
        className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
      >
        <option value="publish-all">Publish All</option>
      </select>
      <button
        type="button"
        id="wd-add-module-btn"
        onClick={handleShow}
        className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
      >
        <FaPlus /> Module
      </button>
      <ModuleEditor
        show={show}
        handleClose={handleClose}
        dialogTitle="Add Module"
        moduleName={moduleName}
        setModuleName={setModuleName}
        addModule={addModule}
      />
    </div>
  );
}
