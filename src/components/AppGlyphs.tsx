import type { ReactNode } from "react";

type Props = { className?: string };

export function PhotosGlyph({ className }: Props): ReactNode {
  // Six-petal flower, classic Photos vibe — drawn from scratch
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <radialGradient id="p1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD60A" />
          <stop offset="100%" stopColor="#FF9F0A" />
        </radialGradient>
      </defs>
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const colors = [
          "#FFD60A",
          "#FF9F0A",
          "#FF453A",
          "#BF5AF2",
          "#0A84FF",
          "#30D158",
        ];
        return (
          <ellipse
            key={i}
            cx="50"
            cy="30"
            rx="14"
            ry="22"
            fill={colors[i]}
            opacity="0.85"
            transform={`rotate(${deg} 50 50)`}
          />
        );
      })}
      <circle cx="50" cy="50" r="9" fill="white" />
    </svg>
  );
}

export function NotesGlyph({ className }: Props): ReactNode {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <rect
        x="18"
        y="14"
        width="64"
        height="72"
        rx="6"
        fill="white"
      />
      <rect x="18" y="14" width="64" height="14" fill="#E6B800" />
      <line
        x1="28"
        y1="42"
        x2="72"
        y2="42"
        stroke="#D1D1D6"
        strokeWidth="2"
      />
      <line
        x1="28"
        y1="52"
        x2="72"
        y2="52"
        stroke="#D1D1D6"
        strokeWidth="2"
      />
      <line
        x1="28"
        y1="62"
        x2="60"
        y2="62"
        stroke="#D1D1D6"
        strokeWidth="2"
      />
      <line
        x1="28"
        y1="72"
        x2="68"
        y2="72"
        stroke="#D1D1D6"
        strokeWidth="2"
      />
    </svg>
  );
}

export function ContactsGlyph({ className }: Props): ReactNode {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <rect
        x="14"
        y="18"
        width="72"
        height="64"
        rx="6"
        fill="white"
        stroke="#C7C7CC"
        strokeWidth="1"
      />
      <line
        x1="14"
        y1="34"
        x2="86"
        y2="34"
        stroke="#FF453A"
        strokeWidth="2"
      />
      <line
        x1="14"
        y1="66"
        x2="86"
        y2="66"
        stroke="#FF453A"
        strokeWidth="2"
      />
      <circle cx="50" cy="48" r="8" fill="#8E8E93" />
      <path
        d="M 36 66 C 36 58 64 58 64 66"
        fill="#8E8E93"
      />
    </svg>
  );
}

export function ProjectsGlyph({ className }: Props): ReactNode {
  // Folder-meets-code: a folder tab with a < / > inside
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M 16 30 L 42 30 L 50 38 L 84 38 L 84 76 L 16 76 Z"
        fill="white"
        opacity="0.95"
      />
      <text
        x="50"
        y="62"
        textAnchor="middle"
        fontFamily="ui-monospace, monospace"
        fontSize="18"
        fontWeight="700"
        fill="#1F9D3F"
      >
        {"</>"}
      </text>
    </svg>
  );
}

export function ExperienceGlyph({ className }: Props): ReactNode {
  // Briefcase
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <rect
        x="20"
        y="38"
        width="60"
        height="42"
        rx="5"
        fill="white"
      />
      <rect x="40" y="28" width="20" height="10" rx="2" fill="white" />
      <rect
        x="40"
        y="28"
        width="20"
        height="10"
        rx="2"
        fill="none"
        stroke="white"
        strokeWidth="3"
      />
      <line
        x1="20"
        y1="56"
        x2="80"
        y2="56"
        stroke="#0040DD"
        strokeWidth="2"
      />
      <rect x="46" y="52" width="8" height="6" rx="1" fill="#0040DD" />
    </svg>
  );
}

export function AwardsGlyph({ className }: Props): ReactNode {
  // Trophy
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M 32 22 L 68 22 L 66 50 C 66 60 58 66 50 66 C 42 66 34 60 34 50 Z"
        fill="white"
      />
      <path
        d="M 32 28 C 22 28 22 42 32 44"
        fill="none"
        stroke="white"
        strokeWidth="3"
      />
      <path
        d="M 68 28 C 78 28 78 42 68 44"
        fill="none"
        stroke="white"
        strokeWidth="3"
      />
      <rect x="44" y="66" width="12" height="8" fill="white" />
      <rect x="36" y="74" width="28" height="6" rx="2" fill="white" />
    </svg>
  );
}

export function MusicGlyph({ className }: Props): ReactNode {
  // Eighth note + beam — clean and bold
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path
        d="M 38 24 L 76 18 L 76 64 C 76 70 70 74 64 74 C 58 74 53 70 53 64 C 53 58 58 54 64 54 C 67 54 70 55 72 56 L 72 32 L 42 38 L 42 70 C 42 76 36 80 30 80 C 24 80 19 76 19 70 C 19 64 24 60 30 60 C 33 60 36 61 38 62 L 38 24 Z"
        fill="white"
      />
    </svg>
  );
}

export function FindMyGlyph({ className }: Props): ReactNode {
  // Radar / pin glyph — concentric arcs with a dot
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="50" cy="50" r="32" fill="none" stroke="white" strokeWidth="3" opacity="0.4" />
      <circle cx="50" cy="50" r="22" fill="none" stroke="white" strokeWidth="3" opacity="0.7" />
      <circle cx="50" cy="50" r="12" fill="white" opacity="0.95" />
      <circle cx="50" cy="50" r="5" fill="#0A84FF" />
      {/* Tick marks */}
      <line x1="50" y1="14" x2="50" y2="20" stroke="white" strokeWidth="3" />
      <line x1="50" y1="80" x2="50" y2="86" stroke="white" strokeWidth="3" />
      <line x1="14" y1="50" x2="20" y2="50" stroke="white" strokeWidth="3" />
      <line x1="80" y1="50" x2="86" y2="50" stroke="white" strokeWidth="3" />
    </svg>
  );
}

export function glyphFor(name: string, className?: string): ReactNode {
  switch (name) {
    case "photos":
      return <PhotosGlyph className={className} />;
    case "notes":
      return <NotesGlyph className={className} />;
    case "contacts":
      return <ContactsGlyph className={className} />;
    case "projects":
      return <ProjectsGlyph className={className} />;
    case "experience":
      return <ExperienceGlyph className={className} />;
    case "awards":
      return <AwardsGlyph className={className} />;
    case "music":
      return <MusicGlyph className={className} />;
    case "findmy":
      return <FindMyGlyph className={className} />;
    default:
      return null;
  }
}
