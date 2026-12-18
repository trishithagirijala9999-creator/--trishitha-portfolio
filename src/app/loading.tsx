import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white border border-[#E8E8F0] shadow-card">
        <Loader2 className="w-6 h-6 text-[#6652D9] animate-spin" />
      </div>
      <div className="text-xs font-medium tracking-wider text-[#68687C] uppercase">
        Loading...
      </div>
    </div>
  );
}
