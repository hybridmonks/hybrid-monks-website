import Image from "next/image";

export const Logo = () => <Image src="/brand/logos/hybrid-monks-primary-horizontal-blue.webp" alt="Hybrid Monks" width={280} height={140} className="hm-logo" priority />;
export const Icon = () => <Image src="/brand/icons/icon-96.png" alt="Hybrid Monks" width={28} height={28} />;
export const ViewSite = () => <a href="/" target="_blank" rel="noopener" className="hm-view-site">View website</a>;
