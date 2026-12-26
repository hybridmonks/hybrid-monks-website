import type { ReactNode } from "react";

/** Footer icons, in order. The addresses come from Site settings. */
export const socialIcons: { key: "linkedin" | "instagram" | "facebook" | "youtube"; name: string; icon: ReactNode }[] = [
  {
    key: "linkedin",
    name: "LinkedIn",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <path d="M2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    key: "instagram",
    name: "Instagram",
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    key: "facebook",
    name: "Facebook",
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    key: "youtube",
    name: "YouTube",
    icon: (
      <>
        <rect x="1.5" y="4.5" width="21" height="15" rx="4" />
        <path d="m10 9 5 3-5 3z" />
      </>
    ),
  },
];
