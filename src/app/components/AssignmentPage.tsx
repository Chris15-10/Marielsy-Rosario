import { Link } from "react-router";
import { ArrowLeft, FileText, Headphones, Video } from "lucide-react";
import { Navbar } from "./Navbar";

interface PdfEntry {
  label: string;
  src: string;
}

interface MediaEntry {
  label: string;
  url: string;
}

interface AssignmentData {
  title: string;
  description: string;
  dueDate: string;
  pdfs: PdfEntry[];
  videos?: MediaEntry[];
  audios?: MediaEntry[];
}

interface AssignmentPageProps {
  data: AssignmentData;
  /** Route of the parent subject home, e.g. "/english-v" */
  homeRoute: string;
  /** Label for the back link, e.g. "English V" */
  homeLabel: string;
}

function isYouTubeUrl(url: string): boolean {
  return url.includes("youtube.com") || url.includes("youtu.be");
}

function getYouTubeEmbedUrl(url: string): string {
  // Handle youtu.be/VIDEO_ID
  const shortMatch = url.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;

  // Handle youtube.com/shorts/VIDEO_ID
  const shortsMatch = url.match(/\/shorts\/([^?&]+)/);
  if (shortsMatch) return `https://www.youtube.com/embed/${shortsMatch[1]}`;

  // Handle youtube.com/watch?v=VIDEO_ID
  const longMatch = url.match(/[?&]v=([^&]+)/);
  if (longMatch) return `https://www.youtube.com/embed/${longMatch[1]}`;

  return url;
}

export function AssignmentPage({ data, homeRoute, homeLabel }: AssignmentPageProps) {
  const hasVideos = data.videos && data.videos.length > 0;
  const hasAudios = data.audios && data.audios.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <Link
            to={homeRoute}
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to {homeLabel}</span>
          </Link>
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl text-indigo-900">{data.title}</h1>
          </div>
        </div>

        <Navbar />
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-12 space-y-8">
        {/* Description Card */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl text-gray-900 mb-4">Activity Description</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>{data.description}</p>
            <p>
              <strong>Due Date:</strong> {data.dueDate}
            </p>
          </div>
        </div>

        {/* PDF Viewers */}
        {data.pdfs.map((pdf, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl text-gray-900 mb-4">{pdf.label}</h3>
            <div
              className="bg-gray-100 rounded-lg overflow-hidden"
              style={{ height: "800px" }}
            >
              <iframe
                src={pdf.src}
                className="w-full h-full border-0"
                title={`${pdf.label} — PDF`}
              >
                <p className="p-4 text-gray-600">
                  Your browser does not support PDF viewing.{" "}
                  <a
                    href={pdf.src}
                    className="text-indigo-600 hover:underline ml-1"
                  >
                    Download the file here
                  </a>
                  .
                </p>
              </iframe>
            </div>
          </div>
        ))}

        {/* Videos — only rendered if the array has items */}
        {hasVideos && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-2 mb-6">
              <Video className="w-6 h-6 text-indigo-600" />
              <h3 className="text-xl text-gray-900">Videos</h3>
            </div>
            <div className="space-y-6">
              {data.videos!.map((video, index) => (
                <div key={index}>
                  <p className="text-sm text-gray-500 mb-2 font-medium">
                    {video.label}
                  </p>
                  {isYouTubeUrl(video.url) ? (
                    <div
                      className="rounded-lg overflow-hidden bg-black"
                      style={{ aspectRatio: "16/9" }}
                    >
                      <iframe
                        src={getYouTubeEmbedUrl(video.url)}
                        className="w-full h-full border-0"
                        title={video.label}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <video
                      controls
                      className="w-full rounded-lg bg-black"
                      style={{ maxHeight: "480px" }}
                    >
                      <source src={video.url} />
                      Your browser does not support the video tag.
                    </video>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Audios — only rendered if the array has items */}
        {hasAudios && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-2 mb-6">
              <Headphones className="w-6 h-6 text-indigo-600" />
              <h3 className="text-xl text-gray-900">Audio</h3>
            </div>
            <div className="space-y-4">
              {data.audios!.map((audio, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-3 font-medium">
                    {audio.label}
                  </p>
                  <audio controls className="w-full">
                    <source src={audio.url} />
                    <a href={audio.url} className="text-indigo-600 hover:underline">
                      Download here
                    </a>
                  </audio>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
