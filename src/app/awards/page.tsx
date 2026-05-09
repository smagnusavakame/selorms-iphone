import AppPage from "@/components/AppPage";
import PhoneFrame from "@/components/PhoneFrame";
import { awards } from "@/lib/data";

export default function Page() {
  return (
    <PhoneFrame wallpaper="white">
      <AppPage title="Awards" eyebrow="Recognition" tone="white">
        <div className="px-4 space-y-3 mt-2">
          {awards.map((a, i) => (
            <article
              key={i}
              className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center text-white shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M5 4h14v3a5 5 0 0 1-5 5h-.5l1 4H16a1 1 0 0 1 1 1v2H7v-2a1 1 0 0 1 1-1h1.5l1-4H10a5 5 0 0 1-5-5V4zm2 2v1a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3V6H7z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[15.5px] leading-tight">
                    {a.title}
                  </h3>
                  <div className="text-[12.5px] text-amber-700 font-medium">
                    {a.org} · {a.year}
                  </div>
                  {a.blurb && (
                    <p className="text-[13px] leading-snug mt-1.5 text-zinc-700">
                      {a.blurb}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </AppPage>
    </PhoneFrame>
  );
}
