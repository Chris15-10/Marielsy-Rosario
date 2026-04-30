import { Link } from "react-router";
import { GraduationCap, BookOpen, ArrowRight } from "lucide-react";
import { Navbar } from "../components/Navbar";
import coursesRegistry from "../../data/courses.json";
import englishVData from "../../data/english-v/course.json";
import communicationData from "../../data/communication/course.json";

// Map course id to its full course data for display
const courseDetails: Record<string, { professor: string; assignmentsCount: number }> = {
  "english-v": {
    professor: englishVData.professor,
    assignmentsCount: englishVData.assignments.length,
  },
  communication: {
    professor: communicationData.professor,
    assignmentsCount: communicationData.assignments.length,
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3 mb-2">
            <GraduationCap className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl text-indigo-900">My Courses</h1>
          </div>
          <p className="text-gray-600 ml-11">
            Instituto Universitario de Tecnología Superior de Oriente (IUTSO)
          </p>
        </div>
        <Navbar />
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-2xl text-gray-900 mb-2">Welcome, Marielsy Rosario</h2>
          <p className="text-gray-500">Select a course below to view its activities and materials.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {coursesRegistry.map((course) => {
            const details = courseDetails[course.id];
            return (
              <Link
                key={course.id}
                to={course.route}
                className="group bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-indigo-300 flex flex-col gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="bg-indigo-100 p-3 rounded-lg group-hover:bg-indigo-200 transition-colors duration-200 flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg text-gray-900 group-hover:text-indigo-700 transition-colors duration-200 leading-tight">
                      {course.name}
                    </h3>
                    <p className="text-sm text-indigo-500 mt-1 font-medium flex items-center gap-1 group-hover:text-indigo-600 transition-colors">
                      View course <ArrowRight className="w-3 h-3" />
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 flex items-center justify-between text-sm text-gray-500">
                  <span>
                    <span className="font-medium text-gray-700">Prof.:</span>{" "}
                    {details?.professor}
                  </span>
                  <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full text-xs font-medium">
                    {details?.assignmentsCount}{" "}
                    {details?.assignmentsCount === 1 ? "activity" : "activities"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-5xl mx-auto px-6 py-6 text-center text-gray-600">
          <p>© 2026 IUTSO — Marielsy Rosario</p>
        </div>
      </footer>
    </div>
  );
}
