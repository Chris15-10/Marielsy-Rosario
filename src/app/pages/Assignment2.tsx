import { Link } from "react-router";
import { ArrowLeft, FileText } from "lucide-react";
import { Navbar } from "../components/Navbar";

export default function Assignment2() {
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
            <h1 className="text-3xl text-indigo-900">Challenge 6: Translation Technology</h1>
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
              The objective of this sixth challenge is to continue working with technological tools and feeding our website. Below is a six-slide presentation developing the premise: "Technology has created mechanisms to facilitate or to make translations." The presentation explores the content of this topic and concludes with a reflection on the learning achieved throughout this activity.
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
              src="/Assignments/RosarioChallenge6.pdf"
              className="w-full h-full border-0"
              title="Assignment 2 PDF"
            >
              <p className="p-4 text-gray-600">
                Your browser does not support PDF viewing. 
                <a href="/Assignments/RosarioChallenge6.pdf" className="text-indigo-600 hover:underline ml-1">Download the file here</a>.
              </p>
            </iframe>
          </div>
        </div>
      </main>
    </div>
  );
}
