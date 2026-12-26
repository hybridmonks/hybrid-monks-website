/** Icons offered in the admin. Each name has a drawing in src/components/ui/icon.tsx. */
export const iconNames = [
  "Blocks", "Bot", "Briefcase", "CodeXml", "FileText", "FolderCheck", "Globe", "Handshake", "Image", "Layers", "LayoutDashboard", "Mail",
  "Megaphone", "MessageCircleQuestion", "PanelsTopLeft", "PenTool", "Repeat", "Route", "Search", "Server", "Share2", "ShoppingBag", "Sparkles",
  "Users", "Video", "Workflow", "Wrench",
] as const;
export type IconName = (typeof iconNames)[number];
