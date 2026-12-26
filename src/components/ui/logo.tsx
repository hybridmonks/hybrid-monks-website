import Image from "next/image";

/*
 * The supplied file has a solid black background and built-in clear space. The artwork is never
 * cropped or edited: a negative margin lines the artwork up with the page edge, and
 * blending hides the black so it can sit on any dark colour.
 */
export function Logo({ eager = false }: { eager?: boolean }) {
  return (
    <Image
      src="/brand/logos/hybrid-monks-horizontal-white.webp"
      alt="Hybrid Monks"
      width={1774}
      height={887}
      sizes="168px"
      loading={eager ? "eager" : "lazy"}
      className="pointer-events-none -ml-[26px] h-21 w-42 max-w-none object-contain mix-blend-screen"
    />
  );
}
