import { ai } from "./ai";
import { marketing } from "./marketing";
import type { PriceSet } from "./types";
import { web } from "./web";

/** Sample plans. They stay hidden as "Price on request" until someone confirms them in the admin. */
export const pricing: Record<string, PriceSet> = { ...web, ...marketing, ...ai };
