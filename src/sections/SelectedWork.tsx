import { CASE_STUDY } from '@/config/case-study'
import type { Film } from '@/config/portfolio'
import { resolveFilms } from '@/lib/server/films'
import { FilmCard } from '@/components/FilmCard'
import { FlowArrow } from '@/components/FlowArrow'
import { Reveal } from '@/components/Reveal'
import { RunningCounter } from '@/components/RunningCounter'

function TrendUp({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 17l6-6 4 4 8-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 7h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** A phone frame drawn in CSS, holding the 9:16 Instagram insights screenshot. */
function PhoneProof() {
  const { proof } = CASE_STUDY
  return (
    <figure className="mx-auto flex w-full max-w-[230px] flex-col gap-4">
      <div className="relative rounded-[34px] border border-cream/25 bg-espresso p-2 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)]">
        {!proof.image && (
          <span aria-hidden="true" className="absolute left-1/2 top-3.5 z-10 h-1.5 w-14 -translate-x-1/2 rounded-full bg-cream/25" />
        )}
        <div className="relative aspect-[9/16] overflow-hidden rounded-[26px] bg-cream/5">
          {proof.image ? (
            <img src={proof.image} alt={proof.imageAlt} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
          ) : (
            <div className="tone-3 absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-cream/75">Instagram insights</span>
              <span className="text-[11px] text-cream/60">Screenshot (9:16) goes here</span>
            </div>
          )}
        </div>
      </div>
      <figcaption className="grid grid-cols-2 gap-2 text-center">
        {proof.stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-cream/15 px-2 py-2.5">
            <div className="font-display text-lg font-semibold tracking-[-0.02em]">{s.value}</div>
            <div className="text-[11px] text-cream/70">{s.label}</div>
          </div>
        ))}
      </figcaption>
    </figure>
  )
}

function LeadsCard() {
  const { leads } = CASE_STUDY
  return (
    <div className="mx-auto flex w-fit min-w-[190px] flex-col items-center gap-3 rounded-3xl bg-cream px-7 py-6 text-center text-espresso">
      <div className="flex items-center gap-2.5">
        <span className="lead-pulse flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-cream">
          <TrendUp size={20} />
        </span>
        <p className="eyebrow text-espresso/75">{leads.label}</p>
      </div>
      <p className="font-display text-[64px] font-semibold leading-[0.9] tracking-[-0.04em]">
        <RunningCounter max={leads.counterMax} stepMs={leads.counterStepMs} />
        <span className="sr-only">Leads keep coming in</span>
      </p>
      <p className="whitespace-nowrap text-sm text-espresso/80">{leads.detail}</p>
      {leads.period && <p className="text-xs text-espresso/70">{leads.period}</p>}
    </div>
  )
}

/** "From Film to Leads": one film → its Instagram results → the enquiries it brought. */
export async function SelectedWork() {
  const [film] = await resolveFilms([{ ...CASE_STUDY.film } as Film])
  return (
    <section id="work" aria-labelledby="work-title" className="overflow-hidden rounded-[32px] bg-espresso py-18 text-cream sm:rounded-[50px] sm:py-28">
      <div className="container-page flex flex-col gap-14">
        <div className="mx-auto flex max-w-[640px] flex-col items-center gap-4 text-center">
          <p className="eyebrow text-cream/70">{CASE_STUDY.eyebrow}</p>
          <h2 id="work-title" className="heading-xl">{CASE_STUDY.title}</h2>
          <p className="text-cream/75">{CASE_STUDY.intro}</p>
        </div>

        <Reveal className="grid items-center gap-4 lg:grid-cols-[minmax(0,1.8fr)_auto_minmax(0,0.62fr)_auto_minmax(0,0.72fr)] lg:gap-5">
          <div className="reveal-step flex flex-col gap-3">
            <FilmCard film={film} index={0} size="lg" />
            <p className="text-center text-sm text-cream/75 lg:text-left">
              <span className="font-medium text-cream">{film.title}</span> · {film.category}
            </p>
          </div>
          <div className="reveal-step"><FlowArrow label={CASE_STUDY.proof.label} /></div>
          <div className="reveal-step"><PhoneProof /></div>
          <div className="reveal-step"><FlowArrow label="Enquiries" /></div>
          <div className="reveal-step"><LeadsCard /></div>
        </Reveal>

        <p className="mx-auto max-w-[560px] text-center text-xs text-cream/65">{CASE_STUDY.disclaimer}</p>
      </div>
    </section>
  )
}
