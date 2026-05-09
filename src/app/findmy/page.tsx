import AppPage from "@/components/AppPage";
import PhoneFrame from "@/components/PhoneFrame";
import { findMeData } from "@/lib/data";

export default function Page() {
  const { current, pins } = findMeData;

  return (
    <PhoneFrame wallpaper="white">
      <AppPage title="Find Me" eyebrow="Where I am" tone="dark">
        {/* Current location card — big map preview */}
        <div className="px-4 mt-2">
          <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-[4/3] bg-gradient-to-br from-emerald-900 via-zinc-800 to-zinc-900">
            {/* Stylized abstract map: criss-crossing roads + green parks */}
            <div className="absolute inset-0">
              <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden>
                {/* Park blob */}
                <ellipse cx="120" cy="80" rx="60" ry="40" fill="#1F4E2D" opacity="0.6" />
                <ellipse cx="320" cy="220" rx="70" ry="45" fill="#1F4E2D" opacity="0.5" />
                {/* Roads */}
                <line x1="0" y1="150" x2="400" y2="120" stroke="#52525B" strokeWidth="3" />
                <line x1="0" y1="200" x2="400" y2="220" stroke="#52525B" strokeWidth="3" />
                <line x1="80" y1="0" x2="100" y2="300" stroke="#52525B" strokeWidth="3" />
                <line x1="240" y1="0" x2="260" y2="300" stroke="#52525B" strokeWidth="3" />
                <line x1="0" y1="60" x2="400" y2="40" stroke="#3F3F46" strokeWidth="2" />
                <line x1="0" y1="260" x2="400" y2="280" stroke="#3F3F46" strokeWidth="2" />
                {/* Lake (Lag) */}
                <path d="M 290 70 Q 320 60, 340 80 T 360 110 Q 350 140, 320 130 Q 295 120, 290 70 Z" fill="#1E3A8A" opacity="0.7" />
              </svg>
            </div>

            {/* Pin marker — animated radar */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="absolute inset-0 rounded-full bg-[#8C1515]/50 animate-ping" style={{ width: 28, height: 28, marginLeft: -14, marginTop: -14 }} />
              <div className="relative w-7 h-7 rounded-full bg-[#8C1515] ring-4 ring-white shadow-lg" />
            </div>

            {/* Location label — bottom-left */}
            <div className="absolute bottom-3 left-3 right-3">
              <div className="bg-black/50 backdrop-blur-md rounded-xl px-3 py-2">
                <div className="text-[11px] uppercase tracking-wider opacity-70 font-semibold">
                  Currently
                </div>
                <div className="text-[15px] font-semibold leading-tight">
                  {current.label}
                </div>
                <div className="text-[12px] opacity-70 truncate">
                  {current.sub}
                </div>
              </div>
            </div>
          </div>

          <div className="text-[11px] opacity-40 font-mono mt-2 text-center">
            {current.coords}
          </div>
        </div>

        {/* Other pins — cities I'm tied to */}
        <div className="px-4 mt-6 mb-4">
          <div className="text-[12px] uppercase tracking-wider opacity-50 font-medium mb-2">
            Places I&apos;m From / Going / Returning To
          </div>
          <div className="space-y-2">
            {pins.map((p, i) => (
              <div
                key={i}
                className="bg-zinc-900 rounded-xl p-3.5 flex items-center gap-3 shadow"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 ring-2 ring-white/10"
                  style={{ background: p.color }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden>
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] font-semibold leading-tight">
                    {p.name}
                  </div>
                  <div className="text-[12px] opacity-60">{p.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AppPage>
    </PhoneFrame>
  );
}
