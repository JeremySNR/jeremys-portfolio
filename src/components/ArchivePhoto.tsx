"use client";

import { PhotoPreview } from "@/components/gallery/PhotoPreview";
import Image from "next/image";
import { useRef, useState } from "react";

interface Props {
  src: string;
  alt: string;
  ratio?: string;
  sizes?: string;
  caption?: string;
  preview?: string;
  eager?: boolean;
}

export function ArchivePhoto({ src, alt, ratio, sizes = "(max-width: 700px) 92vw, 640px", caption, preview, eager }: Props) {
  const [viewed, setViewed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const style = { aspectRatio: ratio, objectFit: ratio ? "cover" : "contain" } as const;
  return (
    <figure className="archive-photo">
      <button type="button" aria-label={`Enlarge: ${alt}`} onClick={() => { setViewed(true); dialog.current?.showModal(); }}>
        {preview ? (
          <PhotoPreview path={preview} alt={alt} sizes={sizes} style={style} eager={eager} />
        ) : (
          <Image src={src} alt={alt} width={1000} height={667} sizes={sizes} style={style} />
        )}
      </button>
      {caption && <figcaption>{caption}</figcaption>}
      <dialog ref={dialog} aria-label={alt} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <button type="button" className="photo-close" onClick={() => dialog.current?.close()}>Close ×</button>
        {viewed && <Image src={src} alt={alt} width={1600} height={1067} sizes="88vw" />}
      </dialog>
    </figure>
  );
}
