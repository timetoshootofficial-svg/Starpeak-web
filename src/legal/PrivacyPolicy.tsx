import Link from 'next/link'
import { LegalLayout } from '@/components/LegalLayout'
import { SITE } from '@/config/site'

export function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      intro={`This policy explains what personal information ${SITE.name} collects through this website, why we collect it, how we look after it, and the choices you have.`}
    >
      <h2>1. Who we are</h2>
      <p>
        This website is operated by {SITE.legal.entityName} (trading as {SITE.name}), an AI
        advertising agency based in India. Our registered address is {SITE.legal.address}. In
        this policy, &quot;we&quot;, &quot;us&quot; and &quot;our&quot; refer to {SITE.name}.
      </p>

      <h2>2. Information we collect</h2>
      <p>We only collect information you choose to give us, plus basic technical data needed to run the site:</p>
      <ul>
        <li>
          <strong>Contact details:</strong> your name, email address and phone number.
        </li>
        <li>
          <strong>Business details:</strong> your brand or company name.
        </li>
        <li>
          <strong>Project and consultation details:</strong> what you tell us about your brand,
          project, goals, preferred package and timeline.
        </li>
        <li>
          <strong>Technical data:</strong> standard server logs kept by our hosting provider, such as
          IP address, browser type and the time of a request.
        </li>
      </ul>

      <h3>Free consultation form</h3>
      <p>
        When you fill in the consultation form, we keep a copy of your name, email, WhatsApp number,
        brand name, preferred package and timeline, and the project details you provide. The form
        then opens WhatsApp with these details typed into a message to us. The message is sent only
        when you press send in WhatsApp. Submitting the form does not create a booking.
      </p>

      <h2>3. How we use your information</h2>
      <ul>
        <li>To respond to your consultation request and talk with you about your project.</li>
        <li>To prepare a scope, quote and timeline if you would like to go ahead.</li>
        <li>To send you messages about your consultation or project, by WhatsApp, phone or email.</li>
        <li>To keep business, tax and accounting records.</li>
        <li>To keep the website secure and prevent misuse.</li>
      </ul>
      <p>
        We do not sell your personal information, and we do not use it for third-party advertising.
      </p>

      <h2>4. Service providers we use</h2>
      <h3>Data storage</h3>
      <p>
        Consultation requests are stored in a database hosted by Supabase. Access is limited to
        us and to the systems that run this website.
      </p>

      <h3>WhatsApp</h3>
      <p>
        When you continue the conversation on WhatsApp, your messages are handled by WhatsApp (Meta)
        under its own terms and privacy policy, which you can read at{' '}
        <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
          whatsapp.com/legal/privacy-policy
        </a>
        .
      </p>

      <h3>Email</h3>
      <p>
        If configured, notification emails are sent through an email delivery provider. That provider
        receives only what is needed to deliver the message, such as your name, email address and the
        content of the email.
      </p>

      <h3>Hosting</h3>
      <p>
        This website is hosted on Vercel. Like most hosts, Vercel keeps short-term server logs (such
        as IP addresses and request times) to operate and secure the service.
      </p>

      <h3>Analytics</h3>
      <p>
        We do not currently use analytics or tracking tools on this website. Our fonts are
        self-hosted, so loading the site does not send your data to a font provider. If we add
        analytics in future, we will update this policy first.
      </p>

      <h2>5. Cookies</h2>
      <p>
        We do not set any cookies of our own.
      </p>

      <h2>6. How long we keep your information</h2>
      <ul>
        <li>
          Consultation requests: for [retention period] after our last contact with you, unless you
          ask us to delete them sooner.
        </li>
        <li>
          Records of confirmed projects: for as long as required by law for tax and accounting
          purposes.
        </li>
      </ul>
      <p>When information is no longer needed, we delete it or anonymise it.</p>

      <h2>7. How we protect your information</h2>
      <p>
        We take reasonable technical and organisational measures to protect your information,
        including encrypted connections (HTTPS), and restricted access to our
        database. However, no website or online
        service can be guaranteed to be completely secure.
      </p>

      <h2>8. Your rights</h2>
      <p>
        Subject to applicable Indian law, including the Digital Personal Data Protection Act, 2023,
        you may ask us to:
      </p>
      <ul>
        <li>tell you what personal information we hold about you;</li>
        <li>correct or update information that is inaccurate or incomplete;</li>
        <li>
          delete your information, where we are not required to keep it (for example, for tax
          records);
        </li>
        <li>withdraw consent you have given us, for future processing.</li>
      </ul>
      <p>
        If you have a concern or complaint about how we handle your information, you can raise it
        with us using the contact details below and we will try to resolve it. To protect your
        privacy, we may need to verify your identity before acting on a request.
      </p>

      <h2>9. Children</h2>
      <p>
        Our services are intended for businesses and adults. We do not knowingly collect personal
        information from anyone under 18. If you believe a child has given us their information,
        please contact us and we will delete it.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The &quot;Last updated&quot; date at the top of
        this page shows when it was last changed. Please also read our{' '}
        <Link href="/terms">Terms &amp; Conditions</Link>.
      </p>

      <h2>11. Contact us</h2>
      <p>
        For privacy requests or questions about this policy, email{' '}
        <a href={`mailto:${SITE.legal.privacyEmail}`}>{SITE.legal.privacyEmail}</a>. For anything
        else, email <a href={`mailto:${SITE.contact.email}`}>{SITE.contact.email}</a> or use the{' '}
        <Link href="/#contact">consultation form</Link> on our website.
      </p>
      <p>
        {SITE.legal.entityName}
        <br />
        {SITE.legal.address}
      </p>
    </LegalLayout>
  )
}
