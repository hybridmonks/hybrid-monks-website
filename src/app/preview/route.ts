import config from "@payload-config";
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";

/** Opens a page with its drafts, for signed-in editors only. */
export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") ?? "/";
  // Only addresses on this website.
  if (!/^\/(?![/\\])[\w\-/]*$/.test(path)) return new Response("That address cannot be previewed.", { status: 400 });
  const { user } = await (await getPayload({ config })).auth({ headers: request.headers });
  if (!user) return new Response("Sign in to the admin to preview drafts.", { status: 401 });
  (await draftMode()).enable();
  redirect(path);
}
