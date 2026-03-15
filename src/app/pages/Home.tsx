import { Link } from "react-router";
import { BookOpen, FileText, GraduationCap, User } from "lucide-react";
import { Navbar } from "../components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3 mb-2">
            <GraduationCap className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl text-indigo-900">English and ICT</h1>
          </div>
          <p className="text-gray-600 ml-11">Instituto Universitario de Tecnología Superior de Oriente (IUTSO)</p>
        </div>
        
        {/* Navigation Bar */}
        <Navbar />
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Course Information Card */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen className="w-6 h-6 text-indigo-600" />
            <h2 className="text-2xl text-gray-900">Course Information</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">Subject</p>
                <p className="text-lg text-gray-900">English and ICT</p>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">Major</p>
                <p className="text-lg text-gray-900">Languages</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Institution</p>
                <p className="text-lg text-gray-900">IUTSO</p>
              </div>
            </div>
            <div>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">Professor</p>
                <p className="text-lg text-gray-900">Margarita Toro</p>
              </div>
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-1">Student</p>
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-indigo-600" />
                  <p className="text-lg text-gray-900">Marielsy Rosario</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg text-gray-900 mb-3">Description</h3>
            <p className="text-gray-700 leading-relaxed">
              This course integrates English language learning with Information and Communication 
              Technologies (ICT), providing students with the necessary tools to function in 
              digital environments while developing their English language skills.
            </p>
          </div>
        </div>

        {/* Assignments Section */}
        <div className="mb-6">
          <h2 className="text-2xl text-gray-900 mb-6">Assignments</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Assignment 1 */}
          <Link 
            to="/asignacion-1"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 cursor-pointer border-2 border-transparent hover:border-indigo-300"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-indigo-100 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-1">Challenge 2: The Cloud</h3>
                <p className="text-sm text-indigo-600">View details →</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Analysis of the connection between technology and the English language in today's 
              globalized world, exploring how English and technology create a reinforcing cycle.
            </p>
          </Link>

          {/* Assignment 2 */}
          <Link 
            to="/asignacion-2"
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 cursor-pointer border-2 border-transparent hover:border-indigo-300"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="bg-indigo-100 p-3 rounded-lg">
                <FileText className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-1">Challenge 6: Translation Technology</h3>
                <p className="text-sm text-indigo-600">View details →</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Explore how technology has created mechanisms to facilitate translations and 
              their impact on global communication.
            </p>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-5xl mx-auto px-6 py-6 text-center text-gray-600">
          <p>© 2026 IUTSO - English and ICT</p>
        </div>
      </footer>
    </div>
  );
}
