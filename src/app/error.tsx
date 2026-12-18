"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Runtime error caught:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
      <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-600 mb-6 shadow-subtle">
        <AlertCircle className="w-10 h-10" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold text-[#17172A] mb-2 tracking-tight">
        Something Went Wrong
      </h2>
      <p className="text-sm text-[#68687C] max-w-md mb-8">
        {error.message || "An unexpected error occurred while loading this section."}
      </p>
      <Button variant="primary" size="md" onClick={() => reset()}>
        <RefreshCw className="w-4 h-4 mr-2" />
        Try Again
      </Button>
    </div>
  );
}
