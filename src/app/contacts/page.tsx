import AppPage from "@/components/AppPage";
import PhoneFrame from "@/components/PhoneFrame";
import { profile } from "@/lib/data";

export default function Page() {
  return (
    <PhoneFrame wallpaper="white">
      <AppPage title="Contacts" tone="gray">
        <div className="flex flex-col items-center px-6 mt-2">
          {/* Avatar — initials in a circle */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-rose-400 via-amber-400 to-emerald-400 flex items-center justify-center text-white text-3xl font-semibold shadow-lg">
            SM
          </div>
          <div className="mt-3 text-2xl font-semibold tracking-tight text-center">
            {profile.fullName}
          </div>
          <div className="text-sm opacity-60 mt-0.5">{profile.tagline}</div>

          {/* Action row */}
          <div className="mt-5 grid grid-cols-3 gap-2 w-full">
            <ActionPill
              label="email"
              href={`mailto:${profile.email}`}
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden>
                  <path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm0 2v.5l8 5 8-5V8H4zm0 2.5V16h16v-5.5l-8 5-8-5z" />
                </svg>
              }
            />
            <ActionPill
              label="copy"
              href={`mailto:${profile.email}`}
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden>
                  <rect x="6" y="2" width="14" height="18" rx="2" />
                  <rect x="2" y="6" width="14" height="16" rx="2" opacity="0.6" />
                </svg>
              }
            />
            <ActionPill
              label="message"
              href={`mailto:${profile.email}`}
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden>
                  <path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                </svg>
              }
            />
          </div>
        </div>

        {/* Sections — iOS uses rounded grouped lists */}
        <div className="mt-6 px-4 space-y-5">
          <Section title="Personal Info">
            <Row label="Email" value={profile.email} />
            <Row label="Personal email" value={profile.emailPersonal} />
            <Row label="Home" value={profile.home} />
            <Row label="Pronouns" value={profile.pronouns} />
          </Section>

          <Section title="Education">
            <Row label="School" value={profile.school} />
            <Row label="Year" value={profile.classOf} />
            <Row label="Major" value={profile.major} />
            <Row label="Minors" value={profile.minors} />
            <Row label="House" value={profile.dorm} />
          </Section>

          <Section title="Socials">
            <LinkRow label="LinkedIn" href={profile.socials.linkedin} />
            <LinkRow label="GitHub" href={profile.socials.github} />
            <LinkRow label="Instagram" href={profile.socials.instagram} />
            <LinkRow label="X" href={profile.socials.x} />
          </Section>
        </div>
      </AppPage>
    </PhoneFrame>
  );
}

function ActionPill({
  label,
  href,
  icon,
}: {
  label: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-white shadow-sm active:scale-95 transition"
    >
      <div className="w-9 h-9 rounded-full bg-ios-blue flex items-center justify-center">
        {icon}
      </div>
      <span className="text-[11px] text-ios-blue font-medium">{label}</span>
    </a>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wider opacity-50 font-medium px-3 mb-1.5">
        {title}
      </div>
      <div className="bg-white rounded-2xl divide-y divide-zinc-200 overflow-hidden shadow-sm">
        {children}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-4 py-2.5 flex flex-col">
      <span className="text-[12px] opacity-60">{label}</span>
      <span className="text-[15px]">{value}</span>
    </div>
  );
}

function LinkRow({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="px-4 py-2.5 flex flex-col active:bg-zinc-50"
    >
      <span className="text-[12px] opacity-60">{label}</span>
      <span className="text-[15px] text-ios-blue truncate">{href}</span>
    </a>
  );
}
