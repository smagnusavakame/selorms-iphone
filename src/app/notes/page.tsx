import AppPage from "@/components/AppPage";
import PhoneFrame from "@/components/PhoneFrame";
import Link from "next/link";
import { notes } from "@/lib/data";

export default function Page() {
  return (
    <PhoneFrame wallpaper="white">
      <AppPage title="Notes" eyebrow={`${notes.length} notes`} tone="yellow">
        <div className="px-4 mt-2 space-y-2">
          {notes.map((note) => (
            <Link
              key={note.slug}
              href={`/notes/${note.slug}`}
              className="block bg-white rounded-2xl p-4 shadow-sm active:scale-[0.99] transition"
            >
              <div className="font-semibold text-[15px] line-clamp-1">
                {note.title}
              </div>
              <div className="flex items-center gap-2 mt-0.5 text-[12px] opacity-60">
                <span>{note.date}</span>
                <span>·</span>
                <span className="line-clamp-1">{note.preview}</span>
              </div>
            </Link>
          ))}
        </div>
      </AppPage>
    </PhoneFrame>
  );
}
