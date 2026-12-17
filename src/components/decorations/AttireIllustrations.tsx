/** Lightweight clothing vectors inspired by the invitation's attire guide. */
export function AttireIllustrations() {
  const outfits = [
    {
      label: 'Barong Tagalog',
      drawing: <>
        <path fill="#F6E7C5" stroke="#C8102E" strokeWidth="1.5" strokeLinejoin="round"
          d="M39 16 20 24Q16 26 15 34L6 94l13 2 9-48-2 60q24 3 48 0l-2-60 9 48 13-2-9-60q-1-8-5-10L61 16z" />
        <path fill="#D9BB84" d="M21 27 28 48l-9 48-4-1 8-48zm58 0-7 21 9 48 4-1-8-48z" />
        <g fill="#FFFAE9" stroke="#C8102E" strokeLinejoin="round">
          <path strokeWidth="1.5" d="M7 86l14 2-2 8-13-2zm86 0-14 2 2 8 13-2zM47 22h6v45l-3 3-3-3z" />
          <path fill="#8B0000" d="M39 12h22L50 25z" />
          <path strokeWidth="2" d="m39 12 11 12-10 7-4-13zm22 0L50 24l10 7 4-13z" />
          <path fill="none" strokeWidth="2.5" d="M6 92l13 2m62 0 13-2M27 106q23 3 46 0" />
        </g>
        <g fill="#A97D39">
          {[29, 39, 49, 59].map(y => <circle key={y} cx="50" cy={y} r="1.5" />)}
        </g>
        {['left', 'right'].map(side => (
          <g key={side} transform={side === 'right' ? 'translate(100 0) scale(-1 1)' : undefined}>
            <path fill="none" stroke="#C39C58" strokeWidth="1.3" d="M44 32v38l6 6M37 34q-6 7 0 16t1 16M28 103l22 1" />
            <path fill="#B88940" d="M36 43q-6-1-6-7 6 2 6 7m-1 6q0-7 7-9-1 7-7 9m4 8q-7 0-8-7 6 1 8 7m-1 12q-6-2-6-8 6 2 6 8" />
          </g>
        ))}
      </>,
    },
    {
      label: 'Cheongsam',
      drawing: <>
        <path fill="#C8102E" d="M44 10h12l2 7 13 7 7 16-12 5-4-9-4 20 8 54H34l8-54-4-20-4 9-12-5 7-16 13-7z" />
        <path fill="#8B0000" d="m58 56 8 54H54l3-28-7 28h-6z" />
        <path d="m44 11 6 8 6-8M50 19l10 12-7 17M59 80l-7 29" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
        <g fill="#D4AF37">
          <circle cx="59" cy="31" r="2" /><circle cx="56" cy="39" r="2" />
          <path d="m44 56 2 4 4 2-4 2-2 4-2-4-4-2 4-2zm8 17 2 3 3 2-3 2-2 3-2-3-3-2 3-2z" />
        </g>
      </>,
    },
    {
      label: 'Formal dress',
      drawing: <>
        <path fill="#C8102E" d="m35 17 8 3q7 8 14 0l8-3 9 8-6 11-8-5-4 17c6 17 17 34 31 53-24 12-50 12-74 0 14-19 25-36 31-53l-4-17-8 5-6-11z" />
        <path fill="#8B0000" d="M44 49c-5 21-12 39-21 53l12 4 13-57zm12 0c5 21 12 39 21 53l-12 4-13-57z" />
        <path d="M44 46h12M43 24q7 7 14 0" fill="none" stroke="#D4AF37" strokeWidth="2" />
        <path d="m50 56-5 49" stroke="#F56A78" strokeWidth="3" strokeLinecap="round" />
      </>,
    },
    {
      label: 'Formal suit',
      drawing: <>
        <path fill="#262626" d="m35 18 15 5 15-5 14 9 10 66-13 3-9-45 3 59H30l3-59-9 45-13-3 10-66z" />
        <path fill="#FFFDF7" d="m37 19 13 4 13-4-13 57z" />
        <path fill="#444" d="m35 18-6 19 11 4-5 8 15 22-9-42zm30 0 6 19-11 4 5 8-15 22 9-42z" />
        <path fill="#262626" d="m43 25 7 3 7-3v9l-7-3-7 3z" />
        <path fill="#D4AF37" d="m61 49 8-2-1 6h-8z" />
        <path d="M50 71v38M34 82h9m14 0h9" stroke="#666" strokeWidth="1.5" />
        <g fill="#D4AF37"><circle cx="53" cy="76" r="1.5" /><circle cx="53" cy="87" r="1.5" /></g>
      </>,
    },
  ];

  return (
    <div className="grid grid-cols-2 min-[512px]:grid-cols-4 gap-x-3 gap-y-5 max-w-md mx-auto mb-8">
      {outfits.map(({ label, drawing }) => (
        <figure key={label} className="flex flex-col items-center gap-2">
          <svg viewBox="0 0 100 120" className="h-24 sm:h-28 w-auto" aria-hidden="true">
            {drawing}
          </svg>
          <figcaption className="text-xs text-ink-muted text-center tracking-wide">{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
