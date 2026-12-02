import Link from 'next/link'
import { LegalLayout } from '@/components/LegalLayout'
import { SITE } from '@/config/site'
import { PACKAGES, formatInr } from '@/shared/config/packages'
import type { FilmPackage } from '@/shared/config/packages'

/** The package's revision line (e.g. "Two revision rounds"), read from its deliverables. */
function revisionLine(pkg: FilmPackage): string | undefined {
  const items = [...pkg.includes, ...(pkg.groups ?? []).flatMap((g) => g.items)]
  return items.find((item) => /revision/i.test(item))
}

export function Terms() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      intro={`These terms apply when you use this website, request a consultation or work with ${SITE.name} on an advertising film. By using the site, you agree to them.`}
    >
      <h2>1. About us</h2>
      <p>
        This website is operated by {SITE.legal.entityName} (trading as {SITE.name}), an AI
        advertising agency with its registered address at {SITE.legal.address}. &quot;We&quot;,
        &quot;us&quot; and &quot;our&quot; refer to {SITE.name}; &quot;you&quot; and &quot;the
        client&quot; refer to the person or business using our website or services.
      </p>

      <h2>2. Using this website</h2>
      <ul>
        <li>You may use this website to learn about our services and contact us.</li>
        <li>
          Please do not misuse the site, submit false information, attempt to interfere with its
          security, or copy our content, films or designs without permission.
        </li>
        <li>
          Information on the site, including package descriptions and prices, is a general guide and
          may change. The scope agreed in writing for your project takes priority.
        </li>
      </ul>

      <h2>3. Free consultations</h2>
      <p>
        You can request a free consultation through the form on this website. We keep a copy of the
        details you share, and the form then opens a WhatsApp chat with us so that we can continue the
        conversation. The consultation is a discussion about your brand and the film you need. It is
        free, and <strong>it is not a booking</strong>: it does not reserve production time or commit
        either party to a project.
      </p>

      <h2>4. Project confirmation</h2>
      <p>
        <strong>
          Project scope and deliverables will be confirmed in writing before production begins.
        </strong>{' '}
        After we discuss your brief, we will share the agreed scope, deliverables, timeline and
        commercial terms in writing (for example, by email or WhatsApp). A project is confirmed only
        when both of us have agreed to those terms. All prices on this website are in Indian Rupees
        (INR) and are a general guide; the price agreed in writing for your project applies.
      </p>

      <h2>5. Project scope</h2>
      <p>
        We will deliver the work described in the written scope for your project. Anything not
        listed there, such as extra films, longer durations, additional versions, new formats or
        changes to the concept after approval, is outside the scope and may be quoted separately.
        Timelines depend on you providing information, materials and feedback on time.
      </p>

      <h2>6. Revisions</h2>
      <p>The number of revision rounds included depends on your package:</p>
      <ul>
        {PACKAGES.map((pkg) => (
          <li key={pkg.id}>
            <strong>{pkg.name}</strong> ({formatInr(pkg.priceInr)}):{' '}
            {revisionLine(pkg) ?? 'as agreed in writing'}
          </li>
        ))}
      </ul>
      <p>
        A revision round means one consolidated set of feedback on the current version, within the
        approved concept and script. Additional revision rounds, or changes that alter the agreed
        scope, may be quoted separately. Unused revision rounds expire [number] days after delivery.
      </p>

      <h2>7. Your responsibilities</h2>
      <ul>
        <li>Provide accurate and complete information about your business and requirements.</li>
        <li>Supply brand assets (such as logos, product images, fonts and guidelines) on time.</li>
        <li>Give clear, consolidated feedback within [number] days of each delivery.</li>
        <li>
          Make sure you own or have permission to use every material you give us, and that our use of
          it for your project will not infringe anyone else&apos;s rights.
        </li>
        <li>Give approvals at each agreed stage, such as the concept, script and final film.</li>
      </ul>

      <h2>8. Intellectual property</h2>
      <ul>
        <li>
          Once the project is completed and settled, [ownership of / a licence to use] the final delivered film
          passes to you on the terms agreed in writing for your project.
        </li>
        <li>
          {SITE.name} keeps ownership of its pre-existing materials, tools, workflows, templates and
          any concepts, drafts or ideas that are not used in your final film.
        </li>
        <li>You keep ownership of the brand assets and materials you supply to us.</li>
        <li>
          Our films are made using AI tools. You are responsible for checking that the final content
          is suitable for your intended use, and that any claims made in your advertising (for
          example, about your product, prices or results) are accurate and lawful.
        </li>
      </ul>

      <h2>9. Portfolio use</h2>
      <p>
        We may show the work we create for you in our portfolio, website and social media, unless you
        ask us in writing not to. We will not share confidential information you have marked as
        such.
      </p>

      <h2>10. Project cancellation</h2>
      <p>
        If you wish to cancel a confirmed project, please tell us in writing as soon as possible.
        Cancellation is handled as set out in the terms agreed in writing for your project. If you do not respond to our requests for materials or feedback for [number] days, we may
        treat the project as paused or closed. We may cancel a project if the brief requires
        content that is unlawful, misleading or harmful.
      </p>

      <h2>11. Campaign results</h2>
      <p>
        Some packages include campaign strategy support. We will provide this with reasonable care
        and skill, but <strong>results are not guaranteed</strong>. Enquiries, sales and other
        outcomes depend on factors outside our control, including your offer, product quality,
        pricing, location, audience and execution.
      </p>

      <h2>12. Limitation of liability</h2>
      <p>
        We will provide our services with reasonable care and skill. To the extent permitted by
        applicable law, we are not liable for indirect or consequential losses, such as loss of
        profit, revenue or business opportunity, and our total liability for any claim relating to
        a service is limited to the fees agreed for that service. Nothing in these terms
        limits any liability that cannot be limited under applicable law.
      </p>

      <h2>13. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Any dispute will be subject to the
        jurisdiction of the courts at {SITE.legal.jurisdiction}. We encourage you to contact us
        first so that we can try to resolve any concern informally.
      </p>

      <h2>14. Changes to these terms</h2>
      <p>
        We may update these terms from time to time. The version shown on this page, with its
        &quot;Last updated&quot; date, applies from that date. Terms agreed in writing
        for a confirmed project continue to apply to that project.
      </p>

      <h2>15. Contact</h2>
      <p>
        For questions about these terms, email{' '}
        <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a>, use the{' '}
        <Link href="/#contact">consultation form</Link>. Please also read our{' '}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
      <p>
        {SITE.legal.entityName}
        <br />
        {SITE.legal.address}
      </p>
    </LegalLayout>
  )
}
