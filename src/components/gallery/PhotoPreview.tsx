import type { CSSProperties } from "react";

interface Props {
  path: string;
  alt: string;
  sizes: string;
  style?: CSSProperties;
  eager?: boolean;
}

export function PhotoPreview({ path, alt, sizes, style, eager }: Props) {
  // Both WebP widths are already encoded. A cold gallery visit can use the CDN directly.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${path}-960.webp`}
      srcSet={`${path}-480.webp 480w, ${path}-960.webp 960w`}
      sizes={sizes}
      alt={alt}
      width={960}
      height={640}
      style={style}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
