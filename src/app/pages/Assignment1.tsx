import { Link } from "react-router";
import { ArrowLeft, FileText } from "lucide-react";
import { Navbar } from "../components/Navbar";

export default function Assignment1() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl text-indigo-900">Challenge 2: The Cloud</h1>
          </div>
        </div>
        
        {/* Navigation Bar */}
        <Navbar />
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Description Card */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl text-gray-900 mb-4">Assignment Description</h2>
          
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              This six-slide presentation analyzes the connection between technology and the English language in today's globalized world. This analysis explores how the internet not only provides exposure to the language but turns it into a fundamental tool for accessing shared knowledge, driving international commerce (ICT), and redefining online learning methods. This work demonstrates that English and technology create a reinforcing cycle that transforms how we communicate and develop professionally.
            </p>

            <p>
              <strong>Due Date:</strong> March 15, 2026
            </p>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl text-gray-900 mb-4">Assignment Document</h3>
          <div className="bg-gray-100 rounded-lg overflow-hidden" style={{ height: '800px' }}>
            <iframe
              src="/Assignments/challenge2Rosario.pdf"
              className="w-full h-full border-0"
              title="Assignment 1 PDF"
            >
              <p className="p-4 text-gray-600">
                Your browser does not support PDF viewing. 
                <a href="/Assignments/challenge2Rosario.pdf" className="text-indigo-600 hover:underline ml-1">Download the file here</a>.
              </p>
            </iframe>
          </div>
        </div>
      </main>
    </div>
  );
}
