import { menus, type MenuGroup } from "@/data/menu";
import { SERVICES_PATH, subServiceSlugs, servicePaths } from "@/lib/service-paths";
import { services } from "@/data/home";
import { ai } from "./ai";
import { marketing } from "./marketing";
import type { SubService } from "./types";
import { web } from "./web";

const content: Record<string, SubService> = { ...web, ...marketing, ...ai };
const groups = menus.flatMap((m) => m.columns.flat());

export type SubPage = SubService & { label: string; slug: string; path: string; group: MenuGroup };

/** Every menu entry that has its own page, in menu order. */
export const subPages: SubPage[] = groups.flatMap((group) =>
  [group.title, ...(group.items ?? [])].flatMap((label) => {
    const slug = subServiceSlugs[label];
    if (!slug) return [];
    const page = content[label];
    if (!page) throw new Error(`No content in src/data/sub-services for "${label}"`);
    return [{ ...page, label, slug, path: `${SERVICES_PATH}${slug}/`, group }];
  }),
);

export const getSubPage = (slug: string) => subPages.find((p) => p.slug === slug);

/** Home > Services > service > group > page, leaving out a group that has no page of its own. */
export function trail(p: SubPage) {
  const parent = services.find((s) => s.option === p.group.option)!;
  const group = subPages.find((s) => s.label === p.group.title);
  return [
    { name: "Home", path: "/" },
    { name: "Services", path: SERVICES_PATH },
    { name: parent.option, path: servicePaths[parent.option] },
    ...(group && group !== p ? [{ name: group.label, path: group.path }] : []),
    { name: p.label, path: p.path },
  ];
}

/** Pages in the same group first. A group without other pages falls back to its service's other groups. */
export function relatedPages(p: SubPage) {
  const same = subPages.filter((s) => s !== p && s.group === p.group);
  if (same.length > 1) return same;
  return subPages.filter((s) => s !== p && s.group.option === p.group.option && (s.group === p.group || s.label === s.group.title));
}
