import Link from "next/link";
import { ArrowRight, LayoutDashboard, FileText, Settings, User } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-8 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center text-center max-w-2xl">
        <h1 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Welcome to EKT App
        </h1>
        <p className="text-lg text-gray-400">
          Your modern platform for design and administration. Manage everything from one place.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg mt-8">
          <Link href="/admin" className="group relative flex flex-col items-center p-6 bg-[#1e293b] rounded-xl border border-gray-700 hover:border-blue-500 transition-all hover:scale-105">
            <Settings className="w-8 h-8 text-blue-400 mb-3" />
            <h3 className="font-bold text-white">Admin Panel</h3>
            <p className="text-sm text-gray-400 mt-1">Manage users & settings</p>
            <div className="absolute inset-0 bg-blue-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Link>

          <Link href="/pendaftaran" className="group relative flex flex-col items-center p-6 bg-[#1e293b] rounded-xl border border-gray-700 hover:border-purple-500 transition-all hover:scale-105">
            <FileText className="w-8 h-8 text-purple-400 mb-3" />
            <h3 className="font-bold text-white">Form Pendaftaran</h3>
            <p className="text-sm text-gray-400 mt-1">Isi formulir pendaftaran EKT</p>
            <div className="absolute inset-0 bg-purple-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </Link>
        </div>

        <div className="flex gap-4 items-center flex-col sm:flex-row mt-8">
          <Link
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-blue-600 text-white gap-2 hover:bg-blue-700 text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
            href="/admin"
          >
            <LayoutDashboard size={20} />
            Go to Admin Dashboard
          </Link>
          <a
            className="rounded-full border border-solid border-gray-700 transition-colors flex items-center justify-center hover:bg-[#334155] hover:border-gray-600 text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:min-w-44"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read our docs
            <ArrowRight size={16} className="ml-2" />
          </a>
        </div>
      </main>
    </div>
  );
}
