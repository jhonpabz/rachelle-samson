import { SectionCard } from './SectionCard';
import { entourage } from '../data/weddingData';
import type { EntourageSection, Sponsor } from '../types';
import { Lantern } from './decorations/Lantern';
import { CloudMotif } from './decorations/CloudMotif';

/**
 * Entourage — Alternating red & gold themed cards on a soft cream band
 * with red section header accents.
 */
export function Entourage() {
  return (
    <div className="relative py-16 sm:py-24 paper-texture overflow-hidden">
      {/* Subtle side decorations */}
      <Lantern
        className="absolute top-6 left-2 opacity-50 hidden lg:block"
        size={32}
        delay={0.4}
      />
      <Lantern
        className="absolute top-6 right-2 opacity-50 hidden lg:block"
        size={32}
        delay={1}
      />
      <CloudMotif className="absolute top-1/3 left-0 w-20 text-imperial-red/10 hidden md:block" />
      <CloudMotif className="absolute bottom-1/4 right-0 w-16 text-imperial-red/10 hidden md:block" />

      <div className="text-center px-4 mb-12">
        <p className="font-display text-xs sm:text-sm tracking-[0.3em] uppercase text-gold mb-2">
          With Love
        </p>
        <h2 className="font-display text-2xl sm:text-3xl text-imperial-red">
          The Entourage
        </h2>
        <div className="mt-4 mx-auto h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <p className="mt-3 text-gold font-display text-2xl select-none" aria-hidden="true">
          囍
        </p>
      </div>

      <div className="space-y-10">
        {entourage.map((group, groupIndex) => {
          // Alternate red / parchment cards for visual rhythm
          const red = groupIndex % 2 === 0;

          return (
            <SectionCard key={group.id} variant={red ? 'red' : 'parchment'}>
              <header className={`text-center mb-6 ${red ? 'text-gold' : 'text-imperial-red'}`}>
                <h3 className="font-display text-xl sm:text-2xl text-balance">{group.title}</h3>
                {group.subtitle && (
                  <p className="mt-1 text-sm tracking-wide opacity-80">{group.subtitle}</p>
                )}
                <div className="mt-3 flex items-center justify-center gap-2 text-gold-dark" aria-hidden="true">
                  <span className="h-px w-10 bg-gradient-to-r from-transparent to-current" />
                  <span className="size-1.5 rotate-45 bg-current" />
                  <span className="h-px w-10 bg-gradient-to-l from-transparent to-current" />
                </div>
              </header>

              {'members' in group ? (
                <ul className="divide-y divide-gold/20 text-center font-serif text-[17px] sm:text-lg leading-snug text-[#FFF8E7]">
                  {group.members.map((member) => (
                    <li
                      key={Array.isArray(member) ? member.join(' & ') : member}
                      className="py-3 first:pt-0 last:pb-0 text-balance"
                    >
                      <SponsorNames member={member} red={red} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className={`divide-y text-center font-serif text-base sm:text-lg leading-snug text-balance ${
                  red ? 'text-[#FFF8E7] divide-gold/25' : 'text-ink divide-gold-dark/40'
                }`}>
                  {group.sections.map((section) => (
                    <div key={sectionKey(section)} className="py-5 first:pt-0 last:pb-0">
                      <RoleSection section={section} red={red} />
                    </div>
                  ))}
                </div>
              )}
            </SectionCard>
          );
        })}
      </div>
    </div>
  );
}

function sectionKey(section: EntourageSection) {
  if ('sponsors' in section) return section.role;
  if ('pairs' in section) return section.roles[0];
  return section.columns[0].role;
}

function SponsorNames({ member, red }: { member: Sponsor; red: boolean }) {
  if (typeof member === 'string') return member;

  return (
    <div className={`grid items-center sm:gap-4 ${
      red ? 'sm:grid-cols-[1fr_auto_1fr]' : 'sm:flex sm:justify-center'
    }`}>
      <span className="sm:text-right">{member[0]}</span>
      <span className={`flex items-center justify-center gap-2 text-lg italic leading-none ${red ? 'text-gold' : 'text-imperial-red'}`}>
        <span className="h-px w-6 bg-current opacity-40 sm:hidden" />
        &amp;
        <span className="h-px w-6 bg-current opacity-40 sm:hidden" />
      </span>
      <span className="sm:text-left">{member[1]}</span>
    </div>
  );
}

function RoleSection({ section, red }: { section: EntourageSection; red: boolean }) {
  const label = `font-body text-xs font-semibold uppercase tracking-widest text-balance ${
    red ? 'text-gold' : 'text-imperial-red-dark'
  }`;

  if ('sponsors' in section) {
    return (
      <>
        <h4 className={`mb-2 ${label}`}>{section.role}</h4>
        <SponsorNames member={section.sponsors} red={red} />
      </>
    );
  }

  if ('pairs' in section) {
    return (
      <table className="w-full table-fixed">
        <thead>
          <tr>
            {section.roles.map((role) => (
              <th key={role} scope="col" className={`px-1 pb-2 ${label}`}>{role}</th>
            ))}
          </tr>
        </thead>
        <tbody className="max-sm:divide-y max-sm:divide-gold-dark/20">
          {section.pairs.map(([left, right]) => (
            <tr key={left}>
              <td className="px-2 py-2 sm:py-1 border-r border-gold-dark/40">{left}</td>
              <td className="px-2 py-2 sm:py-1">{right}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  const count = section.columns.length;
  const layout = count === 3 ? 'sm:grid-cols-3' : count === 2 ? 'min-[440px]:grid-cols-2' : '';
  return (
    <div className={`grid gap-4 ${layout}`}>
      {section.columns.map(({ role, names }) => (
        <div key={role}>
          <h4 className={`mb-2 ${label}`}>{role}</h4>
          <ul className={`grid gap-x-4 gap-y-1.5 ${count === 1 && names.length > 1 ? 'min-[440px]:grid-cols-2' : ''}`}>
            {names.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
