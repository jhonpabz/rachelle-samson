import { motion } from 'framer-motion';
import { Clock, Church, MapPin, PartyPopper } from 'lucide-react';
import { SectionCard } from './SectionCard';
import { timeline } from '../data/weddingData';
import type { TimelineItem } from '../types';
import { Lantern } from './decorations/Lantern';
import { CloudMotif } from './decorations/CloudMotif';

const iconMap = {
  assembly: Clock,
  ceremony: Church,
  reception: PartyPopper,
};

/**
 * Schedule of Events — Deep Red accent theme.
 */
export function Timeline() {
  return (
    <div className="relative py-16 sm:py-24 red-section overflow-hidden">
      {/* Red background band */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#8B0000] via-[#A00D24] to-[#8B0000]" />
      <div className="absolute inset-0 opacity-15 cloud-pattern pointer-events-none" />

      {/* Side lanterns */}
      <Lantern
        className="absolute top-10 left-3 sm:left-8 opacity-70 hidden sm:block"
        size={40}
        delay={0.3}
      />
      <Lantern
        className="absolute top-10 right-3 sm:right-8 opacity-70 hidden sm:block"
        size={40}
        delay={0.9}
      />

      <CloudMotif className="absolute bottom-8 left-1/4 w-20 text-gold/30 hidden md:block" />
      <CloudMotif className="absolute bottom-12 right-1/4 w-16 text-gold/25 hidden md:block" />

      <div className="relative z-10">
        {/* Section header on red */}
        <div className="text-center px-4 mb-10">
          <p className="font-display text-xs sm:text-sm tracking-[0.3em] uppercase text-gold/80 mb-2">
            The Day
          </p>
          <h2 className="font-display text-2xl sm:text-3xl text-gold">
            Schedule of Events
          </h2>
          <div className="mt-4 mx-auto h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        <SectionCard variant="parchment">
          <ol className="relative space-y-0">
            {/* Vertical gold timeline thread */}
            <div
              className="absolute left-[19px] sm:left-[23px] top-3 bottom-3 w-0.5 bg-gradient-to-b from-gold via-gold/60 to-gold/25"
              aria-hidden="true"
            />

            {timeline.map((item, index) => (
              <TimelineRow key={item.id} item={item} index={index} />
            ))}
          </ol>
        </SectionCard>
      </div>
    </div>
  );
}

/** Pointing hand with a gold cuff that taps the map link. */
function TapHand() {
  return (
    <span className="map-link-tap" aria-hidden="true">
      <svg className="map-link-hand" viewBox="0 0 24 28" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M6 14V4a2 2 0 0 1 4 0v5a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82z"
          fill="#fffdf7"
          stroke="#6B0A18"
          strokeWidth="1.25"
        />
        <path d="M10 9v2.5M14 10v1.5M18 11v1" fill="none" stroke="#6B0A18" strokeWidth="1.25" />
        <rect x="7.5" y="21" width="11.5" height="5" rx="1.25" fill="#f5d68c" stroke="#6B0A18" strokeWidth="1.25" />
      </svg>
    </span>
  );
}

function TimelineRow({
  item,
  index,
}: {
  item: TimelineItem;
  index: number;
}) {
  const Icon = iconMap[item.icon];
  const [clock, period] = item.time.split(' ');

  return (
    <motion.li
      className="relative flex gap-4 sm:gap-5 pb-8 last:pb-0"
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
    >
      {/* Icon node — lantern-inspired circle */}
      <div className="relative z-10 flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-imperial-red text-gold flex items-center justify-center shadow-md shadow-imperial-red/40 border-2 border-gold">
        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-1 flex min-h-10 items-center gap-3 sm:min-h-12">
          <p className="flex items-center gap-2 whitespace-nowrap font-serif text-3xl leading-none font-bold lining-nums tabular-nums text-[#6B0A18] sm:text-[2.125rem]">
            {clock}{' '}
            <span className="inline-grid h-7 min-w-8 place-items-center rounded-[3px] bg-[#A00D24] px-1.5 text-sm leading-none text-cream outline outline-offset-[-3px] outline-[#f5d68c] sm:h-8 sm:min-w-9 sm:text-base">
              {period}
            </span>
          </p>
          <span aria-hidden="true" className="flex flex-1 items-center text-[#BD8B31]">
            <svg width="32" height="14" viewBox="0 0 32 14" fill="none" stroke="currentColor">
              <path d="M0 7h9V4H4v7h10V1h13v9h-5V7h10M14 7v6h5V4h8" />
            </svg>
            <span className="h-px flex-1 bg-linear-to-r from-current to-transparent" />
          </span>
        </div>
        <h3 className="font-display text-lg sm:text-xl text-imperial-red mb-1.5">
          {item.title}
        </h3>
        {item.venueLink && (
          <a
            href={item.venueLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="map-link mt-1 mb-3 inline-flex max-w-full items-center gap-2 rounded-md py-3 pr-2 pl-3 text-cream sm:gap-3 sm:pr-3 sm:pl-4"
          >
            <MapPin size={20} className="shrink-0 text-[#f5d68c]" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-sm leading-snug font-semibold sm:text-[15px]">
                {item.venueLink.name}
              </span>
              <span className="mt-0.5 block text-xs text-[#f5d68c]">
                View on Google Maps
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </span>
            <TapHand />
          </a>
        )}
        <p className="text-ink-muted text-sm sm:text-[15px] leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.li>
  );
}
