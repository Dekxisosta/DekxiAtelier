"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";

type LightboxProps = {
  src: string;
  alt: string;
  index: number;
  count: number;
  onChange: (index: number) => void;
  onClose: () => void;
  /** Title, text or tags shown under the picture. */
  children?: ReactNode;
};

/** Full-screen picture viewer. A native dialog, so Esc closes it and focus stays inside. */
export default function Lightbox({ src, alt, index, count, onChange, onClose, children }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useLockBodyScroll(true);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const step = (by: number) => onChange((index + by + count) % count);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={alt}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={(e) => {
        if (count < 2) return;
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={src} className="lightbox__img" src={src} alt={alt} />
      {children && <div className="lightbox__text">{children}</div>}
      <div className="lightbox__bar">
        {count > 1 && (
          <>
            <button type="button" onClick={() => step(-1)} aria-label="Previous picture"><ChevronLeft size={24} /></button>
            <span aria-live="polite">{index + 1} / {count}</span>
            <button type="button" onClick={() => step(1)} aria-label="Next picture"><ChevronRight size={24} /></button>
          </>
        )}
        <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close"><X size={24} /></button>
      </div>
    </dialog>
  );
}
