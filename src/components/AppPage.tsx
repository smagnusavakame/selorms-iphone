"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  title: string;
  // Optional eyebrow text above the title (e.g. "All Notes", "47 items")
  eyebrow?: string;
  // Background tone of the app body. Different apps have different vibes.
  tone?: "white" | "dark" | "yellow" | "gray";
  children: ReactNode;
};

export default function AppPage({
  title,
  eyebrow,
  tone = "white",
  children,
}: Props) {
  const bg =
    tone === "dark"
      ? "bg-zinc-950 text-white"
      : tone === "yellow"
        ? "bg-[#FFFBEA] text-zinc-900"
        : tone === "gray"
          ? "bg-[#F2F2F7] text-zinc-900"
          : "bg-white text-zinc-900";

  return (
    <div
      className={`relative w-full h-full ${bg} flex flex-col page-zoom-in`}
      style={{ paddingTop: 50 }}
    >
      {/* Header: back chevron + eyebrow + big title */}
      <div className="px-5 pt-2 pb-3">
        <Link
          href="/home"
          className="inline-flex items-center gap-1 text-ios-blue font-medium text-[15px] py-1 -ml-1"
        >
          <svg
            width="11"
            height="18"
            viewBox="0 0 11 18"
            fill="none"
            aria-hidden
          >
            <path
              d="M9.5 1 L 1.5 9 L 9.5 17"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Home</span>
        </Link>
        {eyebrow && (
          <div className="mt-2 text-[12px] uppercase tracking-wider opacity-50 font-medium">
            {eyebrow}
          </div>
        )}
        <h1 className="text-[34px] font-bold tracking-tight leading-tight mt-1">
          {title}
        </h1>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-12">
        {children}
      </div>

      {/* Home indicator */}
      <div
        className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[120px] h-[5px] rounded-full ${
          tone === "dark" ? "bg-white/80" : "bg-black/70"
        }`}
      />
    </div>
  );
}
