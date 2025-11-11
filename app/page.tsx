import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">Skillify</h1>
        <p className="text-xl text-gray-600 mb-8">Learning Management System</p>
        <Link 
          href="/dashboard"
          className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Dashboard ga o'tish
        </Link>
      </div>
    </div>
  );
}
