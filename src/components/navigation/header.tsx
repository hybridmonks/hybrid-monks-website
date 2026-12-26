import { getMenus } from "@/cms/content";
import { HeaderBar } from "./header-bar";

/** Reads the menus from the admin and hands them to the interactive header. */
export async function Header() {
  const { services, company, header } = await getMenus();
  return <HeaderBar menus={{ services, company }} links={header} />;
}
