import { useRef, useState } from 'react';
import { Download, Expand, X } from 'lucide-react';
import { SectionCard } from './SectionCard';
import { giftGuide } from '../data/weddingData';
import { RedPacket } from './decorations/RedPacket';
import { Lantern } from './decorations/Lantern';
import { CloudMotif } from './decorations/CloudMotif';

/**
 * Gift Guide / Angbao — Rich Red theme with red packet illustration.
 */
export function GiftGuide() {
  return (
    <div className="relative py-16 sm:py-24 red-section overflow-hidden">
      {/* Deep red band */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#6B0A18] via-[#C8102E] to-[#8B0000]" />
      <div className="absolute inset-0 opacity-15 cloud-pattern pointer-events-none" />

      <Lantern className="absolute top-8 left-4 opacity-60 hidden sm:block" size={36} delay={0.2} />
      <Lantern className="absolute top-8 right-4 opacity-60 hidden sm:block" size={36} delay={0.7} />
      <CloudMotif className="absolute bottom-10 left-10 w-24 text-gold/25 hidden md:block" />

      <div className="relative z-10">
        <div className="text-center px-4 mb-8">
          <p className="font-display text-xs sm:text-sm tracking-[0.3em] uppercase text-gold/80 mb-2">
            With Gratitude
          </p>
          <h2 className="font-display text-2xl sm:text-3xl text-gold">
            {giftGuide.title}
          </h2>
          <div className="mt-4 mx-auto h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </div>

        <SectionCard variant="parchment">
          <div className="flex items-center justify-center gap-4 mb-4" aria-hidden="true">
            <span className="h-px w-16 bg-linear-to-r from-transparent to-gold-dark" />
            <RedPacket className="w-11 drop-shadow-sm" />
            <span className="h-px w-16 bg-linear-to-l from-transparent to-gold-dark" />
          </div>
          <div className="mx-auto max-w-lg text-center">
            <p className="font-serif text-xl sm:text-2xl italic text-balance text-imperial-red-dark">
              {giftGuide.thanks}
            </p>
            <p className="mt-3 text-sm sm:text-[15px] text-ink-muted leading-relaxed">
              {giftGuide.angbaoNote}
            </p>
          </div>
          <GiftCodes />
        </SectionCard>
      </div>
    </div>
  );
}

function GiftCodes() {
  const [selected, setSelected] = useState(giftGuide.paymentOptions[0]);
  const dialog = useRef<HTMLDialogElement>(null);

  const saveLink = (
    <a
      href={selected.qr}
      download
      aria-label={`Save ${selected.name} QR code`}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-imperial-red px-5 text-sm font-semibold text-white hover:bg-imperial-red-dark"
    >
      <Download size={16} aria-hidden="true" />
      Save QR
    </a>
  );

  return (
    <div className="mt-6 text-center text-ink">
      <div
        role="group"
        aria-label="Choose a payment method"
        className="mx-auto grid max-w-xs grid-cols-2 rounded-full border border-gold-dark/50 bg-[#f9f0df] p-1"
      >
        {giftGuide.paymentOptions.map((option) => (
          <button
            key={option.name}
            type="button"
            aria-pressed={option === selected}
            onClick={() => setSelected(option)}
            className="min-h-11 cursor-pointer rounded-full text-sm font-semibold text-imperial-red-dark transition-colors hover:bg-white/60 aria-pressed:bg-imperial-red-dark aria-pressed:text-white"
          >
            {option.name}
          </button>
        ))}
      </div>

      <p className="mt-4 mb-3 text-sm font-medium" aria-live="polite">
        <span className="sr-only">{selected.name} recipient </span>
        {selected.recipient}
      </p>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        aria-label={`Enlarge ${selected.name} QR code`}
        className="group mx-auto block w-full max-w-64 cursor-zoom-in overflow-hidden rounded-xl border border-gold-dark/60 bg-white shadow-sm"
      >
        <img key={selected.qr} src={selected.qr} alt={`${selected.name} gift QR code`} className="aspect-square w-full" />
        <span className="flex items-center justify-center gap-2 pb-3 text-xs font-medium text-imperial-red-dark group-hover:underline">
          <Expand size={14} aria-hidden="true" />
          Enlarge QR code
        </span>
      </button>
      <p className="mx-auto my-4 max-w-xs text-balance text-sm leading-relaxed text-ink-muted">
        Scan the code or save it to use in your payment app.
      </p>
      {saveLink}
      <p className="mt-3 text-xs text-ink-muted">Transfer fees may apply.</p>

      <dialog
        ref={dialog}
        aria-labelledby="gift-qr-title"
        className="fixed inset-0 m-auto w-[96vw] max-w-lg rounded-2xl border border-gold-dark bg-white text-ink backdrop:bg-black/75"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="py-5">
          <button
            type="button"
            className="absolute top-2 right-2 grid size-11 cursor-pointer place-items-center rounded-full text-imperial-red-dark hover:bg-imperial-red/5"
            onClick={() => dialog.current?.close()}
            aria-label="Close enlarged QR code"
          >
            <X size={22} aria-hidden="true" />
          </button>
          <h3 id="gift-qr-title" className="text-xl font-semibold text-imperial-red-dark">{selected.name}</h3>
          <p className="mt-1 text-sm">{selected.recipient}</p>
          <img key={selected.qr} src={selected.qr} alt={`${selected.name} gift QR code`} className="mx-auto w-full max-h-[64dvh] object-contain" />
          {saveLink}
        </div>
      </dialog>
    </div>
  );
}
