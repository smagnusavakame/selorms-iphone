"use client";

import Link from "next/link";
import Image from "next/image";
import { apps, profile, featuredPhoto } from "@/lib/data";
import { glyphFor } from "./AppGlyphs";

export default function HomeScreen() {
  return (
    <div className="relative w-full h-full pt-14 pb-28 px-4 flex flex-col">
      {/* Photo widget — large square that anchors the home screen.
          Acts like a real iOS Photos widget. */}
      <Link
        href="/photos"
        className="block mx-2 mt-2 mb-5 rounded-[22px] overflow-hidden shadow-lg active:scale-[0.98] transition relative aspect-[2/1]"
      >
        {featuredPhoto.src ? (
          <Image
            src={featuredPhoto.src}
            alt={featuredPhoto.caption}
            fill
            className="object-cover"
            sizes="380px"
          />
        ) : (
          <div className={`absolute inset-0 ${featuredPhoto.fallbackGradient}`}>
            {/* Decorative geometry on top of the gradient so it feels like a photo */}
            <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/20 blur-2xl" />
            <div className="absolute bottom-4 -left-6 w-28 h-28 rounded-full bg-amber-200/40 blur-xl" />
          </div>
        )}
        {/* Caption pill — bottom-left, like the iOS widget */}
        <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between">
          <div className="bg-black/40 backdrop-blur-md rounded-full px-2.5 py-1 text-[10.5px] text-white font-medium max-w-[80%] truncate">
            {featuredPhoto.caption}
          </div>
          <div className="bg-black/40 backdrop-blur-md rounded-full w-6 h-6 flex items-center justify-center">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="white" aria-hidden>
              <path d="M9 5l7 7-7 7" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
          </div>
        </div>
        {/* "PHOTOS" label like real widget */}
        <div className="absolute top-2 left-2 text-[10px] font-bold tracking-wider text-white/90 uppercase drop-shadow">
          Photos · Featured
        </div>
      </Link>

      {/* App grid: 3 columns, 8 apps now (Photos + Notes + Contacts + Projects + Experience + Awards + Music + Find Me) */}
      <div className="grid grid-cols-3 gap-x-4 gap-y-5 px-2">
        {apps.map((app, i) => (
          <Link
            key={app.id}
            href={app.href}
            className="flex flex-col items-center gap-1.5 group animate-icon-pop"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <div
              className={`
                w-[64px] h-[64px] ${app.bg}
                rounded-[18px]
                shadow-[0_4px_12px_-2px_rgba(0,0,0,0.35)]
                flex items-center justify-center
                transition-transform duration-150
                active:scale-90 group-hover:scale-105
                ring-1 ring-white/10
              `}
            >
              <div className="w-[54px] h-[54px]">
                {glyphFor(app.glyph, "w-full h-full")}
              </div>
            </div>
            <div className="text-[12px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
              {app.name}
            </div>
          </Link>
        ))}
      </div>

      {/* Dock — frosted bar with proper-looking social icons (not letter buttons) */}
      <div className="absolute bottom-3 inset-x-3 ios-blur rounded-[28px] px-4 py-3 flex items-center justify-around">
        <DockIcon
          href={profile.socials.linkedin}
          label="LinkedIn"
          bg="bg-[#0A66C2]"
        >
          {/* "in" letterform, properly weighted */}
          <span className="text-white text-[20px] font-black leading-none tracking-tight" style={{ fontFamily: "system-ui" }}>
            in
          </span>
        </DockIcon>
        <DockIcon
          href={profile.socials.github}
          label="GitHub"
          bg="bg-[#1A1A1A]"
        >
          {/* GitHub octocat silhouette */}
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="white" aria-hidden>
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.27-.01-.99-.02-1.95-3.2.69-3.87-1.54-3.87-1.54-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.24 3.34.95.1-.74.4-1.24.73-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18.91-.25 1.89-.38 2.86-.38.97 0 1.95.13 2.86.38 2.18-1.49 3.14-1.18 3.14-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z" />
          </svg>
        </DockIcon>
        <DockIcon
          href={profile.socials.instagram}
          label="Instagram"
          bg="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600"
        >
          {/* Camera silhouette */}
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="white" strokeWidth="2" aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1.2" fill="white" stroke="none" />
          </svg>
        </DockIcon>
        <DockIcon
          href={profile.socials.x}
          label="X"
          bg="bg-black"
        >
          {/* X glyph */}
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white" aria-hidden>
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </DockIcon>
      </div>

      {/* Home indicator */}
      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[120px] h-[5px] rounded-full bg-white/80" />
    </div>
  );
}

function DockIcon({
  href,
  label,
  bg,
  children,
}: {
  href: string;
  label: string;
  bg: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={`w-12 h-12 rounded-[14px] ${bg} flex items-center justify-center shadow-md transition-transform active:scale-90 hover:scale-105 ring-1 ring-white/10`}
    >
      {children}
    </a>
  );
}
