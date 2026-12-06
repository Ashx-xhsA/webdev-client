"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/labs", id: "wd-home-link", label: "Home", match: (p: string) => p === "/labs" },
  { href: "/labs/lab1", id: "wd-lab1-link", label: "Lab 1: HTML Examples", match: (p: string) => p.endsWith("/lab1") || p.includes("/lab1/") },
  { href: "/labs/lab2", id: "wd-lab2-link", label: "Lab 2: CSS Basics", match: (p: string) => p.includes("/lab2") },
  { href: "/labs/lab3", id: "wd-lab3-link", label: "Lab 3: JavaScript Fundamentals", match: (p: string) => p.includes("/lab3") },
  { href: "/labs/lab4", id: "wd-lab4-link", label: "Lab 4", match: () => false },
  { href: "/labs/lab5", id: "wd-lab5-link", label: "Lab 5", match: () => false },
  { href: "/labs/lab6", id: "wd-lab6-link", label: "Lab 6", match: () => false },
  { href: "/", id: "wd-kambaz-link", label: "Kambaz", match: () => false },
  { href: "https://kambaz.dev/book/ch3", id: "wd-book-ch3-link", label: "Book Ch3", match: () => false },
] as const;

const activeStyle = {
  backgroundColor: "#2563eb",
  color: "white",
  borderRadius: "4px",
  padding: "2px 8px",
  textDecoration: "none",
};

export default function TOC() {
  const pathname = usePathname() ?? "";
  return (
    <ul>
      <li>Zhanyi Chen</li>
      {LINKS.map((link) => {
        const active = link.match(pathname);
        return (
          <li key={link.id}>
            <Link
              href={link.href}
              id={link.id}
              style={active ? activeStyle : undefined}
              aria-current={active ? "page" : undefined}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
      <li>
        <a
          href="https://github.com/Ashx-xhsA/webdev-client"
          id="wd-github"
          target="_blank"
          rel="noreferrer"
        >
          My GitHub
        </a>
      </li>
      <li>
        <a
          href="https://github.com/Ashx-xhsA/webdev-server"
          id="wd-github-server"
          target="_blank"
          rel="noreferrer"
        >
          Node Server GitHub
        </a>
      </li>
      <li>
        <a
          href="https://webdev-server-a6-b5zn.onrender.com"
          id="wd-server-root"
          target="_blank"
          rel="noreferrer"
        >
          Node Server (Render)
        </a>
      </li>
      <li>CS5610-02 Final Project: Kambaz Quizzes</li>
      <li>
        <a
          href="https://github.com/Ashx-xhsA/webdev-client/tree/project"
          id="wd-project-client-repo"
          target="_blank"
          rel="noreferrer"
        >
          Final Project Client Repo
        </a>
      </li>
      <li>
        <a
          href="https://github.com/Ashx-xhsA/webdev-server/tree/project"
          id="wd-project-server-repo"
          target="_blank"
          rel="noreferrer"
        >
          Final Project Server Repo
        </a>
      </li>
      <li>
        <a
          href="https://kambaz.dev/2026/fall/webdev/project/checklist"
          id="wd-project-rubric"
          target="_blank"
          rel="noreferrer"
        >
          Final Project Rubric
        </a>
      </li>
    </ul>
  );
}