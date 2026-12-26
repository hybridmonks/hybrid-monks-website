import { draftMode } from "next/headers";

/** Shown only to an editor who opened a page with Preview. */
export async function PreviewBar() {
  if (!(await draftMode()).isEnabled) return null;
  return (
    <div role="status" className="fixed inset-x-0 bottom-0 z-50 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 bg-electric px-4 py-2 font-semibold text-white">
      Preview: unpublished changes are showing.
      {/* A plain link: this address clears a cookie, so it must not be loaded early. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/preview/exit/" className="inline-flex min-h-11 items-center underline underline-offset-4">Exit preview</a>
    </div>
  );
}
