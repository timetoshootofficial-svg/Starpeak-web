import 'server-only'
import { unstable_cache } from 'next/cache'
import { HERO_FILMS, type Film } from '@/config/portfolio'
import { adminStore, type HeroFilmRow } from './admin-store'
import { resolveFilms } from './films'

/** Cache tag for the hero film list; the admin actions expire it on every change. */
export const HERO_FILMS_TAG = 'hero-films'

const readPublished = unstable_cache(
  async (): Promise<HeroFilmRow[] | null> => {
    const store = adminStore()
    if (!store) return null
    return (await store.listFilms()).filter((f) => f.is_published)
  },
  ['hero-films-published'],
  { tags: [HERO_FILMS_TAG], revalidate: 3600 },
)

export function rowToFilm(row: HeroFilmRow): Film {
  return {
    id: row.id,
    title: row.title || 'Untitled film',
    category: row.category,
    description: '',
    videoUrl: row.video_url,
    placeholder: false,
  }
}

/**
 * Films for the hero film wall: the published films from /admin, in order.
 * Falls back to src/config/portfolio.ts when there is no database or the
 * hero_films table hasn't been created yet.
 */
export async function getHeroFilms(): Promise<Film[]> {
  try {
    const rows = await readPublished()
    if (rows) return resolveFilms(rows.map(rowToFilm))
  } catch (err) {
    console.warn('[hero-films] Using films from config:', (err as { message?: string } | null)?.message ?? err)
  }
  return resolveFilms(HERO_FILMS)
}
