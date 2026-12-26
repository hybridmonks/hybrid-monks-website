import {
  Blocks, Bot, Briefcase, CodeXml, FileText, FolderCheck, Globe, Handshake, Image, Layers, LayoutDashboard, Mail, Megaphone,
  MessageCircleQuestion, PanelsTopLeft, PenTool, Repeat, Route, Search, Server, Share2, ShoppingBag, Sparkles, Users, Video, Workflow,
  Wrench, type LucideIcon, type LucideProps,
} from "lucide-react";
import type { IconName } from "@/cms/icons";

const icons: Record<IconName, LucideIcon> = {
  Blocks, Bot, Briefcase, CodeXml, FileText, FolderCheck, Globe, Handshake, Image, Layers, LayoutDashboard, Mail, Megaphone,
  MessageCircleQuestion, PanelsTopLeft, PenTool, Repeat, Route, Search, Server, Share2, ShoppingBag, Sparkles, Users, Video, Workflow, Wrench,
};

/** Draws an icon chosen by name in the admin. */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Drawing = icons[name as IconName] ?? Layers;
  return <Drawing aria-hidden {...props} />;
}
