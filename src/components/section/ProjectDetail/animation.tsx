"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

export function BackButton() {
  const router = useRouter();
  
  return (
    <button 
      onClick={() => router.back()}
      className="flex items-center gap-2 px-6 py-3 bg-black/5 rounded-full hover:bg-black/10 transition-all group mb-16 w-fit shadow-sm"
    >
      <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
      <span className="font-bold text-sm">Back</span>
    </button>
  );
}
