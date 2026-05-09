"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { profile } from "@/lib/data";

export default function LockScreen() {
  const router = useRouter();
  const [unlocking, setUnlocking] = useState(false);
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  const time = now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  const date = now.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  function unlock() {
    if (unlocking) return;
    setUnlocking(true);
    // Quick lift animation, then route to home
    setTimeout(() => router.push("/home"), 400);
  }

  return (
    <button
      onClick={unlock}
      className={`
        absolute inset-0 z-10 flex flex-col items-center justify-between
        pt-20 pb-8 text-white
        transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]
        ${unlocking ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"}
      `}
      aria-label="Tap to unlock"
    >
      {/* Time + date */}
      <div className="flex flex-col items-center gap-1 mt-6">
        <div className="text-sm font-medium opacity-90">{date}</div>
        <div
          className="text-[96px] leading-none font-extralight tracking-tight"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {time.replace(/\s?[AP]M$/i, "")}
        </div>
      </div>

      {/* Bottom: name + hint */}
      <div className="flex flex-col items-center gap-3">
        <div className="text-xl font-medium">{profile.fullName}</div>
        <div className="text-xs opacity-70">{profile.tagline}</div>
        <div className="mt-6 flex items-center gap-2 text-xs opacity-60">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 2 C 9 2 7 4 7 7 V 10 H 6 C 5 10 4 11 4 12 V 20 C 4 21 5 22 6 22 H 18 C 19 22 20 21 20 20 V 12 C 20 11 19 10 18 10 H 17 V 7 C 17 4 15 2 12 2 Z M 12 4 C 13.7 4 15 5.3 15 7 V 10 H 9 V 7 C 9 5.3 10.3 4 12 4 Z" />
          </svg>
          <span>Tap to unlock</span>
        </div>
      </div>
    </button>
  );
}
