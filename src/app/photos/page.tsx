import AppPage from "@/components/AppPage";
import PhoneFrame from "@/components/PhoneFrame";

// Placeholder photo grid — gradient tiles you'll swap for real images later.
const tiles = [
  { h: 160, c: "from-rose-300 to-amber-300", label: "Stanford, fall 2025" },
  { h: 200, c: "from-emerald-300 to-teal-400", label: "Lake Lag" },
  { h: 140, c: "from-sky-300 to-indigo-400", label: "Ujamaa" },
  { h: 180, c: "from-amber-300 to-pink-400", label: "Accra" },
  { h: 220, c: "from-violet-300 to-fuchsia-400", label: "Yale, YAIS IV" },
  { h: 160, c: "from-zinc-300 to-zinc-500", label: "Memorial Court" },
  { h: 180, c: "from-orange-300 to-rose-400", label: "Football night" },
  { h: 200, c: "from-cyan-300 to-blue-500", label: "Pool day · finally" },
];

export default function Page() {
  return (
    <PhoneFrame wallpaper="white">
      <AppPage title="Photos" eyebrow="Library" tone="dark">
        <div className="px-3 grid grid-cols-2 gap-2 mt-2">
          {tiles.map((t, i) => (
            <div
              key={i}
              className={`rounded-xl bg-gradient-to-br ${t.c} relative overflow-hidden`}
              style={{ height: t.h }}
            >
              <div className="absolute bottom-1.5 left-2 right-2 text-[11px] text-white/90 font-medium drop-shadow line-clamp-1">
                {t.label}
              </div>
            </div>
          ))}
        </div>
        <p className="px-5 mt-6 text-xs opacity-50">
          Replace these tiles with real photos by swapping the array in{" "}
          <code>src/app/photos/page.tsx</code> for an{" "}
          <code>&lt;Image&gt;</code> grid.
        </p>
      </AppPage>
    </PhoneFrame>
  );
}
