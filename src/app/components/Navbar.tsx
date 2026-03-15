import { Link, useLocation } from "react-router";
import { Home, FileText } from "lucide-react";

export function Navbar() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-center h-16">
          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                isActive("/")
                  ? "bg-indigo-100 text-indigo-900"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>

            <Link
              to="/asignacion-1"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                isActive("/asignacion-1")
                  ? "bg-indigo-100 text-indigo-900"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Challenge 2</span>
            </Link>

            <Link
              to="/asignacion-2"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                isActive("/asignacion-2")
                  ? "bg-indigo-100 text-indigo-900"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Challenge 6</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
