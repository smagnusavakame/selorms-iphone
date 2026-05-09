import AppPage from "@/components/AppPage";
import PhoneFrame from "@/components/PhoneFrame";
import { projects } from "@/lib/data";

export default function Page() {
  return (
    <PhoneFrame wallpaper="white">
      <AppPage title="Projects" eyebrow={`${projects.length} things I've built`} tone="white">
        <div className="px-4 space-y-3 mt-2">
          {projects.map((p, i) => (
            <article
              key={i}
              className="bg-[#F2F2F7] rounded-2xl p-4 shadow-sm"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-semibold text-[16px] leading-tight">
                  {p.title}
                </h3>
                <span className="text-[11px] opacity-60 whitespace-nowrap">
                  {p.period}
                </span>
              </div>
              <div className="text-[12px] opacity-70 mt-0.5">{p.role}</div>
              <p className="text-[13.5px] leading-snug mt-2 text-zinc-700">
                {p.blurb}
              </p>
              {p.stack && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="text-[10.5px] uppercase tracking-wider px-2 py-0.5 bg-white rounded-full text-ios-blue font-semibold"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </AppPage>
    </PhoneFrame>
  );
}
