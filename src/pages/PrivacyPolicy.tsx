import type { ReactNode } from 'react'

const CONTACT_EMAIL = 'thirdactexchange@gmail.com'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-lg font-semibold mb-2">{title}</h2>
      <div className="space-y-2">{children}</div>
    </section>
  )
}

function Email() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent hover:text-accent-dark underline underline-offset-2">
      {CONTACT_EMAIL}
    </a>
  )
}

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen px-4 sm:px-6 py-10">
      <div className="max-w-2xl mx-auto">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            window.location.hash = ''
          }}
          className="text-sm text-accent hover:text-accent-dark underline underline-offset-2"
        >
          ← Back
        </a>

        <div className="bg-panel border border-line rounded-2xl p-6 sm:p-8 mt-4">
          <h1 className="font-serif text-2xl font-semibold mb-1">Privacy Policy</h1>
          <p className="text-xs text-ink-soft mb-6">CareCrew by Third Act Exchange · Last updated 10 December 2026</p>

          <div className="rounded-lg bg-gold-soft border border-gold/30 px-4 py-3 mb-6">
            <p className="text-sm text-ink leading-relaxed">
              <strong>This is an early test version of CareCrew.</strong> We're still finalising our data security
              and privacy practices, so please use placeholder names and general descriptions rather than real
              medical, financial, or identifying details about your parents for now — data may be reset or removed
              as we continue building. By continuing, you understand this is a test build and agree not to enter
              real sensitive information about your parents at this stage.
            </p>
          </div>

          <div className="space-y-6 text-sm text-ink leading-relaxed">
            <Section title="About this policy">
              <p>
                CareCrew is provided by Third Act Exchange (My Care Passport Pty Ltd, ABN 41 609 805 610), referred
                to here as "we", "us" or "our". This policy explains how we collect, use, store and disclose personal
                information when you use CareCrew.
              </p>
              <p>
                We handle personal information in line with the <em>Privacy Act 1988</em> (Cth) and the Australian
                Privacy Principles (APPs). Because CareCrew is used to record health and care information, we treat
                it as covered by the Privacy Act regardless of our business size.
              </p>
            </Section>

            <Section title="What information we collect">
              <p>We collect three kinds of personal information:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <strong>About you, the account holder</strong> — your email address (used to sign you in with a
                  one-time link; we never ask for or store a password), the display name you choose, and which
                  family logs you belong to.
                </li>
                <li>
                  <strong>About the person receiving care</strong> — whatever your family chooses to record in the
                  Care Handbook, logbook, calendar and to do list. This can include their name, date of birth,
                  gender identity, preferred language, religious or cultural preferences, blood type, allergies,
                  health history, medications, mobility and personal care needs, communication needs, daily
                  routine, interests, and photos.
                </li>
                <li>
                  <strong>About other people</strong> — names, phone numbers, email addresses, addresses and
                  relationships of family members, friends, doctors and other care providers that your family
                  records, and records of calls, visits and correspondence with care services (including any
                  photos or documents attached).
                </li>
              </ul>
              <p>
                We also collect limited technical information needed to run the service, such as sign-in session
                details and server logs (for example, IP address and time of access) kept by our hosting providers
                for security and troubleshooting.
              </p>
            </Section>

            <Section title="Sensitive information, including health information">
              <p>
                Much of what families record about the person receiving care — such as health history,
                medications, allergies, religious or cultural preferences and gender identity — is "sensitive
                information" under the Privacy Act. We only collect it with consent and only because it is
                needed to help families coordinate care.
              </p>
              <p>
                By adding sensitive information about someone, you confirm that the person has consented, or that
                you have the authority to provide it on their behalf (for example, as their carer, guardian or
                holder of an enduring power of attorney), or that it is otherwise reasonably necessary for their
                care and they are unable to consent.
              </p>
            </Section>

            <Section title="How we collect it">
              <p>
                We collect information directly from you when you sign up and use CareCrew. Information about the
                person receiving care, and about other people, is entered by family members — not collected from
                those people directly. If you add information about someone, please let them know you use
                CareCrew and point them to this policy where practical.
              </p>
            </Section>

            <Section title="Why we collect, use and disclose it">
              <p>We use personal information only to:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>provide CareCrew — one shared, up-to-date care record for your family;</li>
                <li>sign you in and keep your account and family log secure;</li>
                <li>send you essential service emails, such as sign-in links;</li>
                <li>fix problems, prevent misuse, and improve how the app works; and</li>
                <li>meet our legal obligations.</li>
              </ul>
              <p>
                We do <strong>not</strong> sell personal information, use it for advertising, or share it with
                third parties for their own purposes. We do not send marketing emails unless you opt in, and you
                can opt out at any time.
              </p>
            </Section>

            <Section title="Automated decisions and AI">
              <p>
                CareCrew does not use computer programs to make decisions that could significantly affect anyone's
                rights or interests. Features such as follow-up reminders simply organise information your family
                has entered. CareCrew does not currently use artificial intelligence to analyse your data, and we do
                not use your data to train AI models. If this changes, we will update this policy before the change
                takes effect.
              </p>
            </Section>

            <Section title="Who can see your family's data">
              <p>
                Only people who have joined your family's log using its share code. This is enforced in the
                database itself (Row Level Security), not just in the app. No other family using CareCrew can see
                your data, and there is no public view. Anyone you give your share code to will be able to see and
                edit everything in your family's log, so only share it with people you trust.
              </p>
              <p>
                We may also disclose information if required or authorised by law (for example, a court order), or
                where we reasonably believe it is necessary to lessen or prevent a serious threat to someone's life,
                health or safety.
              </p>
            </Section>

            <Section title="Where your data is stored, and service providers">
              <p>
                Your family's data (database, sign-in and uploaded files) is stored with Supabase in Sydney,
                Australia (region ap-southeast-2). The app is hosted on Vercel. These providers store and transmit
                data on our behalf under their own security commitments and do not use it for their own purposes.
              </p>
              <p>
                Supabase and Vercel are based in the United States. Some limited information — such as server logs,
                and data passing through Vercel's global network when the app loads — may be processed outside
                Australia, and these providers' staff may access systems overseas for support or maintenance. We
                take reasonable steps to ensure these providers protect personal information consistently with the
                APPs.
              </p>
              <p>
                To keep you signed in and save unfinished drafts, CareCrew stores some information in your
                browser's local storage on your own device. Signing out ends your session. We do not use
                advertising or tracking cookies, or third-party analytics.
              </p>
            </Section>

            <Section title="How we protect it">
              <p>
                We take reasonable steps to protect personal information from misuse, interference, loss, and
                unauthorised access, change or disclosure. These include encryption in transit (HTTPS), database
                access controls, sign-in without passwords, and private file storage. No system is completely
                secure, so please keep your email account secure and only share your family's code with people you
                trust.
              </p>
            </Section>

            <Section title="Data breaches">
              <p>
                If a data breach is likely to result in serious harm to anyone whose information we hold, we will
                notify the affected people and the Office of the Australian Information Commissioner (OAIC) as
                required by the Notifiable Data Breaches scheme, and tell you what steps you can take.
              </p>
            </Section>

            <Section title="How long we keep it, and deletion">
              <p>
                We keep data for as long as your family log exists. Family members can delete individual entries,
                appointments, to do items and handbook photos in the app at any time. There is not yet a
                self-service "delete my account" button — to delete your account or your family's whole log, email{' '}
                <Email /> and we will action it within 30 days. Deleted data may remain in our providers' backups for
                a short period before it is overwritten. We may delete data that is no longer needed, and as this is
                a test version, data may be reset.
              </p>
            </Section>

            <Section title="Using a nickname">
              <p>
                You don't need to use your real name — any display name will do. We do need an email address to
                sign you in and keep your family's log secure.
              </p>
            </Section>

            <Section title="Children">
              <p>
                CareCrew is intended for adults aged 18 and over who are coordinating care. It is not designed for
                use by children.
              </p>
            </Section>

            <Section title="Accessing and correcting information">
              <p>
                You can ask to see, correct or delete the personal information we hold about you by emailing{' '}
                <Email />. We will respond within 30 days and there is no charge. If we refuse a request, we will
                explain why in writing.
              </p>
              <p>
                If you are the person receiving care, or someone else whose details have been recorded, you can also
                contact us. Most corrections can be made directly in the app by a member of the family log.
              </p>
            </Section>

            <Section title="Complaints">
              <p>
                If you have a concern about how we have handled personal information, please email <Email />. We
                will acknowledge your complaint within 7 days and aim to resolve it within 30 days.
              </p>
              <p>
                If you are not satisfied with our response, you can complain to the Office of the Australian
                Information Commissioner (OAIC) at{' '}
                <a
                  href="https://www.oaic.gov.au"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent-dark underline underline-offset-2"
                >
                  oaic.gov.au
                </a>{' '}
                or by phoning 1300 363 992.
              </p>
            </Section>

            <Section title="Changes to this policy">
              <p>
                If we change this policy, we'll update the date at the top of this page. We'll tell users about
                significant changes in the app or by email before they take effect.
              </p>
            </Section>

            <Section title="Contact us">
              <p>
                Privacy questions, requests and complaints: <Email />
                <br />
                My Care Passport Pty Ltd (trading as Third Act Exchange), ABN 41 609 805 610
              </p>
            </Section>
          </div>
        </div>
      </div>
    </div>
  )
}
