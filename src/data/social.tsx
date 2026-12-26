import type { ReactNode } from "react";

export type SocialLink = {
  name: string;
  /** Full profile address. While empty, the icon shows in development only. */
  url: string;
  icon: ReactNode;
};

const all: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "",
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <path d="M2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    name: "Instagram",
    url: "",
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    name: "Facebook",
    url: "",
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    name: "YouTube",
    url: "",
    icon: (
      <>
        <rect x="1.5" y="4.5" width="21" height="15" rx="4" />
        <path d="m10 9 5 3-5 3z" />
      </>
    ),
  },
];

export const socialLinks = all.filter((s) => s.url || process.env.NODE_ENV !== "production");
