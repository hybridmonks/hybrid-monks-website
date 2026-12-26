import { revalidatePath } from "next/cache";
import { after } from "next/server";
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from "payload";

/** Pages are pre-built for speed. Menus and lists appear on many of them, so a change rebuilds them all on their next visit. */
export function refreshSite() {
  try {
    revalidatePath("/", "layout");
    // This runs just before the save completes, so a visitor could still be sent the old text. Refresh again
    // once it is saved, and once more for pages that were already being built at that moment.
    after(async () => {
      revalidatePath("/", "layout");
      await new Promise((done) => setTimeout(done, 3000));
      revalidatePath("/", "layout");
    });
  } catch {
    // Setup scripts run outside the website, where there is nothing to refresh.
  }
}
const isDraft = (doc: { _status?: string } | undefined) => doc?._status === "draft";

export const afterGlobal: GlobalAfterChangeHook = ({ doc, req }) => {
  // A restored version is labelled as a draft here even when it goes live.
  if (!isDraft(doc) || req.context.isRestoringVersion) refreshSite();
  return doc;
};
export const afterChange: CollectionAfterChangeHook = ({ doc, previousDoc, req }) => {
  if (req.context.isRestoringVersion || !isDraft(doc) || !isDraft(previousDoc)) refreshSite();
  return doc;
};
export const afterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  refreshSite();
  return doc;
};
