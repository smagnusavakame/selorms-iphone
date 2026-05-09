import Link from "next/link";
import LockScreen from "@/components/LockScreen";
import PhoneFrame from "@/components/PhoneFrame";
import Reveal from "@/components/Reveal";
import { profile, projects, now } from "@/lib/data";

export default function Page() {
  return (
    <main className="bg-[#0A0A0B] text-[#F5F5F5] selection:bg-[#8C1515]/40">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-screen">

        {/* Phone — top on mobile, sticky right column on desktop */}
        <div className="order-1 md:order-2 flex items-center justify-center py-16 md:py-0 md:sticky md:top-0 md:h-screen">
          <PhoneFrame wallpaper="lock" mode="embedded">
            <LockScreen />
          </PhoneFrame>
        </div>

        {/* Text — below phone on mobile, left column on desktop */}
        <div className="order-2 md:order-1 flex flex-col justify-center px-8 sm:px-12 md:px-16 lg:px-24 pb-24 md:min-h-screen">
          <Reveal>
            <span className="block text-[11px] font-bold tracking-[0.25em] uppercase text-[#8C1515] mb-8">
              Portfolio · 2026
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="font-black leading-[0.88] tracking-[-0.03em] uppercase text-[#F5F5F5] mb-8 text-[52px] sm:text-[68px] md:text-[80px] lg:text-[100px]">
              SELORM<br />
              MAGNUS-<br />
              AVAKAME
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="text-[15px] md:text-[17px] text-[#F5F5F5]/60 leading-[1.75] mb-8 max-w-sm">
              Stanford CS · Symbolic Systems.<br />
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] font-medium tracking-wide text-[#F5F5F5]/40 mb-12">
              <span>Leland Scholar</span>
              <span className="text-[#8C1515]">·</span>
              <span>Cardinal Quarter &apos;26</span>
              <span className="text-[#8C1515]">·</span>
              <span>Class of 2028</span>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#F5F5F5]/25">
              ↓ tap the phone to explore
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────── */}
      <section className="px-8 sm:px-12 md:px-16 lg:px-24 py-28 md:py-40 border-t border-white/5">
        <Reveal>
          <div className="flex items-baseline gap-5 mb-14">
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8C1515] shrink-0">
              01 / About
            </span>
            <h2 className="text-[34px] md:text-[48px] font-black tracking-tight leading-none text-[#F5F5F5]">
              About
            </h2>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="border-l-2 border-[#8C1515]/30 pl-8 max-w-[600px]">
            {profile.bio.split("\n\n").map((para, i) => (
              <p
                key={i}
                className="text-[16px] md:text-[18px] text-[#F5F5F5]/65 leading-[1.8] mb-7 last:mb-0"
              >
                {para}
              </p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── SELECTED WORK ────────────────────────────────── */}
      <section className="px-8 sm:px-12 md:px-16 lg:px-24 py-28 md:py-40 border-t border-white/5">
        <Reveal>
          <div className="flex items-baseline gap-5 mb-16">
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8C1515] shrink-0">
              02 / Work
            </span>
            <h2 className="text-[34px] md:text-[48px] font-black tracking-tight leading-none text-[#F5F5F5]">
              Selected Work
            </h2>
          </div>
        </Reveal>

        <div>
          {projects.slice(0, 3).map((project, i) => (
            <Reveal key={project.title} delay={i * 80}>
              <div className="group py-10 border-t border-white/[0.06] last:border-b last:border-white/[0.06]">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <h3 className="text-[22px] md:text-[28px] font-bold tracking-tight text-[#F5F5F5] group-hover:text-[#8C1515] transition-colors duration-200">
                    {project.title}
                  </h3>
                  <div className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F5F5F5]/35 sm:text-right shrink-0 pt-1">
                    {project.role}
                    <br className="hidden sm:block" />
                    <span className="sm:hidden"> · </span>
                    {project.period}
                  </div>
                </div>
                <p className="text-[15px] text-[#F5F5F5]/55 leading-[1.7] mb-5 max-w-2xl">
                  {project.blurb}
                </p>
                {project.stack && (
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-3 py-1 rounded-full border border-white/10 text-[#F5F5F5]/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={240}>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 mt-14 text-[13px] font-medium tracking-wider text-[#F5F5F5]/40 hover:text-[#8C1515] transition-colors duration-200"
          >
            See all projects <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </section>

      {/* ── NOW ──────────────────────────────────────────── */}
      <section className="px-8 sm:px-12 md:px-16 lg:px-24 py-28 md:py-40 border-t border-white/5">
        <Reveal>
          <div className="flex items-baseline gap-5 mb-16">
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#8C1515] shrink-0">
              03 / Now
            </span>
            <h2 className="text-[34px] md:text-[48px] font-black tracking-tight leading-none text-[#F5F5F5]">
              Now
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {[
            { label: "Building", value: now.building },
            { label: "Reading", value: now.reading },
            { label: "Listening to", value: now.listening },
          ].map(({ label, value }, i) => (
            <Reveal key={label} delay={i * 100}>
              <div className="border-l-2 border-[#8C1515]/40 pl-6">
                <div className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#8C1515] mb-3">
                  {label}
                </div>
                <p className="text-[15px] text-[#F5F5F5]/65 leading-[1.75]">
                  {value}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer className="px-8 sm:px-12 md:px-16 lg:px-24 py-20 md:py-28 border-t border-white/5">
        <Reveal>
          <a
            href={`mailto:${profile.email}`}
            className="block text-[26px] sm:text-[36px] md:text-[48px] font-black tracking-tight leading-none text-[#F5F5F5]/25 hover:text-[#F5F5F5] transition-colors duration-300 mb-14"
          >
            {profile.email}
          </a>
        </Reveal>

        <Reveal delay={100}>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-14">
            {[
              { label: "LinkedIn", href: profile.socials.linkedin },
              { label: "GitHub", href: profile.socials.github },
              { label: "Instagram", href: profile.socials.instagram },
              { label: "X", href: profile.socials.x },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] font-medium tracking-wider text-[#F5F5F5]/35 hover:text-[#8C1515] transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="text-[11px] tracking-wider text-[#F5F5F5]/20">
            © 2026 Selorm Magnus-Avakame. Built with Next.js.
          </p>
        </Reveal>
      </footer>

    </main>
  );
}
