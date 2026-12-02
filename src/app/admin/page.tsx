import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { adminConfigured, isAdmin } from '@/lib/server/admin-auth'
import { LEAD_STATUSES, adminStore, type AdminStore, type HeroFilmRow, type Lead, type LeadCounts } from '@/lib/server/admin-store'
import { resolveFilms } from '@/lib/server/films'
import { rowToFilm } from '@/lib/server/hero-films'
import { logout } from './actions'
import { AddFilmForm } from './AddFilmForm'
import { FilmRow } from './FilmRow'
import { LeadStatusSelect } from './LeadStatusSelect'
import { LoginForm } from './LoginForm'

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

const dateFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

function errorText(err: unknown): string {
  return (err as { message?: string } | null)?.message ?? String(err)
}

function Shell({ children }: { children: ReactNode }) {
  return <main id="main" className="container-page py-10 sm:py-14">{children}</main>
}

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-[560px] flex-col gap-3 rounded-2xl border border-espresso/15 p-8">
      <h1 className="font-display text-2xl font-semibold tracking-[-0.02em]">{title}</h1>
      <div className="flex flex-col gap-2 text-espresso/80">{children}</div>
    </div>
  )
}

/** WhatsApp chat link for a lead's number (10-digit numbers are treated as Indian). */
function leadWhatsApp(lead: Lead): string {
  let digits = lead.phone.replace(/\D/g, '')
  if (digits.length === 10) digits = `91${digits}`
  const hello = `Hi ${lead.name.split(' ')[0]}, this is STARPEAK Media, following up on your enquiry for ${lead.company_name}.`
  return `https://wa.me/${digits}?text=${encodeURIComponent(hello)}`
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-espresso/15 p-5">
      <span className="text-[13px] text-espresso/70">{label}</span>
      <span className="font-display text-4xl font-semibold tabular-nums tracking-[-0.03em]">{value}</span>
    </div>
  )
}

async function LeadsTab({ store }: { store: AdminStore }) {
  let counts: LeadCounts
  let leads: Lead[]
  try {
    ;[counts, leads] = await Promise.all([store.countLeads(), store.listLeads(200)])
  } catch (err) {
    return <p role="alert" className="rounded-xl bg-espresso/5 p-4 text-sm">Could not load leads: {errorText(err)}</p>
  }
  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Total leads" value={counts.total} />
        <Stat label="Today" value={counts.today} />
        <Stat label="Last 7 days" value={counts.week} />
        <Stat label="New (not contacted)" value={counts.fresh} />
      </div>

      {leads.length === 0 ? (
        <p className="text-espresso/75">No leads yet. When someone fills in the consultation form, they appear here.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {leads.map((lead) => (
            <li key={lead.id} className="flex flex-col gap-4 rounded-2xl border border-espresso/15 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <p className="font-display text-lg font-semibold tracking-[-0.02em]">
                    {lead.name} <span className="font-sans text-base font-normal text-espresso/70">· {lead.company_name}</span>
                  </p>
                  <p className="text-xs text-espresso/65">
                    {dateFormat.format(new Date(lead.created_at))} · {lead.inquiry_reference}
                  </p>
                </div>
                <LeadStatusSelect id={lead.id} status={lead.status} options={LEAD_STATUSES} />
              </div>
              <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div><dt className="text-xs text-espresso/65">WhatsApp / phone</dt><dd><a className="link" href={leadWhatsApp(lead)} target="_blank" rel="noopener noreferrer">{lead.phone}</a></dd></div>
                <div className="min-w-0"><dt className="text-xs text-espresso/65">Email</dt><dd className="truncate"><a className="link" href={`mailto:${lead.email}`}>{lead.email}</a></dd></div>
                <div><dt className="text-xs text-espresso/65">Package</dt><dd>{lead.selected_package}</dd></div>
                <div><dt className="text-xs text-espresso/65">Timeline</dt><dd>{lead.preferred_timeline}</dd></div>
              </dl>
              <p className="whitespace-pre-line rounded-xl bg-espresso/[0.04] p-3 text-sm leading-relaxed">{lead.project_description}</p>
            </li>
          ))}
        </ul>
      )}
      {counts.total > leads.length && <p className="text-sm text-espresso/70">Showing the latest {leads.length} of {counts.total} leads.</p>}
    </div>
  )
}

async function FilmsTab({ store }: { store: AdminStore }) {
  let rows: HeroFilmRow[]
  try {
    rows = await store.listFilms()
  } catch (err) {
    return (
      <div role="alert" className="flex flex-col gap-2 rounded-xl bg-espresso/5 p-4 text-sm">
        <p className="font-medium">Could not load films: {errorText(err)}</p>
        <p>
          If this is the first time, create the films table: open Supabase → SQL Editor, run the SQL in{' '}
          <code>supabase/migrations/20261202000000_hero_films.sql</code>, then reload this page.
        </p>
      </div>
    )
  }
  const resolved = await resolveFilms(rows.map(rowToFilm))
  const live = rows.filter((r) => r.is_published).length
  return (
    <div className="flex flex-col gap-8">
      <AddFilmForm />
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">Hero films</h2>
          <p className="text-sm text-espresso/70">
            {live} live of {rows.length} · Only <strong>Live</strong> films play on the home page, in this order.
          </p>
        </div>
        {rows.length === 0 ? (
          <p className="text-espresso/75">No films yet. Add a Vimeo or YouTube link above.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {rows.map((row, i) => (
              <FilmRow
                key={row.id}
                film={row}
                poster={resolved[i]?.poster}
                position={i + 1}
                isFirst={i === 0}
                isLast={i === rows.length - 1}
              />
            ))}
          </ul>
        )}
        {rows.length > 0 && live === 0 && (
          <p role="status" className="rounded-xl bg-espresso/5 p-3 text-sm">
            No film is live, so the home page hero shows no film wall. Switch at least one film to Live.
          </p>
        )}
      </div>
    </div>
  )
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  if (!adminConfigured()) {
    return (
      <Shell>
        <Notice title="Admin isn't switched on yet">
          <p>Add an environment variable in Vercel → Settings → Environment Variables:</p>
          <p><code>ADMIN_PASSWORD</code> = a strong password (at least 8 characters).</p>
          <p>Then redeploy and open this page again.</p>
        </Notice>
      </Shell>
    )
  }

  if (!(await isAdmin())) {
    return (
      <Shell>
        <LoginForm />
      </Shell>
    )
  }

  const store = adminStore()
  if (!store) {
    return (
      <Shell>
        <Notice title="Database not connected">
          <p>Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Vercel, then redeploy.</p>
        </Notice>
      </Shell>
    )
  }

  const tab = (await searchParams).tab === 'films' ? 'films' : 'leads'
  const tabClass = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-full px-5 text-sm font-medium ${active ? 'bg-espresso text-cream' : 'border border-espresso/20'}`

  return (
    <Shell>
      <div className="flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="eyebrow text-espresso/70">Admin</p>
            <h1 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">STARPEAK Dashboard</h1>
          </div>
          <form action={logout}>
            <button type="submit" className="btn-outline min-h-11 px-5 text-sm">Sign out</button>
          </form>
        </div>

        {store.demo && (
          <p role="status" className="rounded-xl bg-espresso/5 p-3 text-sm">
            Demo data: the database isn't connected on this computer, so changes here are not saved anywhere.
          </p>
        )}

        <nav aria-label="Admin sections" className="flex gap-2">
          <Link href="/admin" className={tabClass(tab === 'leads')} aria-current={tab === 'leads' ? 'page' : undefined}>Leads</Link>
          <Link href="/admin?tab=films" className={tabClass(tab === 'films')} aria-current={tab === 'films' ? 'page' : undefined}>Hero films</Link>
        </nav>

        {tab === 'leads' ? <LeadsTab store={store} /> : <FilmsTab store={store} />}
      </div>
    </Shell>
  )
}
