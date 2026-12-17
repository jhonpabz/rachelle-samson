import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { BannerImage as Banner, GalleryPhoto } from '../types';
import { CornerLattice } from './decorations/CornerLattice';

interface PortraitProps {
  photo: GalleryPhoto;
  wideSrc?: string;
  side?: boolean;
}

function Portrait({ photo, wideSrc, side = false }: PortraitProps) {
  const [useOriginal, setUseOriginal] = useState(false);
  // Balance the full-length portrait with the closer shot on the opposite side.
  const crop = side && photo.portrait ? 'origin-[50%_72%] scale-125 2xl:scale-110' : '';

  return (
    <picture className={side ? 'hidden w-1/4 overflow-hidden md:block' : 'min-w-0 flex-1'}>
      {wideSrc && !useOriginal && (
        <source media="(min-width: 1024px)" srcSet={wideSrc} />
      )}
      <img
        className={`size-full object-cover ${crop}`}
        style={{ objectPosition: photo.position }}
        src={useOriginal ? photo.src : photo.previewSrc}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        onError={() => setUseOriginal(true)}
      />
    </picture>
  );
}

export function BannerImage({ banner }: { banner: Banner }) {
  const reduceMotion = useReducedMotion();
  const { main, sides, wideSrc } = banner;
  const mobileHeight = main.portrait
    ? 'h-[min(140vw,36rem)]'
    : 'h-[clamp(22rem,100vw,26rem)]';

  return (
    <figure
      className={`relative ${mobileHeight} sm:h-[clamp(22rem,32vw,34rem)] min-h-[23vw] overflow-hidden border-y border-[#c19a5c] bg-porcelain-dark`}
    >
      <motion.div
        className="flex size-full gap-1 bg-[#f3e1bd]"
        initial={reduceMotion ? false : { scale: 1.035 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {sides && <Portrait photo={sides[0]} side />}
        <Portrait photo={main} wideSrc={wideSrc} />
        {sides && <Portrait photo={sides[1]} side />}
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#321909]/20 via-transparent via-45% to-[#321909]/20"
      >
        <div className="absolute inset-3 border border-[#ffedc8]/55 sm:inset-5">
          {(['tl', 'tr', 'bl', 'br'] as const).map((position) => (
            <CornerLattice
              key={position}
              position={position}
              color="#ffedc8"
              className="-m-1 drop-shadow-sm"
            />
          ))}
        </div>
      </div>
    </figure>
  );
}
