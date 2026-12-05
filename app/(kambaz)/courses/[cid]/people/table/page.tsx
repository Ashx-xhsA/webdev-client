"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as client from "../../../client";
import PeopleTable from "../Table";

export default function PeopleTablePage() {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const [users, setUsers] = useState<any[]>([]);
  const fetchUsers = async () => {
    setUsers(await client.findUsersForCourse(courseId));
  };
  useEffect(() => {
    if (courseId) fetchUsers();
  }, [courseId]);
  return <PeopleTable users={users} fetchUsers={fetchUsers} />;
}
