import { photos, type PhotoKey } from "@/data/photos";
import { basePath, cn } from "@/lib/utils";

/** Path of a photo file, with the site's base path (needed on GitHub Pages). */
export function photoSrc(name: PhotoKey, size: "sm" | "lg" = "lg") {
  return `${basePath}/photos/${name}${size === "sm" ? "-sm" : ""}.webp`;
}

/**
 * Responsive, lazy-loaded photo. Uses a plain <img> with a two-size srcset,
 * since the site is a static export with unoptimised images.
 */
export function Photo({
  name,
  sizes = "100vw",
  className,
  priority = false,
  alt,
}: {
  name: PhotoKey;
  sizes?: string;
  className?: string;
  priority?: boolean;
  alt?: string;
}) {
  const p = photos[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photoSrc(name)}
      srcSet={`${photoSrc(name, "sm")} 760w, ${photoSrc(name)} 1600w`}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={alt ?? p.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={cn("object-cover", className)}
    />
  );
}
