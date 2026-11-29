"use client";
import * as client from "./client";
import { useEffect, useState } from "react";

export default function WorkingWithRemoteObjectsAsync() {
  const [assignment, setAssignment] = useState({ title: "" });
  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };
  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title));
  };
  useEffect(() => {
    fetchAssignment();
  }, []);
  return (
    <div id="wd-working-with-remote-objects-async">
      <h3>Working with Remote Objects (Async)</h3>
      <input
        id="wd-assignment-title-async"
        className="rounded-lg border border-gray-400 px-3 py-2"
        value={assignment.title}
        onChange={(e) =>
          setAssignment({ ...assignment, title: e.target.value })
        }
      />
      <button
        type="button"
        id="wd-update-assignment-title-async"
        className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        onClick={updateTitle}
      >
        Update Title
      </button>
      <pre>{JSON.stringify(assignment, null, 2)}</pre>
    </div>
  );
}
