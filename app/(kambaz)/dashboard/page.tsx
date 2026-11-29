"use client";

import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import * as client from "../courses/client";
import {
  emptyCourse,
  useCoursesStore,
  type Course,
} from "../store/coursesStore";
import { useEnrollmentsStore } from "../store/enrollmentsStore";
import { useAccountContext } from "../account/AccountContext";

export default function Dashboard() {
  const enroll = useEnrollmentsStore((state) => state.enroll);
  const unenroll = useEnrollmentsStore((state) => state.unenroll);
  const { currentUser } = useAccountContext();
  // The global store keeps meaning "my courses" because other pages read it.
  const myCourses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [course, setCourse] = useState<Course>(emptyCourse);

  const enrolledIds = new Set(myCourses.map((c) => c._id));
  const courses = showAll ? allCourses : myCourses;

  async function loadCourses() {
    try {
      setCourses(await client.findMyCourses());
    } catch {
      setCourses([]);
    }
    try {
      setAllCourses(await client.fetchAllCourses());
    } catch {
      setAllCourses([]);
    }
  }

  async function onEnrollCourse(courseId: string) {
    if (!currentUser) return;
    try {
      await client.enrollInCourse(courseId);
      enroll(currentUser._id, courseId);
      await loadCourses();
    } catch {
      /* companion server may be down */
    }
  }

  async function onUnenrollCourse(courseId: string) {
    if (!currentUser) return;
    try {
      await client.unenrollFromCourse(courseId);
      unenroll(currentUser._id, courseId);
      await loadCourses();
    } catch {
      /* companion server may be down */
    }
  }

  useEffect(() => {
    // Courses live on Express, so the first paint requests them.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load replaces the empty list
    void loadCourses();
  }, []);

  async function onAddCourse() {
    try {
      await client.createCourse(course);
      await loadCourses();
    } catch {
      /* companion server may be down */
    }
  }

  async function onUpdateCourse() {
    try {
      await client.updateCourse(course);
      await loadCourses();
    } catch {
      /* companion server may be down */
    }
  }

  async function onDeleteCourse(courseId: string) {
    try {
      await client.deleteCourse(courseId);
      await loadCourses();
    } catch {
      /* companion server may be down */
    }
  }

  return (
    <div id="wd-dashboard">
      <div className="flex items-center justify-between gap-2">
        <h1 id="wd-dashboard-title">Dashboard</h1>
        <button
          type="button"
          id="wd-enrollments-toggle"
          aria-pressed={showAll}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          onClick={() => setShowAll(!showAll)}
        >
          Enrollments
        </button>
      </div>
      <hr />
      <h5 className="flex flex-wrap items-center gap-2">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={onAddCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          id="wd-update-course-click"
          onClick={onUpdateCourse}
        >
          Update
        </button>
      </h5>
      <input
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.name}
        onChange={(e) => setCourse({ ...course, name: e.target.value })}
        id="wd-course-name"
      />
      <textarea
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        rows={3}
        value={course.description}
        onChange={(e) => setCourse({ ...course, description: e.target.value })}
        id="wd-course-description"
      />
      <hr />
      <h2 id="wd-dashboard-published">Published Courses ({courses.length})</h2>
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {courses.map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            enrolled={enrolledIds.has(c._id)}
            onEnroll={() => onEnrollCourse(c._id)}
            onUnenroll={() => onUnenrollCourse(c._id)}
            onEdit={() => setCourse(c)}
            onDelete={() => onDeleteCourse(c._id)}
          />
        ))}
      </div>
    </div>
  );
}
