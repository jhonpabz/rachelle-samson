import { weddingVerse } from '../data/weddingData';

export function WeddingVerse() {
  return (
    <figure lang="en" className="paper-texture px-5 pb-14 text-center sm:pb-20">
      <div aria-hidden="true" className="mb-5 flex items-center justify-center gap-4 text-[#ad7924]">
        <span className="h-px w-20 bg-linear-to-r from-transparent to-current sm:w-32" />
        <svg width="56" height="42" viewBox="0 0 56 42" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="20" cy="25" r="13" />
          <circle cx="36" cy="25" r="13" />
          <path d="M28 2v6m-8-4 3 5m13-5-3 5" strokeLinecap="round" />
        </svg>
        <span className="h-px w-20 bg-linear-to-l from-transparent to-current sm:w-32" />
      </div>
      <blockquote className="font-serif text-[clamp(1.25rem,5.6vw,1.875rem)] leading-[1.5] tracking-wide text-[#681527] italic">
        {weddingVerse.lines.map((line) => (
          <p key={line} className="whitespace-pre-line sm:whitespace-normal">{line}</p>
        ))}
      </blockquote>
      <figcaption className="mt-5 font-display text-sm font-semibold tracking-[0.18em] text-imperial-red-dark uppercase">
        {weddingVerse.reference}
      </figcaption>
    </figure>
  );
}
