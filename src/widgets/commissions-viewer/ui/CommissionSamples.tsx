"use client";

import { useState } from "react";
import type { CommissionSample } from "@entities/commission";
import { Lightbox } from "@shared/ui";

/** Sample pieces as one swipeable strip; each opens full size. */
export default function CommissionSamples({ samples }: { samples: CommissionSample[] }) {
  const [open, setOpen] = useState<number | null>(null);
  if (samples.length === 0) return <p className="shop__muted">Samples coming soon.</p>;

  return (
    <>
      <ul className="samples">
        {samples.map((sample, i) => (
          <li key={sample.id}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Open sample ${i + 1} of ${samples.length}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sample.thumb ?? sample.src} width={sample.width} height={sample.height} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && (
        <Lightbox
          src={samples[open].src}
          alt={samples[open].alt}
          index={open}
          count={samples.length}
          onChange={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
