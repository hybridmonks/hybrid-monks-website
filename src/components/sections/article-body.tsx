import type { JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import { RichText } from "@payloadcms/richtext-lexical/react";
import Image from "next/image";
import type { ReactNode } from "react";
import { plainText, type Rich } from "@/cms/content";
import type { Media } from "@/cms/payload-types";

type Node = Parameters<typeof plainText>[0];
const idFor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The main headings, for the "In this article" list. */
export const headingsIn = (body: Rich) => (body.root.children as Node[]).filter((n) => n.type === "heading" && n.tag === "h2").map((n) => ({ id: idFor(plainText(n)), text: plainText(n) })).filter((h) => h.text);

const folders: Record<string, string> = { posts: "/blog/", pages: "/", "service-pages": "/services/" };
const converters: JSXConvertersFunction = ({ defaultConverters }) => {
  const safe = (url: string | undefined) => (url && /^(https?:|mailto:|tel:|\/(?!\/)|#)/i.test(url) ? url : "#");
  type LinkFields = { linkType?: string; url?: string; newTab?: boolean; doc?: { relationTo: string; value: unknown } | null };
  const link = ({ node, nodesToJSX }: { node: { fields: unknown; children: unknown }; nodesToJSX: (a: { nodes: never }) => ReactNode[] }) => {
    const { linkType, url, newTab, doc } = node.fields as LinkFields;
    const slug = doc && typeof doc.value === "object" ? (doc.value as { slug?: string } | null)?.slug : undefined;
    const href = linkType === "internal" ? (slug ? `${folders[doc!.relationTo] ?? "/"}${slug}/` : undefined) : safe(url);
    const children = nodesToJSX({ nodes: node.children as never });
    if (!href) return <>{children}</>;
    return <a href={href} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="font-semibold text-electric underline underline-offset-4 hover:text-royal">{children}</a>;
  };
  return {
    ...defaultConverters,
    link: link as never,
    autolink: link as never,
    heading: ({ node, nodesToJSX }) => {
      const children = nodesToJSX({ nodes: node.children });
      return node.tag === "h3"
        ? <h3 className="mt-8 text-xl leading-tight font-bold text-navy sm:text-2xl">{children}</h3>
        : <h2 id={idFor(plainText(node as unknown as Node))} className="mt-12 scroll-mt-32 text-2xl leading-tight font-bold tracking-[-0.02em] text-navy sm:text-3xl">{children}</h2>;
    },
    paragraph: ({ node, nodesToJSX }) => (node.children.length > 0 ? <p className="mt-4">{nodesToJSX({ nodes: node.children })}</p> : null),
    list: ({ node, nodesToJSX }) => {
      const Tag = node.tag;
      return <Tag className={`mt-4 space-y-2 pl-6 marker:text-electric ${Tag === "ol" ? "list-decimal" : "list-disc"}`}>{nodesToJSX({ nodes: node.children })}</Tag>;
    },
    listitem: ({ node, nodesToJSX }) => <li value={node.value}>{nodesToJSX({ nodes: node.children })}</li>,
    quote: ({ node, nodesToJSX }) => <blockquote className="mt-8 border-l-4 border-electric pl-6 text-xl leading-relaxed font-medium text-navy">{nodesToJSX({ nodes: node.children })}</blockquote>,
    upload: ({ node }) => {
      const m = node.value as unknown as Media;
      return m?.url && m.width && m.height ? <Image src={m.url} alt={m.alt} width={m.width} height={m.height} sizes="(min-width: 64rem) 42rem, 100vw" className="mt-8 h-auto w-full rounded-lg" /> : null;
    },
  };
};

/** Text written in the admin's editor, in the website's own style. */
export const ArticleBody = ({ body }: { body: Rich }) => <RichText data={body as never} converters={converters} disableContainer />;
