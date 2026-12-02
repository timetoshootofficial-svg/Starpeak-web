import 'server-only'
import { databaseConfigured } from './env'
import { db } from './supabase'

/** Data behind /admin: consultation leads and the hero film wall. */

export type LeadStatus = 'new' | 'contacted' | 'scope_agreed' | 'closed'

export const LEAD_STATUSES: { value: LeadStatus; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'scope_agreed', label: 'Project agreed' },
  { value: 'closed', label: 'Closed' },
]

export function isLeadStatus(v: string): v is LeadStatus {
  return LEAD_STATUSES.some((s) => s.value === v)
}

export interface Lead {
  id: string
  inquiry_reference: string
  name: string
  company_name: string
  email: string
  phone: string
  selected_package: string
  project_description: string
  preferred_timeline: string
  status: LeadStatus
  created_at: string
}

export interface LeadCounts {
  total: number
  today: number
  week: number
  fresh: number
}

export interface HeroFilmRow {
  id: string
  title: string
  category: string
  video_url: string
  is_published: boolean
  sort_order: number
  created_at: string
}

export type NewFilm = Pick<HeroFilmRow, 'title' | 'category' | 'video_url' | 'is_published'>
export type FilmPatch = Partial<Pick<HeroFilmRow, 'title' | 'category' | 'is_published' | 'sort_order'>>

export interface AdminStore {
  /** True for the in-memory demo store used locally without a database. */
  demo: boolean
  listLeads(limit: number): Promise<Lead[]>
  countLeads(): Promise<LeadCounts>
  setLeadStatus(id: string, status: LeadStatus): Promise<void>
  /** All films, in display order. */
  listFilms(): Promise<HeroFilmRow[]>
  addFilm(film: NewFilm): Promise<void>
  updateFilm(id: string, patch: FilmPatch): Promise<void>
  deleteFilm(id: string): Promise<void>
}

/** Midnight today in India, as an ISO timestamp. */
function istMidnight(): string {
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
  return new Date(`${date}T00:00:00+05:30`).toISOString()
}

function daysAgo(n: number): string {
  return new Date(Date.now() - n * 86_400_000).toISOString()
}

const LEAD_COLUMNS =
  'id, inquiry_reference, name, company_name, email, phone, selected_package, project_description, preferred_timeline, status, created_at'
const FILM_COLUMNS = 'id, title, category, video_url, is_published, sort_order, created_at'

const supabaseStore: AdminStore = {
  demo: false,

  async listLeads(limit) {
    const { data, error } = await db()
      .from('project_inquiries')
      .select(LEAD_COLUMNS)
      .order('created_at', { ascending: false })
      .limit(limit)
    if (error) throw error
    return (data ?? []) as Lead[]
  },

  async countLeads() {
    const base = () => db().from('project_inquiries').select('id', { count: 'exact', head: true })
    const results = await Promise.all([
      base(),
      base().gte('created_at', istMidnight()),
      base().gte('created_at', daysAgo(7)),
      base().eq('status', 'new'),
    ])
    const failed = results.find((r) => r.error)
    if (failed?.error) throw failed.error
    const [total, today, week, fresh] = results.map((r) => r.count ?? 0)
    return { total, today, week, fresh }
  },

  async setLeadStatus(id, status) {
    const { error } = await db().from('project_inquiries').update({ status }).eq('id', id)
    if (error) throw error
  },

  async listFilms() {
    const { data, error } = await db()
      .from('hero_films')
      .select(FILM_COLUMNS)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true })
    if (error) throw error
    return (data ?? []) as HeroFilmRow[]
  },

  async addFilm(film) {
    const films = await this.listFilms()
    const sort_order = films.reduce((max, f) => Math.max(max, f.sort_order), 0) + 1
    const { error } = await db().from('hero_films').insert({ ...film, sort_order })
    if (error) throw error
  },

  async updateFilm(id, patch) {
    const { error } = await db().from('hero_films').update(patch).eq('id', id)
    if (error) throw error
  },

  async deleteFilm(id) {
    const { error } = await db().from('hero_films').delete().eq('id', id)
    if (error) throw error
  },
}

// ── Local demo store ─────────────────────────────────────────────────────────
// Used only by `npm run dev` when Supabase isn't configured, so the admin
// screens can be tried out. Never used in production.

interface DemoData {
  leads: Lead[]
  films: HeroFilmRow[]
}

function demoData(): DemoData {
  const g = globalThis as typeof globalThis & { __starpeakDemo?: DemoData }
  if (!g.__starpeakDemo) {
    const now = Date.now()
    const at = (h: number) => new Date(now - h * 3_600_000).toISOString()
    g.__starpeakDemo = {
      leads: [
        { id: 'demo-1', inquiry_reference: 'INQ-DEMO000001', name: 'Demo Lead', company_name: 'Demo Bakery', email: 'demo@example.com', phone: '+919000000001', selected_package: 'Starter Ad Film', project_description: 'Demo enquiry: a short film for our new cake range.', preferred_timeline: 'Within a month', status: 'new', created_at: at(2) },
        { id: 'demo-2', inquiry_reference: 'INQ-DEMO000002', name: 'Sample Person', company_name: 'Sample Motors', email: 'sample@example.com', phone: '9000000002', selected_package: 'Not sure yet', project_description: 'Demo enquiry: showroom launch film for next month.', preferred_timeline: 'Flexible', status: 'contacted', created_at: at(50) },
      ],
      films: [
        { id: 'demo-film-1', title: 'Your Photos Are Still Breathing', category: 'Brand Story Film', video_url: 'https://vimeo.com/share/261068ba-f022-4b38-8cf8-19fad7dbb053', is_published: true, sort_order: 1, created_at: at(100) },
      ],
    }
  }
  return g.__starpeakDemo
}

const demoStore: AdminStore = {
  demo: true,
  async listLeads(limit) {
    return [...demoData().leads].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, limit)
  },
  async countLeads() {
    const leads = demoData().leads
    const today = istMidnight()
    const week = daysAgo(7)
    return {
      total: leads.length,
      today: leads.filter((l) => l.created_at >= today).length,
      week: leads.filter((l) => l.created_at >= week).length,
      fresh: leads.filter((l) => l.status === 'new').length,
    }
  },
  async setLeadStatus(id, status) {
    const lead = demoData().leads.find((l) => l.id === id)
    if (lead) lead.status = status
  },
  async listFilms() {
    return [...demoData().films].sort((a, b) => a.sort_order - b.sort_order || a.created_at.localeCompare(b.created_at))
  },
  async addFilm(film) {
    const films = demoData().films
    const sort_order = films.reduce((max, f) => Math.max(max, f.sort_order), 0) + 1
    films.push({ ...film, id: `demo-film-${Date.now()}`, sort_order, created_at: new Date().toISOString() })
  },
  async updateFilm(id, patch) {
    const film = demoData().films.find((f) => f.id === id)
    if (film) Object.assign(film, patch)
  },
  async deleteFilm(id) {
    const d = demoData()
    d.films = d.films.filter((f) => f.id !== id)
  },
}

/** The store to use, or null when there is no database (production without Supabase). */
export function adminStore(): AdminStore | null {
  if (databaseConfigured()) return supabaseStore
  if (process.env.NODE_ENV !== 'production') return demoStore
  return null
}
