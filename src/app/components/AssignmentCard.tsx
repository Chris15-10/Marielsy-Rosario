import { Link } from "react-router";
import { FileText } from "lucide-react";

interface AssignmentCardProps {
  id: number;
  title: string;
  summary: string;
  route: string;
}

export function AssignmentCard({ title, summary, route }: AssignmentCardProps) {
  return (
    <Link
      to={route}
      className="group bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-indigo-300 flex flex-col gap-4"
    >
      <div className="flex items-start gap-3">
        <div className="bg-indigo-100 p-3 rounded-lg group-hover:bg-indigo-200 transition-colors duration-200 flex-shrink-0">
          <FileText className="w-6 h-6 text-indigo-600" />
        </div>
        <div>
          <h3 className="text-xl text-gray-900 mb-1 group-hover:text-indigo-700 transition-colors duration-200">
            {title}
          </h3>
          <p className="text-sm text-indigo-500 font-medium group-hover:text-indigo-600 transition-colors duration-200">
            View details →
          </p>
        </div>
      </div>
      <p className="text-gray-600 leading-relaxed text-sm">{summary}</p>
    </Link>
  );
}
