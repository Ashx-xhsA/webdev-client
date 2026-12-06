"use client";

import { useParams, usePathname } from "next/navigation";
import { useQuizzesStore } from "../../store/quizzesStore";

export default function Breadcrumb({
  course,
}: {
  course: { name: string } | undefined;
}) {
  const pathname = usePathname() ?? "";
  const { cid, qid } = useParams();
  const parts = pathname.split("/");
  const section = parts[parts.indexOf(String(cid)) + 1] ?? "";
  const label = section.charAt(0).toUpperCase() + section.slice(1);
  const quiz = useQuizzesStore((state) =>
    state.quizzes.find((q) => q._id === qid),
  );
  return (
    <span>
      {course?.name} &gt; {label}
      {quiz && <> &gt; {quiz.title}</>}
    </span>
  );
}
