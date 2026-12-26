"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { CompanySceneArt } from "@/components/sections/company-scenes";
import { ServiceScene } from "@/components/sections/service-scenes";
import { Icon } from "@/components/ui/icon";
import type { CompanyGroup, Menu, MenuGroup } from "@/cms/types";
import { SERVICES_PATH } from "@/lib/service-paths";
import { ENQUIRY } from "@/lib/site";
import { ServiceNavLink } from "./service-nav-link";

const groupBox = "group/menu rounded-lg p-2 transition-colors hover:bg-surface";
const groupTitle = "flex min-h-11 items-center gap-3 rounded-md font-bold";
const groupItem =
  "block rounded py-1 text-[0.9375rem] font-medium text-slate transition-[color,transform] hover:translate-x-1 hover:text-electric max-xl:py-2.5";

function GroupIcon({ icon }: { icon: string }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-md bg-electric/10 text-electric transition-colors duration-300 group-focus-within/menu:bg-electric group-focus-within/menu:text-white group-hover/menu:bg-electric group-hover/menu:text-white">
      <Icon name={icon} strokeWidth={1.75} className="size-5" />
    </span>
  );
}

/** Every entry opens its own page, where the enquiry form already has that entry filled in. */
function Group({ group, onPick, onPreview }: { group: MenuGroup; onPick: () => void; onPreview?: () => void }) {
  return (
    <div onPointerEnter={onPreview} onFocus={onPreview} className={groupBox}>
      <ServiceNavLink href={group.href} service={group.option} topic={group.title} onClick={onPick} className={groupTitle}>
        <GroupIcon icon={group.icon} />
        {group.title}
      </ServiceNavLink>
      {group.items.length > 0 && (
        <ul className="pt-1 pl-[3.25rem]">
          {group.items.map((item) => (
            <li key={item.href}>
              <ServiceNavLink href={item.href} service={group.option} topic={item.label} onClick={onPick} className={groupItem}>{item.label}</ServiceNavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CompanyLinks({ group, onPick, onPreview }: { group: CompanyGroup; onPick: () => void; onPreview?: () => void }) {
  return (
    <div onPointerEnter={onPreview} onFocus={onPreview} className={groupBox}>
      <Link href={group.href} onClick={onPick} className={groupTitle}>
        <GroupIcon icon={group.icon} />
        {group.title}
      </Link>
      {group.items.length > 0 && (
        <ul className="pt-1 pl-[3.25rem]">
          {group.items.map((item) => (
            <li key={item.href}><Link href={item.href} onClick={onPick} className={groupItem}>{item.label}</Link></li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** The scene and text follow whichever group is hovered or focused. Decorative: every group is also a link. */
function Preview({ title, blurb, sceneKey, scene }: { title: string; blurb: string; sceneKey: string; scene: ReactNode }) {
  return (
    <div aria-hidden className="flex flex-col overflow-hidden bg-abyss text-white">
      <div key={sceneKey} className="menu-item">{scene}</div>
      <div key={title} className="menu-item p-6 [--i:1]">
        <p className="text-xl font-bold tracking-[-0.02em]">{title}</p>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-mist">{blurb}</p>
      </div>
    </div>
  );
}

type PanelProps = { fresh: boolean; onPick: () => void };

/** The frame every mega menu shares: link columns, a preview and a closing bar. */
function PanelFrame({ id, fresh, onPick, columns, preview, prompt, link }: PanelProps & {
  id: string;
  columns: ReactNode[];
  preview: ReactNode;
  prompt: ReactNode;
  link: { label: string; href: string };
}) {
  const narrow = columns.length < 3;
  return (
    <div id={`menu-${id}`} className={`absolute inset-x-0 top-full ${fresh ? "menu-in" : ""}`}>
      <div className="shell">
        <div
          className={`mx-auto flex max-h-[calc(100dvh-6.25rem)] flex-col overflow-hidden rounded-b-xl bg-white text-navy shadow-[0_40px_90px_-20px_rgb(0_0_0/0.6)] [&_:focus-visible]:-outline-offset-2 [&_:focus-visible]:outline-electric ${narrow ? "max-w-4xl" : ""}`}
        >
          <div className="grid min-h-0 grid-cols-[1fr_20rem] overflow-y-auto">
            <div className={`grid gap-x-3 p-5 ${narrow ? "grid-cols-2" : "grid-cols-3"}`}>
              {columns.map((column, i) => (
                <div key={i} style={{ "--i": i } as CSSProperties} className="menu-item space-y-1">{column}</div>
              ))}
            </div>
            {preview}
          </div>
          <div className="flex shrink-0 items-center justify-between gap-6 border-t border-line bg-surface px-7 py-3">
            <p className="text-[0.9375rem]">{prompt}</p>
            <div className="flex shrink-0 gap-6 font-semibold text-electric">
              <Link href={link.href} onClick={onPick} className="flex min-h-11 items-center hover:text-royal">{link.label}</Link>
              <Link href={ENQUIRY} onClick={onPick} className="group/cta flex min-h-11 items-center gap-2 hover:text-royal">
                Discuss your project
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover/cta:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServicesPanel({ menu, ...props }: PanelProps & { menu: Menu }) {
  const [preview, setPreview] = useState(menu.columns[0][0]);
  return (
    <PanelFrame
      {...props}
      id={menu.id}
      columns={menu.columns.map((groups) => groups.map((g) => <Group key={g.title} group={g} onPick={props.onPick} onPreview={() => setPreview(g)} />))}
      preview={<Preview title={preview.title} blurb={preview.blurb} sceneKey={preview.option} scene={<ServiceScene service={preview.option} />} />}
      prompt={<><b>Not sure what fits?</b> Tell us what your client needs and we will suggest a starting point.</>}
      link={{ label: "See all services", href: SERVICES_PATH }}
    />
  );
}

function CompanyPanel({ columns, ...props }: PanelProps & { columns: CompanyGroup[][] }) {
  const [preview, setPreview] = useState(columns[0][0]);
  return (
    <PanelFrame
      {...props}
      id="company"
      columns={columns.map((groups) => groups.map((g) => <CompanyLinks key={g.title} group={g} onPick={props.onPick} onPreview={() => setPreview(g)} />))}
      preview={<Preview title={preview.title} blurb={preview.blurb} sceneKey={preview.scene} scene={<CompanySceneArt scene={preview.scene} />} />}
      prompt={<><b>Have a question first?</b> Send us a message. You don&apos;t need a finished brief.</>}
      link={{ label: "Contact us", href: "/contact/" }}
    />
  );
}

export type MenuData = { services: Menu[]; company: CompanyGroup[][] };

const dropdownsOf = ({ services, company }: MenuData): { id: string; label: string; menu?: Menu }[] => [
  ...services.map((m) => ({ id: m.id, label: m.label, menu: m })),
  ...(company.length > 0 ? [{ id: "company", label: "Company" }] : []),
];

/** Desktop: opens on hover, click, Enter or Space. Closes on Escape, on leaving, or after a choice. */
export function MegaMenu({ menus }: { menus: MenuData }) {
  const [open, setOpen] = useState<string | null>(null);
  // True when opening from closed; false when moving between menus, so the panel does not re-enter.
  const [fresh, setFresh] = useState(true);
  const timer = useRef<number | undefined>(undefined);
  const hovered = useRef(false);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});

  const show = (id: string | null) => {
    window.clearTimeout(timer.current);
    if (id !== open) setFresh(open === null);
    setOpen(id);
  };
  // The short delay lets the pointer cross a neighbouring item, or briefly stray, without flicker.
  const hover = (id: string | null) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      hovered.current = id !== null;
      show(id);
    }, 140);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      window.clearTimeout(timer.current);
      setOpen(null);
      triggers.current[open]?.focus();
    };
    const onDown = (e: Event) => {
      if (!triggers.current[open]?.closest("li")?.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return dropdownsOf(menus).map((m) => {
    const active = open === m.id;
    return (
      <li
        key={m.id}
        onPointerEnter={hover(m.id)}
        onPointerLeave={hover(null)}
        onBlur={(e) => {
          if (active && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) show(null);
        }}
      >
        <button
          ref={(el) => {
            triggers.current[m.id] = el;
          }}
          type="button"
          aria-expanded={active}
          aria-controls={active ? `menu-${m.id}` : undefined}
          onClick={() => {
            // A click on a menu that hovering just opened keeps it open.
            show(active && !hovered.current ? null : m.id);
            hovered.current = false;
          }}
          className={`relative flex h-21 items-center gap-1.5 whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-electric after:transition-transform after:duration-300 hover:text-sky ${active ? "mega-open text-sky" : "after:scale-x-0"}`}
        >
          {m.label}
          <ChevronDown aria-hidden className={`size-4 transition-transform duration-300 ${active ? "rotate-180" : ""}`} />
        </button>
        {active &&
          (m.menu ? (
            <ServicesPanel menu={m.menu} fresh={fresh} onPick={() => show(null)} />
          ) : (
            <CompanyPanel columns={menus.company} fresh={fresh} onPick={() => show(null)} />
          ))}
      </li>
    );
  });
}

/** Phone and tablet: the same dropdowns as expandable lists. */
export function MobileMenus({ menus, onPick }: { menus: MenuData; onPick: () => void }) {
  return dropdownsOf(menus).map((m) => (
    <li key={m.id} className="border-b border-white/15">
      <details className="group">
        <summary className="flex list-none items-center justify-between py-4 text-lg font-semibold">
          {m.label}
          <ChevronDown aria-hidden className="size-5 transition-transform group-open:rotate-180" />
        </summary>
        <div className="mb-5 grid gap-x-4 gap-y-2 rounded-lg bg-white p-3 text-navy [&_:focus-visible]:outline-electric sm:grid-cols-2">
          {m.menu ? m.menu.columns.flat().map((g) => <Group key={g.title} group={g} onPick={onPick} />) : menus.company.flat().map((g) => <CompanyLinks key={g.title} group={g} onPick={onPick} />)}
        </div>
      </details>
    </li>
  ));
}
