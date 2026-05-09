import AppPage from "@/components/AppPage";
import PhoneFrame from "@/components/PhoneFrame";
import { notes } from "@/lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) notFound();

  return (
    <PhoneFrame wallpaper="white">
      <AppPage title={note.title} eyebrow={note.date} tone="yellow">
        <article className="px-5 mt-1 space-y-4 text-[15px] leading-relaxed">
          {note.body.split("\n\n").map((para, i) => (
            <p key={i} className="text-zinc-800">
              {para}
            </p>
          ))}
        </article>
      </AppPage>
    </PhoneFrame>
  );
}
