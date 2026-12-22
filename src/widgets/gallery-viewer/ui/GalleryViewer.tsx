"use client";

import { useEffect, useMemo, useState } from "react";
import { COMMISSION_INFO } from "@entities/commission";
import { fetchGalleryItems, galleryTestData, type GalleryItem } from "@entities/gallery-image";
import { Lightbox } from "@shared/ui";

const USE_TEST_DATA = process.env.NEXT_PUBLIC_USE_GALLERY_TEST_DATA === "true";

type Picture = {
  id: string;
  src: string;
  thumb: string;
  width?: number;
  height?: number;
  title: string | null;
  text: string | null;
  tags: string[];
};

const fromUpload = (g: GalleryItem): Picture => ({
  id: g.id, src: g.image_url, thumb: g.image_url, title: g.caption, text: g.description, tags: g.tags ?? [],
});

/** Shown until something is uploaded from the dashboard, so the page is never bare. */
const SAMPLES: Picture[] = (COMMISSION_INFO.samples ?? []).map((s) => ({
  id: s.id, src: s.src, thumb: s.thumb ?? s.src, width: s.width, height: s.height, title: s.caption ?? null, text: null, tags: [],
}));

export default function GalleryViewer() {
  const [pictures, setPictures] = useState<Picture[] | null>(null);
  const [tag, setTag] = useState("");
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (USE_TEST_DATA) {
      setPictures(galleryTestData.map(fromUpload));
      return;
    }
    let cancelled = false;
    fetchGalleryItems().then((data) => {
      if (!cancelled) setPictures(data.length > 0 ? data.map(fromUpload) : SAMPLES);
    });
    return () => { cancelled = true; };
  }, []);

  const tags = useMemo(() => [...new Set(pictures?.flatMap((p) => p.tags))].sort(), [pictures]);
  const shown = useMemo(() => pictures?.filter((p) => !tag || p.tags.includes(tag)) ?? [], [pictures, tag]);

  if (!pictures) return <p className="gallery-loading">Loading gallery…</p>;
  if (pictures.length === 0) return <p className="empty">No pictures yet.</p>;
  const current = open === null ? null : shown[open];

  return (
    <>
      {tags.length > 1 && (
        <div className="chips" role="group" aria-label="Filter by tag">
          {["", ...tags].map((t) => (
            <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)}>{t || "All"}</button>
          ))}
        </div>
      )}

      <ul className="gallery">
        {shown.map((p, i) => (
          <li key={p.id}>
            <button type="button" onClick={() => setOpen(i)} aria-label={p.title ? `Open ${p.title}` : `Open picture ${i + 1}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.thumb} width={p.width} height={p.height} alt="" loading="lazy" />
              {p.title && <span>{p.title}</span>}
            </button>
          </li>
        ))}
      </ul>

      {current && open !== null && (
        <Lightbox src={current.src} alt={current.title ?? `Picture ${open + 1}`} index={open} count={shown.length} onChange={setOpen} onClose={() => setOpen(null)}>
          {(current.title || current.text || current.tags.length > 0) && (
            <>
              {current.title && <h2>{current.title}</h2>}
              {current.text && <p>{current.text}</p>}
              {current.tags.length > 0 && <p className="lightbox__tags">{current.tags.map((t) => `#${t}`).join(" ")}</p>}
            </>
          )}
        </Lightbox>
      )}
    </>
  );
}
