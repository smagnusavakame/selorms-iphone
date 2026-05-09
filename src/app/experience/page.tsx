import AppPage from "@/components/AppPage";
import PhoneFrame from "@/components/PhoneFrame";
import { experiences } from "@/lib/data";

export default function Page() {
  return (
    <PhoneFrame wallpaper="white">
      <AppPage title="Experience" eyebrow="Where I've shown up" tone="white">
        <div className="px-5 mt-2">
          <ol className="relative border-l-2 border-zinc-200 pl-5 space-y-6">
            {experiences.map((e, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full bg-ios-blue ring-4 ring-white" />
                <div className="text-[11px] uppercase tracking-wider opacity-60 font-medium">
                  {e.period}
                </div>
                <h3 className="font-semibold text-[16px] mt-0.5 leading-tight">
                  {e.role}
                </h3>
                <div className="text-[13px] text-ios-blue font-medium">
                  {e.org}
                </div>
                <p className="text-[13.5px] leading-snug mt-2 text-zinc-700">
                  {e.blurb}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </AppPage>
    </PhoneFrame>
  );
}
