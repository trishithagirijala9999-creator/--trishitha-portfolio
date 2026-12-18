import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
      <div className="p-4 rounded-2xl bg-[#F0EEFF] border border-[#6652D9]/20 text-[#6652D9] mb-6 shadow-subtle">
        <Compass className="w-10 h-10" />
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold text-[#17172A] mb-2 tracking-tight">
        404 — Page Not Found
      </h2>
      <p className="text-sm text-[#68687C] max-w-md mb-8">
        The page you are looking for does not exist or has been relocated.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-[#6652D9] text-white text-sm font-medium hover:bg-[#5742C7] transition-all shadow-sm"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Return Home
      </Link>
    </div>
  );
}
