import { Link } from "react-router";
import { BookOpen, GraduationCap, User } from "lucide-react";
import { Navbar } from "./Navbar";
import { AssignmentCard } from "./AssignmentCard";

interface AssignmentEntry {
  id: number;
  route: string;
  title: string;
  summary: string;
}

interface CourseData {
  subject: string;
  major: string;
  institution: string;
  institutionFull: string;
  professor: string;
  student: string;
  description: string;
  baseRoute: string;
  assignments: AssignmentEntry[];
}

interface CourseHomeProps {
  data: CourseData;
}

export function CourseHome({ data }: CourseHomeProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3 mb-2">
            <GraduationCap className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl text-indigo-900">{data.subject}</h1>
          </div>
          <p className="text-gray-600 ml-11">{data.institutionFull}</p>
        </div>

        <Navbar />
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Course Information Card */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            <h2 className="text-2xl text-gray-900">Course Information</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">Subject</p>
                <p className="text-lg text-gray-900">{data.subject}</p>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">Major</p>
                <p className="text-lg text-gray-900">{data.major}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Institution</p>
                <p className="text-lg text-gray-900">{data.institution}</p>
              </div>
            </div>
            <div>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">Professor</p>
                <p className="text-lg text-gray-900">{data.professor}</p>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">Student</p>
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-indigo-600" />
                  <p className="text-lg text-gray-900">{data.student}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg text-gray-900 mb-3">Description</h3>
            <p className="text-gray-700 leading-relaxed">{data.description}</p>
          </div>
        </div>

        {/* Assignments Section */}
        <div className="mb-6">
          <h2 className="text-2xl text-gray-900 mb-2">Activities</h2>
          <p className="text-gray-500 text-sm mb-6">
            {data.assignments.length} {data.assignments.length === 1 ? "activity" : "activities"} in this course
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {data.assignments.map((assignment) => (
            <AssignmentCard
              key={assignment.id}
              id={assignment.id}
              title={assignment.title}
              summary={assignment.summary}
              route={assignment.route}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-5xl mx-auto px-6 py-6 text-center text-gray-600">
          <p>© 2026 {data.institution} — {data.subject}</p>
        </div>
      </footer>
    </div>
  );
}
