"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { ENQUIRY } from "@/lib/site";
import type { Link as NavLink } from "@/cms/types";
import { MegaMenu, MobileMenus, type MenuData } from "./mega-menu";

export function HeaderBar({ menus, links }: { menus: MenuData; links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 on-dark border-b border-white/10 bg-abyss text-white before:pointer-events-none before:absolute before:inset-x-0 before:top-full before:h-screen before:bg-abyss/70 before:opacity-0 before:backdrop-blur-md before:transition-opacity before:duration-300 has-[.mega-open]:before:opacity-100">
      <div className="shell flex h-21 items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="Hybrid Monks home">
          <Logo eager />
        </Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6 text-base font-semibold 2xl:gap-8">
            <MegaMenu menus={menus} />
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group block overflow-hidden whitespace-nowrap">
                  <span className="relative block py-2 transition-transform duration-300 group-hover:-translate-y-full">
                    {l.label}
                    <span aria-hidden className="absolute inset-x-0 top-full py-2 text-sky">{l.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href={ENQUIRY} className="max-xl:hidden">
          Discuss Your Project
        </ButtonLink>
        <button
          ref={toggle}
          type="button"
          className="-mr-2 grid size-12 place-items-center rounded-md xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-5.25rem)] overflow-y-auto border-b border-white/10 bg-abyss shadow-lift xl:hidden"
      >
        <ul className="shell py-4">
          <MobileMenus menus={menus} onPick={() => setOpen(false)} />
          {links.map((l) => (
            <li key={l.href} className="border-b border-white/15">
              <a href={l.href} onClick={() => setOpen(false)} className="block py-4 text-lg font-semibold">
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-5 pb-2">
            <ButtonLink href={ENQUIRY} onClick={() => setOpen(false)} className="w-full">
              Discuss Your Project
            </ButtonLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
