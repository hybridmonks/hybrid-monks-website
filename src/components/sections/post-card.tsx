import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { readingTime, type Post } from "@/data/posts";
import { PostCover } from "./post-cover";

/** The whole card is clickable. "row" puts the cover beside the text. */
export function PostCard({ post, layout = "stack", heading: Heading = "h3" }: { post: Post; layout?: "feature" | "row" | "stack"; heading?: "h2" | "h3" }) {
  const row = layout === "row";
  const feature = layout === "feature";
  return (
    <article
      className={`group relative flex h-full overflow-hidden rounded-lg bg-white text-navy shadow-lift transition-transform duration-300 hover:-translate-y-1 ${row ? "flex-col sm:flex-row" : "flex-col"}`}
    >
      <PostCover
        cover={post.cover}
        className={row ? "aspect-[16/10] shrink-0 sm:aspect-auto sm:w-[42%]" : feature ? "aspect-[16/10] lg:aspect-auto lg:min-h-72 lg:grow" : "aspect-[16/10]"}
      />
      <div className={`flex flex-col ${row ? "grow p-5 sm:p-6" : feature ? "p-6 lg:p-8" : "grow p-6"}`}>
        <p className="text-sm text-slate"><b className="text-electric">{post.category}</b> · {readingTime(post)}</p>
        <Heading className={`mt-2 leading-tight font-bold tracking-[-0.02em] ${feature ? "text-2xl lg:text-[2rem]" : "text-lg lg:text-xl"}`}>
          <Link
            href={`/blog/${post.slug}/`}
            className="transition-colors group-hover:text-electric after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-4 focus-visible:after:outline-electric"
          >
            {post.title}
          </Link>
        </Heading>
        {!row && <p className="mt-3 leading-relaxed text-slate">{post.description}</p>}
        <span aria-hidden className="mt-auto flex items-center gap-1.5 pt-4 font-semibold text-electric">
          Read article
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </div>
    </article>
  );
}
