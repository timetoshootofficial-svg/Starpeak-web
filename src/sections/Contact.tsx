'use client'

import { Suspense, useEffect, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { getPackage } from '@/shared/config/packages'
import {
  PACKAGE_CHOICES,
  TIMELINE_OPTIONS,
  validateProjectInquiry,
  type FieldErrors,
  type ProjectInquiryInput,
} from '@/shared/validation'
import { ApiError, api } from '@/lib/api'
import { SITE, isPlaceholder, whatsappLink } from '@/config/site'
import { Honeypot, SelectField, TextArea, TextField } from '@/components/FormControls'
import { ArrowRight } from '@/components/Icons'

const EMPTY = {
  name: '',
  companyName: '',
  email: '',
  phone: '',
  selectedPackage: '',
  projectDescription: '',
  preferredTimeline: '',
}

const STEPS = ['Share a few details about your brand', 'Continue the chat with us on WhatsApp', 'Plan your ad film together']

/** The message that is pre-filled in WhatsApp, so the team sees the whole brief at once. */
function whatsappMessage(d: ProjectInquiryInput, reference: string | null): string {
  return [
    `Hi ${SITE.name}, I'd like a free consultation.`,
    '',
    `Name: ${d.name}`,
    `Brand: ${d.companyName}`,
    `Email: ${d.email}`,
    `Package: ${d.selectedPackage}`,
    `Timeline: ${d.preferredTimeline}`,
    '',
    `About the project: ${d.projectDescription}`,
    ...(reference ? ['', `Ref: ${reference}`] : []),
  ].join('\n')
}

/**
 * Reads ?package= from the URL (set by the pricing cards) and pre-selects it.
 * Kept in its own small component behind Suspense, so the rest of the section
 * is rendered on the server and links to /#contact always find it.
 */
function PackageFromUrl({ onPackage }: { onPackage: (name: string) => void }) {
  const params = useSearchParams()
  useEffect(() => {
    const pkg = getPackage(params?.get('package') || '')
    if (pkg) onPackage(pkg.name)
  }, [params, onPackage])
  return null
}

export function Contact() {
  const [fields, setFields] = useState(EMPTY)
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<{ waUrl: string } | null>(null)

  const hasWhatsApp = !!SITE.contact.whatsappNumber

  const [pickPackage] = useState(() => (name: string) => setFields((f) => ({ ...f, selectedPackage: name })))

  const set = (key: keyof typeof EMPTY) => (e: { target: { value: string } }) =>
    setFields((f) => ({ ...f, [key]: e.target.value }))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setFormError('')
    const result = validateProjectInquiry(fields)
    if (!result.ok) {
      setErrors(result.errors)
      return
    }
    setErrors({})
    setSending(true)

    // 1. Keep a copy of the enquiry, so no lead is lost.
    let reference: string | null = null
    try {
      const res = await api.post<{ reference: string }>('/api/project/inquiry', { ...result.data, website: honeypot })
      reference = res.reference
    } catch (err) {
      if (err instanceof ApiError && (err.status === 400 || err.status === 422)) {
        if (err.fieldErrors) setErrors(err.fieldErrors)
        setFormError(err.message)
        setSending(false)
        return
      }
      // Saving failed for another reason. With WhatsApp the brief still reaches us,
      // so carry on; without it, ask the visitor to try again.
      if (!hasWhatsApp) {
        setFormError(`We couldn't send your details right now. Please try again, or email us at ${SITE.contact.email}.`)
        setSending(false)
        return
      }
    }

    // 2. Hand over to WhatsApp with the brief already typed.
    const waUrl = whatsappLink(whatsappMessage(result.data, reference))
    setDone({ waUrl })
    setSending(false)
    if (waUrl) window.location.assign(waUrl)
  }

  const igPlaceholder = isPlaceholder(SITE.contact.instagramHandle) || !SITE.contact.instagramUrl
  const chatUrl = whatsappLink()

  return (
    <section id="contact" aria-labelledby="contact-title" className="pb-20 sm:pb-34">
      <Suspense fallback={null}>
        <PackageFromUrl onPackage={pickPackage} />
      </Suspense>
      <div className="container-page flex flex-col gap-14 border-t border-espresso/15 pt-16 sm:pt-24 lg:flex-row lg:gap-20">
        <div className="flex flex-col gap-6 lg:max-w-[420px] lg:flex-[1_1_300px]">
          <p className="eyebrow text-espresso/70">Free Consultation</p>
          <h2 id="contact-title" className="heading-xl">Let's Discuss Your Brand.</h2>
          <p className="text-espresso/75">
            Tell us about your brand and the film you have in mind. Then continue the conversation with us directly on
            WhatsApp. It's free, with no commitment.
          </p>
          <ol className="flex flex-col gap-3.5 text-[15px] text-espresso/85">
            {STEPS.map((s, i) => (
              <li key={s} className="flex gap-3.5">
                <span className="tabular-nums text-espresso/65">0{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <dl className="mt-2 border-t border-espresso/15">
            {chatUrl && (
              <div className="flex justify-between gap-4 border-b border-espresso/15 py-4">
                <dt className="text-[13px] text-espresso/70">WhatsApp</dt>
                <dd className="text-[15px]">
                  <a className="link" href={chatUrl} target="_blank" rel="noopener noreferrer">Chat with us</a>
                </dd>
              </div>
            )}
            <div className="flex justify-between gap-4 border-b border-espresso/15 py-4">
              <dt className="text-[13px] text-espresso/70">Email</dt>
              <dd className="text-[15px]">
                {isPlaceholder(SITE.contact.email) ? SITE.contact.email : <a className="link" href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-espresso/15 py-4">
              <dt className="text-[13px] text-espresso/70">Instagram</dt>
              <dd className="text-[15px]">
                {igPlaceholder ? SITE.contact.instagramHandle : (
                  <a className="link" href={SITE.contact.instagramUrl} target="_blank" rel="noopener noreferrer">{SITE.contact.instagramHandle}</a>
                )}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:flex-[1.4_1_460px]">
          {done ? (
            <div role="status" className="flex flex-col gap-4 rounded-2xl border border-espresso/15 p-8">
              <p className="eyebrow text-espresso/70">Details received</p>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em]">Thank you, {fields.name.split(' ')[0]}.</h3>
              {done.waUrl ? (
                <>
                  <p className="text-espresso/85">
                    We're opening WhatsApp with your details already typed. Just press send, and we'll reply there.
                  </p>
                  <div>
                    <a href={done.waUrl} className="btn-dark min-h-13 px-8">
                      Open WhatsApp <ArrowRight />
                    </a>
                  </div>
                </>
              ) : (
                <p className="text-espresso/85">We've received your details. We'll contact you shortly to set up your free consultation.</p>
              )}
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate aria-label="Free consultation" className="relative flex flex-col gap-5">
              <Honeypot value={honeypot} onChange={setHoneypot} />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField label="Name" autoComplete="name" value={fields.name} onChange={set('name')} error={errors.name} />
                <TextField label="Company or Brand Name" autoComplete="organization" value={fields.companyName} onChange={set('companyName')} error={errors.companyName} />
                <TextField label="WhatsApp Number" type="tel" autoComplete="tel" placeholder="+91" value={fields.phone} onChange={set('phone')} error={errors.phone} />
                <TextField label="Email" type="email" autoComplete="email" value={fields.email} onChange={set('email')} error={errors.email} />
                <SelectField label="Package" options={PACKAGE_CHOICES} placeholder="Choose a package" value={fields.selectedPackage} onChange={set('selectedPackage')} error={errors.selectedPackage} />
                <SelectField label="Preferred Timeline" options={TIMELINE_OPTIONS} placeholder="Choose a timeline" value={fields.preferredTimeline} onChange={set('preferredTimeline')} error={errors.preferredTimeline} />
              </div>
              <TextArea
                label="About Your Brand and Film"
                rows={5}
                placeholder="Your brand, the product or story, and what the film should achieve."
                value={fields.projectDescription}
                onChange={set('projectDescription')}
                error={errors.projectDescription}
              />
              <p className="text-[13px] text-espresso/75">
                The consultation is free. Scope and timeline are agreed with you before any work begins. See our{' '}
                <Link href="/privacy-policy" className="link">Privacy Policy</Link>.
              </p>
              {formError && <p role="alert" className="rounded-[10px] bg-espresso/5 p-3 text-sm font-medium">{formError}</p>}
              <div>
                <button type="submit" className="btn-dark min-h-13 px-8" disabled={sending}>
                  {sending ? 'Sending…' : hasWhatsApp ? 'Continue on WhatsApp' : 'Book Free Consultation'}
                  {!sending && <ArrowRight />}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
