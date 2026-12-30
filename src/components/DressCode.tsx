import { SectionCard } from './SectionCard';
import { dressCode } from '../data/weddingData';
import { CloudMotif } from './decorations/CloudMotif';
import { AttireIllustrations } from './decorations/AttireIllustrations';

/**
 * Dress Code — Parchment theme with visual color palette.
 */
export function DressCode() {
  return (
    <div className="relative py-14 sm:py-20 paper-texture overflow-hidden">
      <CloudMotif className="absolute top-10 left-6 w-20 text-imperial-red/10 hidden sm:block" />
      <CloudMotif className="absolute bottom-8 right-8 w-24 text-gold/12 hidden sm:block" />

      <SectionCard variant="parchment">
        <header className="text-center mb-8">
          <p className="font-display text-xs sm:text-sm tracking-[0.3em] uppercase text-gold mb-2">
            Attire
          </p>
          <h2 className="font-display text-2xl sm:text-3xl text-imperial-red">
            {dressCode.title}
          </h2>
          <div className="mt-4 mx-auto h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </header>

        <p className="text-center text-ink-muted text-sm sm:text-[15px] leading-relaxed mb-6 max-w-md mx-auto">
          {dressCode.description}
        </p>

        <p className="text-center text-balance font-display text-sm text-imperial-red/90 mb-8">
          {dressCode.theme}
        </p>

        <ul aria-label="Dress code colors" className="mx-auto mb-8 grid max-w-sm grid-cols-4">
          {dressCode.colors.map((swatch) => (
            <li key={swatch.name} className="flex flex-col items-center gap-2">
              <span
                aria-hidden="true"
                className={`size-10 sm:size-14 rounded-full shadow-sm ${swatch.name === 'White' ? 'border border-ink' : ''}`}
                style={{ backgroundColor: swatch.hex }}
              />
              <span className="font-display text-[11px] sm:text-xs font-semibold uppercase tracking-wide text-ink">
                {swatch.name}
              </span>
            </li>
          ))}
        </ul>

        <AttireIllustrations />

        <div
          className="rounded-lg bg-imperial-red/5 border border-imperial-red/20 px-4 py-3 text-sm text-ink-muted leading-relaxed text-center"
          role="note"
        >
          {dressCode.avoidNote}
        </div>
      </SectionCard>
    </div>
  );
}
