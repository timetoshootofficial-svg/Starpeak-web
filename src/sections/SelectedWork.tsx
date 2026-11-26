import { SELECTED_WORK, type Film } from '@/config/portfolio'
import { resolveFilms } from '@/lib/server/films'
import { FilmCard } from '@/components/FilmCard'

/** Seconds for one full loop of each column. Different speeds keep the wall from feeling mechanical. */
const SPEEDS = [70, 85, 75, 90]

/** Shown columns per screen size: 2 on phones, 3 on tablets and small laptops, 4 on desktops. */
const COLUMN_VISIBILITY = ['', '', 'hidden sm:block', 'hidden lg:block']

/**
 * Every column holds every reel, starting at a different point, so no reel is
 * hidden on smaller screens. The list is repeated until it is tall enough,
 * then doubled so the CSS loop (translate -50%) is seamless.
 */
function columnFilms(films: Film[], column: number): Film[] {
  if (films.length === 0) return []
  const offset = Math.round((column * films.length) / SPEEDS.length)
  let rotated = [...films.slice(offset), ...films.slice(0, offset)]
  while (rotated.length < 4) rotated = [...rotated, ...rotated]
  return rotated
}

export async function SelectedWork() {
  const films = await resolveFilms(SELECTED_WORK)
  const hasPlaceholders = films.some((f) => f.placeholder)
  return (
    <section id="work" aria-labelledby="work-title" className="overflow-hidden rounded-[32px] bg-espresso py-18 text-cream sm:rounded-[50px] sm:py-28">
      <div className="container-page flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <p className="eyebrow text-cream/70">AI Ad Films</p>
            <h2 id="work-title" className="heading-xl">Selected Work</h2>
          </div>
          <p className="max-w-[340px] text-sm text-cream/70">
            {hasPlaceholders
              ? 'Placeholder reels, to be replaced with portfolio films. Tap any reel to play.'
              : 'Tap any reel to play it with sound.'}
          </p>
        </div>

        <div className="film-wall relative grid h-[560px] grid-cols-2 gap-3 overflow-hidden sm:h-[640px] sm:gap-4 sm:grid-cols-3 lg:h-[720px] lg:grid-cols-4">
          {SPEEDS.map((speed, col) => {
            const list = columnFilms(films, col)
            return (
              <div key={col} className={`min-w-0 ${COLUMN_VISIBILITY[col]}`}>
                <div
                  className={`reel-track flex flex-col gap-3 pb-3 sm:gap-4 sm:pb-4 ${col % 2 === 1 ? 'reel-down' : ''}`}
                  style={{ animationDuration: `${speed}s` }}
                >
                  {[...list, ...list].map((film, i) => (
                    <FilmCard
                      key={`${col}-${film.id}-${i}`}
                      film={film}
                      index={i + col}
                      // Only the first copy in the first column is announced/focusable; the rest repeat it.
                      decorative={col > 0 || i >= list.length}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
