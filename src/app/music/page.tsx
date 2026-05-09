import AppPage from "@/components/AppPage";
import PhoneFrame from "@/components/PhoneFrame";
import { musicData } from "@/lib/data";

export default function Page() {
  const { nowPlaying, recent, playlists, vibe } = musicData;

  return (
    <PhoneFrame wallpaper="white">
      <AppPage title="Music" eyebrow={vibe} tone="dark">
        {/* Now playing — big "card" */}
        <div className="px-4 mt-2">
          <div
            className="rounded-2xl p-4 flex items-center gap-3 shadow-lg"
            style={{ background: nowPlaying.color }}
          >
            <div
              className="w-16 h-16 rounded-lg shadow-md flex items-center justify-center text-white font-bold text-2xl shrink-0"
              style={{ background: `${nowPlaying.color}DD` }}
            >
              {nowPlaying.title.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[10.5px] uppercase tracking-wider opacity-70 font-semibold">
                Now Playing
              </div>
              <div className="text-[16px] font-semibold leading-tight truncate">
                {nowPlaying.title}
              </div>
              <div className="text-[13px] opacity-80 truncate">
                {nowPlaying.artist}
              </div>
            </div>
            <button className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center" aria-label="Play">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Playlists */}
        <div className="px-4 mt-6">
          <div className="text-[12px] uppercase tracking-wider opacity-50 font-medium mb-2">
            Playlists
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {playlists.map((p, i) => (
              <div
                key={i}
                className="rounded-xl p-3 aspect-square flex flex-col justify-between"
                style={{ background: p.color }}
              >
                <div className="w-7 h-7 rounded-md bg-white/15" />
                <div>
                  <div className="text-[13.5px] font-semibold leading-tight">
                    {p.name}
                  </div>
                  <div className="text-[11px] opacity-70 mt-0.5">
                    {p.count} songs
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Played */}
        <div className="px-4 mt-6 mb-4">
          <div className="text-[12px] uppercase tracking-wider opacity-50 font-medium mb-2">
            Recently Played
          </div>
          <div className="space-y-1.5">
            {recent.map((t, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-2 py-2 rounded-lg"
              >
                <div
                  className="w-10 h-10 rounded-md shrink-0"
                  style={{ background: t.color }}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-[14.5px] font-medium leading-tight truncate">
                    {t.title}
                  </div>
                  <div className="text-[12px] opacity-60 truncate">
                    {t.artist}
                  </div>
                </div>
                <button className="opacity-50" aria-label="More">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white" aria-hidden>
                    <circle cx="5" cy="12" r="2" />
                    <circle cx="12" cy="12" r="2" />
                    <circle cx="19" cy="12" r="2" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </AppPage>
    </PhoneFrame>
  );
}
