"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import Image from "next/image";

type Props = {
  children: ReactNode;
  // The wallpaper for the screen. If none, defaults to the home wallpaper.
  wallpaper?: "home" | "lock" | "white" | "black";
};

/**
 * Renders a faithful-feeling iPhone 15 Pro chassis with:
 * - rounded outer body (titanium-toned)
 * - inner display with rounded corners
 * - status bar (time + signal/wifi/battery)
 * - Dynamic Island
 *
 * On large screens it shows the full frame, centered.
 * On small screens it goes edge-to-edge so it actually feels native on a phone.
 */
export default function PhoneFrame({ children, wallpaper = "home" }: Props) {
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

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-mesh sm:p-6">
      {/* Outer phone body */}
      <div
        className="
          relative w-full h-[100dvh]
          sm:w-[390px] sm:h-[844px]
          sm:rounded-[55px]
          sm:border-[10px] sm:border-zinc-800
          sm:shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8),inset_0_0_0_2px_rgba(255,255,255,0.05)]
          overflow-hidden
          bg-black
        "
      >
        {/* Inner screen */}
        <div
          className={`relative w-full h-full ${wallpaperClass} overflow-hidden`}
        >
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
              {/* Noise texture — matches the old wallpaper-noise feel */}
              <div className="absolute inset-0 z-[2] pointer-events-none wallpaper-noise-layer" />
            </>
          )}
          {/* Status bar — time pinned to left third, signals to right third,
              middle third reserved for the dynamic island */}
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
                <path
                  d="M8 11 L 9.5 9.5 A 2 2 0 0 0 6.5 9.5 Z"
                  fill="white"
                />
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
    </div>
  );
}
