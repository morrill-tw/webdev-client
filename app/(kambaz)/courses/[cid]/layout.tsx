"use client";

import { ReactNode, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaAlignJustify } from "react-icons/fa6";
import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
import { Course, useCoursesStore } from "../../store/coursesStore";
import * as client from "../client";
import { useAccountContext } from "../../account/AccountContext";

export default function CoursesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const course = courses.find((c) => c._id === courseId);
  const [showCourseNav, setShowCourseNav] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const router = useRouter();
  // The server is the source of truth for enrollment, so ask it for my courses.
  const allowed = loaded && course !== undefined;
  const { currentUser } = useAccountContext();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        let mine: Course[];
        if (currentUser != null) {
          mine = await client.findMyCourses(currentUser._id);
        } else {
          mine = [];
        }
        if (!cancelled) setCourses(mine);
      } catch {
        if (!cancelled) setCourses([]);
      }
      if (!cancelled) setLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [setCourses]);

  useEffect(() => {
    if (loaded && !allowed) router.replace("/dashboard");
  }, [loaded, allowed, router]);

  if (!allowed) return null;

  return (
    <div id="wd-courses">
      <h2 className="text-2xl font-semibold text-red-600">
        <FaAlignJustify
          className="me-4 mb-1 inline cursor-pointer text-xl"
          onClick={() => setShowCourseNav(!showCourseNav)}
          title="Toggle course navigation"
        />
        <Breadcrumb course={course} />
      </h2>
      <hr className="my-3" />
      <div className="flex gap-4">
        {showCourseNav ? (
          <div className="hidden w-[140px] shrink-0 md:block">
            <CourseNavigation cid={courseId} />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
