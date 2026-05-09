"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Image from "next/image";

type Props = {
  children: ReactNode;
  wallpaper?: "home" | "lock" | "white" | "black";
  // "standalone" (default): full-screen centered wrapper with bg-mesh.
  // "embedded": just the phone body, sized to fit inside a parent layout.
  mode?: "standalone" | "embedded";
};

export default function PhoneFrame({
  children,
  wallpaper = "home",
  mode = "standalone",
}: Props) {
  const [time, setTime] = useState<string>("");
  const [lockSrc, setLockSrc] = useState("/wallpapers/lock.jpg");

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const h = d.getHours();
      const m = d.getMinutes();
      const hh = h === 0 ? 12 : h > 12 ? h - 12 : h;
      setTime(`${hh}:${m.toString().padStart(2, "0")}`);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const isPhotoWallpaper = wallpaper === "home" || wallpaper === "lock";
  const wallpaperClass = isPhotoWallpaper
    ? ""
    : wallpaper === "white"
      ? "bg-white"
      : "bg-black";

  const phoneBody = (
    <div
      className={`
        relative overflow-hidden bg-black
        ${
          mode === "embedded"
            ? `w-[290px] h-[626px] md:w-[390px] md:h-[844px]
               rounded-[45px] md:rounded-[55px]
               border-[8px] md:border-[10px] border-zinc-800
               shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8),inset_0_0_0_2px_rgba(255,255,255,0.05)]`
            : `w-full h-[100dvh]
               sm:w-[390px] sm:h-[844px]
               sm:rounded-[55px]
               sm:border-[10px] sm:border-zinc-800
               sm:shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8),inset_0_0_0_2px_rgba(255,255,255,0.05)]`
        }
      `}
    >
      {/* Inner screen */}
      <div className={`relative w-full h-full ${wallpaperClass} overflow-hidden`}>
        {isPhotoWallpaper && (
          <>
            <Image
              src={wallpaper === "lock" ? lockSrc : "/wallpapers/home.jpg"}
              alt=""
              fill
              className="object-cover"
              priority
              onError={() => setLockSrc("/wallpapers/home.jpg")}
            />
            {/* Readability overlay so white status bar text stays legible */}
            <div className="absolute inset-0 z-[1] bg-black/30" />
            {/* Noise texture */}
            <div className="absolute inset-0 z-[2] pointer-events-none wallpaper-noise-layer" />
          </>
        )}

        {/* Status bar */}
        <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between px-7 pt-3.5 text-white text-[15px] font-semibold tabular-nums select-none">
          <span className="w-16">{time}</span>
          <span className="flex items-center gap-1.5">
            {/* Signal bars */}
            <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden>
              <rect x="0" y="8" width="3" height="4" rx="0.5" fill="white" />
              <rect x="5" y="5" width="3" height="7" rx="0.5" fill="white" />
              <rect x="10" y="2" width="3" height="10" rx="0.5" fill="white" />
              <rect x="15" y="0" width="3" height="12" rx="0.5" fill="white" />
            </svg>
            {/* Wifi */}
            <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden>
              <path d="M8 11 L 9.5 9.5 A 2 2 0 0 0 6.5 9.5 Z" fill="white" />
              <path
                d="M3 6.5 A 7 7 0 0 1 13 6.5"
                fill="none"
                stroke="white"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M5 8.5 A 4.2 4.2 0 0 1 11 8.5"
                fill="none"
                stroke="white"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            {/* Battery */}
            <svg width="26" height="12" viewBox="0 0 26 12" aria-hidden>
              <rect
                x="0.5"
                y="0.5"
                width="22"
                height="11"
                rx="3"
                fill="none"
                stroke="white"
                strokeOpacity="0.5"
              />
              <rect x="2" y="2" width="18" height="8" rx="1.5" fill="white" />
              <rect
                x="23.5"
                y="3.5"
                width="2"
                height="5"
                rx="0.5"
                fill="white"
                opacity="0.5"
              />
            </svg>
          </span>
        </div>

        {/* Dynamic Island */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-40 dynamic-island h-[34px] w-[120px]" />

        {/* Page content */}
        <div className="relative z-10 w-full h-full">{children}</div>
      </div>
    </div>
  );

  if (mode === "embedded") return phoneBody;

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-mesh sm:p-6">
      {phoneBody}
    </div>
  );
}
