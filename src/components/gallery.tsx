"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
type Media = { src: string; alt: string; caption?: string };
export function Gallery({ images }: { images: Media[] }) {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (active !== null && !node.open) node.showModal();
    if (active === null && node.open) node.close();
  }, [active]);
  if (!images.length) return null;
  const image = active === null ? null : images[active];
  function open(index: number, button: HTMLButtonElement) {
    opener.current = button;
    setActive(index);
  }
  function close() {
    setActive(null);
    opener.current?.focus();
  }
  return (
    <section className="gallery">
      <div className="gallery-heading">
        <div>
          <p className="eyebrow">PROJECT MEDIA</p>
          <h2>In context</h2>
        </div>
        <span className="mono">
          {images.length} {images.length === 1 ? "IMAGE" : "IMAGES"}
        </span>
      </div>
      <div className="gallery-grid">
        {images.map((item, index) => (
          <button
            type="button"
            className="gallery-thumb"
            key={item.src}
            onClick={(e) => open(index, e.currentTarget)}
            aria-label={`${item.caption || `View image ${index + 1}`} ↗ — ${item.alt}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={1200}
              height={700}
              loading="lazy"
            />
            <span>{item.caption || `View image ${index + 1}`} ↗</span>
          </button>
        ))}
      </div>
      <dialog
        className="gallery-dialog"
        ref={dialog}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClose={close}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight")
            setActive((i) => (i === null ? 0 : (i + 1) % images.length));
          if (e.key === "ArrowLeft")
            setActive((i) =>
              i === null ? 0 : (i - 1 + images.length) % images.length,
            );
        }}
        aria-label="Image preview"
      >
        {image && (
          <>
            <div className="gallery-toolbar">
              <span>
                {active! + 1} / {images.length}
              </span>
              <button type="button" onClick={close} autoFocus>
                Close ✕
              </button>
            </div>
            <Image src={image.src} alt={image.alt} width={1400} height={900} />
            <p>{image.caption || image.alt}</p>
            {images.length > 1 && (
              <div className="gallery-controls">
                <button
                  type="button"
                  onClick={() =>
                    setActive((active! - 1 + images.length) % images.length)
                  }
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActive((active! + 1) % images.length)}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </dialog>
    </section>
  );
}
