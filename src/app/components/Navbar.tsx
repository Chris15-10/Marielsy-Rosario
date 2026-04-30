import { Link, useLocation } from "react-router";
import { Home, BookOpen } from "lucide-react";
import coursesRegistry from "../../data/courses.json";

export function Navbar() {
  const location = useLocation();

  const isActive = (route: string) => {
    // Mark as active if we are on the subject home or any of its sub-pages
    return location.pathname === route || location.pathname.startsWith(route + "/");
  };

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-center h-16">
          <div className="flex items-center gap-1 flex-wrap justify-center">
            {/* Home link */}
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                location.pathname === "/"
                  ? "bg-indigo-100 text-indigo-900"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>

            {/* One link per subject — NO assignments here */}
            {coursesRegistry.map((course) => (
              <Link
                key={course.id}
                to={course.route}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors max-w-xs ${
                  isActive(course.route)
                    ? "bg-indigo-100 text-indigo-900"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <BookOpen className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{course.shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
