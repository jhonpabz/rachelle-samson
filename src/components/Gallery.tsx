import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, MoveHorizontal, X } from "lucide-react";
import { galleryPhotos } from "../data/weddingData";
import type { GalleryPhoto } from "../types";
import "./Gallery.css";

const total = galleryPhotos.length;
const wrap = (index: number) => (index + total) % total;
const formatIndex = (value: number) => String(value).padStart(2, "0");

export function Gallery() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const photo = galleryPhotos[index];
  const step = (direction: number) =>
    setIndex((current) => wrap(current + direction));

  return (
    <section
      id="gallery"
      className="paper-texture overflow-hidden py-12 text-center sm:py-16"
      aria-labelledby="gallery-title"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <header className="mb-7 px-4 sm:mb-9">
        <p className="gallery-eyebrow font-display">Memories</p>
        <h2
          id="gallery-title"
          className="mt-2 font-display text-[1.75rem] leading-tight text-imperial-red sm:text-4xl"
        >
          Prenup Gallery
        </h2>
        <p className="mx-auto mt-3 text-sm text-ink-muted text-balance">
          Little Moments of Love Before Our Forever Begins.
        </p>
      </header>

      <div className="gallery-stage" data-portrait={photo.portrait}>
        <SwipeArea onStep={step}>
          {/* Keep the next pair ready just behind the visible previews. */}
          {[-2, -1, 0, 1, 2].map((offset) => {
            const item = galleryPhotos[wrap(index + offset)];
            return (
              <div
                key={item.id}
                className="gallery-frame"
                data-offset={offset}
                aria-hidden="true"
              >
                <Preview photo={item} className="size-full object-cover" />
              </div>
            );
          })}

          <button
            className="gallery-control gallery-previous"
            type="button"
            aria-label="Previous photo"
            onClick={() => step(-1)}
          >
            <span><ChevronLeft aria-hidden="true" /></span>
          </button>
          <button
            className="gallery-control gallery-open"
            type="button"
            aria-label="View full photo"
            aria-describedby="gallery-status"
            aria-haspopup="dialog"
            onClick={() => setExpanded(true)}
          >
            <span><Expand size={18} aria-hidden="true" /></span>
          </button>
          <button
            className="gallery-control gallery-next"
            type="button"
            aria-label="Next photo"
            onClick={() => step(1)}
          >
            <span><ChevronRight aria-hidden="true" /></span>
          </button>
        </SwipeArea>
      </div>

      <div
        className="mt-5 flex justify-center sm:mt-6"
        role="group"
        aria-label="Choose a photo"
      >
        {galleryPhotos.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className="gallery-marker"
            aria-label={`Show photo ${i + 1}`}
            aria-current={index === i ? "true" : undefined}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
      <p className="gallery-hint flex items-center justify-center gap-2 text-xs tracking-wide text-[#775a42]">
        <MoveHorizontal size={17} strokeWidth={1.5} aria-hidden="true" />
        <span>Swipe to explore</span>
        <span>Drag to explore</span>
      </p>
      <p id="gallery-status" className="sr-only" role="status" aria-atomic="true">
        Photo {index + 1} of {total}. {photo.alt}
      </p>

      {expanded && (
        <Lightbox
          photo={photo}
          index={index}
          onStep={step}
          onClose={() => setExpanded(false)}
        />
      )}
    </section>
  );
}

function Preview({ photo, className }: { photo: GalleryPhoto; className: string }) {
  const [src, setSrc] = useState(photo.previewSrc);
  return (
    <img
      src={src}
      alt={photo.alt}
      draggable={false}
      loading="lazy"
      onError={() => setSrc(photo.src)}
      className={className}
      style={{ objectPosition: photo.position }}
    />
  );
}

interface SwipeProps {
  children: ReactNode;
  onStep: (direction: number) => void;
  onBackdropClick?: () => void;
}

function SwipeArea({ children, onStep, onBackdropClick }: SwipeProps) {
  const dragged = useRef(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative flex size-full items-center justify-center select-none"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={reduceMotion ? 0 : 0.24}
      dragMomentum={false}
      dragTransition={{ bounceStiffness: 500, bounceDamping: 40 }}
      onPointerDownCapture={() => {
        dragged.current = false;
      }}
      onDragStart={() => {
        dragged.current = true;
      }}
      onDragEnd={(_, { offset, velocity }) => {
        const distance = Math.abs(offset.x);
        if (distance < Math.abs(offset.y)) return;
        const flick = distance > 12 && Math.abs(velocity.x) > 450;
        if (distance > 40 || flick) onStep(offset.x < 0 ? 1 : -1);
      }}
      onClickCapture={(event) => {
        // Suppress the pointer click after a drag, preserving keyboard clicks.
        if (dragged.current && event.detail > 0) {
          event.stopPropagation();
        } else if (event.target === event.currentTarget) {
          onBackdropClick?.();
        }
      }}
    >
      {children}
    </motion.div>
  );
}

interface LightboxProps {
  photo: GalleryPhoto;
  index: number;
  onStep: (direction: number) => void;
  onClose: () => void;
}

function Lightbox({ photo, index, onStep, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // Close before React removes the dialog so the browser can restore focus.
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label="Photo lightbox"
      onCancel={onClose}
      className="gallery-lightbox fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-black/95 text-white backdrop:bg-transparent"
    >
      <button
        type="button"
        className="absolute top-4 right-4 z-10 cursor-pointer rounded-full p-3 hover:bg-white/15"
        onClick={onClose}
        aria-label="Close lightbox"
      >
        <X />
      </button>
      <SwipeArea onStep={onStep} onBackdropClick={onClose}>
        <div key={photo.id} className="relative max-h-[82dvh] max-w-[94vw]">
          <Preview
            photo={photo}
            className="max-h-[82dvh] max-w-[94vw] object-contain"
          />
          {/* Keep the preview visible while the camera original loads. */}
          <img
            src={photo.src}
            alt=""
            draggable={false}
            className="absolute inset-0 size-full object-contain opacity-0"
            onLoad={(event) => {
              event.currentTarget.style.opacity = "1";
            }}
          />
        </div>
      </SwipeArea>
      <button
        type="button"
        aria-label="Previous photo"
        className="absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer rounded-full bg-black/40 p-3 hover:bg-black/70 sm:left-6"
        onClick={() => onStep(-1)}
      >
        <ChevronLeft />
      </button>
      <button
        type="button"
        aria-label="Next photo"
        className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-full bg-black/40 p-3 hover:bg-black/70 sm:right-6"
        onClick={() => onStep(1)}
      >
        <ChevronRight />
      </button>
      <p className="absolute bottom-4 w-full text-sm tracking-widest" role="status">
        {formatIndex(index + 1)} / {formatIndex(total)}
        <span className="sr-only"> {photo.alt}</span>
      </p>
    </dialog>
  );
}
