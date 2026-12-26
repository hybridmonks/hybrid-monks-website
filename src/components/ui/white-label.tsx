import { Fragment } from "react";

/** Keeps "white-label" on one line in large headings, using an ordinary hyphen so the text stays searchable. */
export const Heading = ({ children }: { children: string }) =>
  children.split(/(white-label)/i).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : <Fragment key={i}>{part}</Fragment>));
