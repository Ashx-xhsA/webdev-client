"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function Users() {
  const [users, setUsers] = useState<any[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState("");

  const fetchUsers = async () => {
    setUsers(await client.findAllUsers());
  };
  const filterUsersByRole = async (role: string) => {
    setRole(role);
    if (role) {
      setUsers(await client.findUsersByRole(role));
    } else {
      fetchUsers();
    }
  };
  const filterUsersByName = async (name: string) => {
    setName(name);
    if (name) {
      setUsers(await client.findUsersByPartialName(name));
    } else {
      fetchUsers();
    }
  };
  const createUser = async () => {
    const user = await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      email: `email${users.length + 1}@neu.edu`,
      section: "S101",
      role: "STUDENT",
    });
    setUsers([...users, user]);
  };
  const showDetails = async (userId: string) => {
    setSelected(await client.findUserById(userId));
    setEditing(false);
  };
  const startEditing = () => {
    setEditName(`${selected.firstName ?? ""} ${selected.lastName ?? ""}`.trim());
    setEditing(true);
  };
  const saveUser = async () => {
    const [firstName, ...rest] = editName.split(" ");
    const saved = await client.updateUser({
      ...selected,
      firstName,
      lastName: rest.join(" "),
    });
    setSelected(saved);
    setEditing(false);
    fetchUsers();
  };
  const deleteUser = async () => {
    await client.deleteUser(selected._id);
    setSelected(null);
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers().catch(() => setUsers([]));
  }, []);

  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      <div className="mb-2 flex flex-wrap gap-2">
        <button
          type="button"
          id="wd-add-people"
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
          onClick={createUser}
        >
          + Users
        </button>
        <input
          className="wd-filter-by-name rounded border border-neutral-300 px-2 py-1"
          placeholder="Search people"
          value={name}
          onChange={(e) => filterUsersByName(e.target.value)}
        />
        <select
          className="wd-select-role rounded border border-neutral-300 px-2 py-1"
          value={role}
          onChange={(e) => filterUsersByRole(e.target.value)}
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-300">
              <th className="p-2">Name</th>
              <th className="p-2">Role</th>
              <th className="p-2">Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="odd:bg-neutral-50">
                <td className="wd-full-name p-2">
                  <button
                    type="button"
                    className="text-blue-700 underline"
                    onClick={() => showDetails(user._id)}
                  >
                    <span className="wd-first-name">{user.firstName}</span>{" "}
                    <span className="wd-last-name">{user.lastName}</span>
                  </button>
                </td>
                <td className="wd-role p-2">{user.role}</td>
                <td className="p-2">{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && (
        <div className="wd-people-details mt-3 rounded border border-neutral-300 p-3">
          <div className="wd-name text-lg text-red-700">
            {editing ? (
              <input
                className="wd-edit-name w-full max-w-xs rounded border border-neutral-300 px-2 py-1"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveUser();
                }}
              />
            ) : (
              <span>
                {selected.firstName} {selected.lastName}
              </span>
            )}
          </div>
          <p>
            <b>Roles:</b> <span className="wd-roles">{selected.role}</span>
          </p>
          <p>
            <b>Login ID:</b> <span className="wd-login-id">{selected.loginId}</span>
          </p>
          <div className="mt-2 flex gap-2">
            {editing ? (
              <button
                type="button"
                className="wd-save rounded bg-green-600 px-3 py-1 text-sm text-white"
                onClick={saveUser}
              >
                Save
              </button>
            ) : (
              <button
                type="button"
                className="wd-edit rounded bg-yellow-400 px-3 py-1 text-sm"
                onClick={startEditing}
              >
                Edit
              </button>
            )}
            <button
              type="button"
              className="wd-delete rounded bg-red-600 px-3 py-1 text-sm text-white"
              onClick={deleteUser}
            >
              Delete
            </button>
            <button
              type="button"
              className="wd-cancel rounded bg-neutral-200 px-3 py-1 text-sm"
              onClick={() => setSelected(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      <hr />
    </div>
  );
}
