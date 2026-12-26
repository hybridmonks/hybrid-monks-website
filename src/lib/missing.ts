import config from "@payload-config";
import { notFound, permanentRedirect } from "next/navigation";
import { getPayload } from "payload";

/** Sends visitors on when the address has a redirect in the admin. Otherwise shows "not found". */
export async function missing(path: string): Promise<never> {
  const { docs } = await (await getPayload({ config })).find({ collection: "redirects", where: { from: { equals: path } }, limit: 1, depth: 0 });
  if (docs[0]) permanentRedirect(docs[0].to);
  notFound();
}
