import type { Field, Tab } from "payload";

/**
 * Builds an editing screen from a page's starting content, so the content and its form cannot drift apart.
 * Text becomes a text box, a list of text or cards becomes a list you can reorder, and a group becomes a section.
 */
export type Rules = {
  /** Fixed choices, by field name. */
  choices?: Record<string, readonly string[]>;
  /** Clearer labels and help, by field name or by full path such as "hero.title". */
  labels?: Record<string, string>;
  help?: Record<string, string>;
  /** Field names, or full paths, that may be left empty. */
  optional?: readonly string[];
};
type Obj = Record<string, unknown>;

const LABELS: Record<string, string> = {
  seo: "Search listing", faqs: "FAQs", q: "Question", a: "Answer", h1: "Main heading", titleLight: "Heading, lighter part",
  lead: "Introduction", body: "Text", fit: "Who it suits", us: "What we do", you: "What the agency does", href: "Link address",
  option: "Service", per: "Billing", cta: "Button text",
};
const HELP: Record<string, string> = {
  "seo.title": "Shown in search results and the browser tab. Aim for 45 characters or fewer: “| Hybrid Monks” is added for you.",
  "seo.description": "Shown under the title in search results. Aim for 120 to 160 characters.",
};

const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const humanise = (key: string) => {
  const s = key.replace(/([A-Z])/g, " $1").toLowerCase();
  return s[0].toUpperCase() + s.slice(1);
};
const singular = (s: string) => s.replace(/ies$/, "y").replace(/(?<!s)s$/, "");

/** One row containing every key any row uses, so optional keys are not lost. */
export const mergedRow = (rows: Obj[]): Obj => Object.assign({}, ...[...rows].reverse());

function fieldFor(name: string, sample: unknown, rules: Rules, path: string, optional: boolean): Field {
  const label = rules.labels?.[path] ?? rules.labels?.[name] ?? LABELS[name] ?? humanise(name);
  const description = rules.help?.[path] ?? rules.help?.[name] ?? HELP[path];
  const admin = description ? { description } : {};
  const required = !optional && !rules.optional?.some((o) => o === name || o === path);
  const choices = rules.choices?.[path] ?? rules.choices?.[name];
  if (choices) return { name, label, type: "select", options: [...choices], required, admin };
  if (typeof sample === "string") return { name, label, type: sample.length > 80 ? "textarea" : "text", required, admin } as Field;
  if (typeof sample === "number") return { name, label, type: "number", required, admin };
  if (typeof sample === "boolean") return { name, label, type: "checkbox", defaultValue: sample, admin };
  if (Array.isArray(sample)) {
    const one = singular(label);
    const base = { name, label, type: "array" as const, labels: { singular: one, plural: label }, admin: { ...admin, initCollapsed: true, components: { RowLabel: "@/cms/components/row-label#RowLabel" } } };
    if (!isObj(sample[0])) return { ...base, fields: [{ name: "text", label: one, type: sample.some((s) => String(s).length > 90) ? "textarea" : "text", required: true } as Field] };
    const rows = sample as Obj[];
    const row = mergedRow(rows);
    return { ...base, fields: Object.keys(row).map((k) => fieldFor(k, row[k], rules, `${path}.${k}`, rows.some((r) => r[k] === undefined))) };
  }
  return { name, label, type: "group", admin, fields: fieldsFor(sample as Obj, rules, path) };
}

export const fieldsFor = (sample: Obj, rules: Rules = {}, path = ""): Field[] =>
  Object.entries(sample).map(([k, v]) => fieldFor(k, v, rules, path ? `${path}.${k}` : k, false));

/** The same fields, with one tab for each section. */
export function tabsFor(sample: Obj, rules: Rules = {}, extra: Tab[] = []): Field[] {
  const tabs: Tab[] = Object.entries(sample).filter(([k]) => k !== "seo").map(([k, v]) => {
    const field = fieldFor(k, v, rules, k, false);
    const label = "label" in field && typeof field.label === "string" ? field.label : k;
    return isObj(v) ? { name: k, label, fields: (field as { fields: Field[] }).fields } : { label, fields: [field] };
  });
  if (sample.seo) tabs.push({ name: "seo", label: "Search listing", fields: fieldsFor(sample.seo as Obj, rules, "seo") });
  return [{ type: "tabs", tabs: [...tabs, ...extra] }];
}

/** Site content to stored data. */
export function toStored(sample: unknown, value: unknown): unknown {
  if (Array.isArray(sample)) {
    const list = (value as unknown[]) ?? [];
    if (!isObj(sample[0])) return list.map((text) => ({ text }));
    const row = mergedRow(sample as Obj[]);
    return list.map((v) => toStored(row, v));
  }
  if (isObj(sample)) return Object.fromEntries(Object.keys(sample).filter((k) => (value as Obj)?.[k] !== undefined).map((k) => [k, toStored(sample[k], (value as Obj)[k])]));
  return value;
}

/** Stored data to site content. Anything never filled in falls back to the starting content. */
export function fromStored<T>(sample: T, data: unknown): T {
  if (Array.isArray(sample)) {
    if (!Array.isArray(data)) return (data === undefined ? sample : []) as T;
    if (!isObj(sample[0])) return data.map((d) => d.text) as T;
    const rows = sample as Obj[];
    const row = mergedRow(rows);
    return data.map((d) => Object.fromEntries(Object.keys(row).flatMap((k) => {
      const missing = d[k] === null || d[k] === undefined || d[k] === "";
      return missing && !Array.isArray(row[k]) && !isObj(row[k]) ? (rows.some((r) => r[k] === undefined) ? [] : [[k, typeof row[k] === "string" ? "" : row[k]]]) : [[k, fromStored(row[k], d[k])]];
    }))) as T;
  }
  if (isObj(sample)) {
    const from = (data ?? {}) as Obj;
    return Object.fromEntries(Object.entries(sample).map(([k, v]) => [k, fromStored(v, from[k])])) as T;
  }
  if (data === undefined) return sample;
  return (data === null ? (typeof sample === "string" ? "" : sample) : data) as T;
}
