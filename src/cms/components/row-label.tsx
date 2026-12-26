"use client";

import { useRowLabel } from "@payloadcms/ui";

const keys = ["title", "label", "name", "q", "category", "heading", "says", "option", "text", "service"];

/** Names each row in a list by its own text, so a closed list is still readable. */
export function RowLabel() {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>();
  const text = keys.map((k) => data?.[k]).find((v) => typeof v === "string" && v);
  return <span>{text ? String(text).slice(0, 90) : `New item ${rowNumber ?? ""}`}</span>;
}
