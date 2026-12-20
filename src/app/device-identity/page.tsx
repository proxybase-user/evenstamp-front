import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import CtaSection from '@/components/CtaSection';
import JsonLd from '@/components/JsonLd';
import SectionFrame from '@/components/SectionFrame';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import {
  Callout,
  CardGrid,
  CompareTable,
  FaqList,
  SeoSection,
  StatStrip,
} from '@/components/seo-blocks';
import {
  getBaseUrl,
  getBreadcrumbSchema,
  getFaqSchema,
} from '@/lib/seo-schemas';

const siteUrl = getBaseUrl();
const canonicalUrl = `${siteUrl}/device-identity`;

export const metadata: Metadata = {
  title: 'Device Identity: A Guide for Fraud Teams',
  description:
    'Device identity explained: how sites recognize the same device across browsers, cookie clears, and VPNs, and where identity stops fraud.',
  keywords: [
    'device identity',
    'device intelligence',
    'device ID vs device fingerprint',
    'cross-browser device identity',
    'device fingerprinting',
    'device identity for fraud prevention',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'Device Identity: A Guide for Fraud Teams',
    description:
      'Device identity explained: how sites recognize the same device across browsers, cookie clears, and VPNs, and where identity stops fraud.',
    url: canonicalUrl,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Device Identity: A Guide for Fraud Teams',
    description:
      'Device identity explained: how sites recognize the same device across browsers, cookie clears, and VPNs, and where identity stops fraud.',
  },
};

const FAQ_ITEMS = [
  {
    question: 'Is device identity the same as device fingerprinting?',
    answer:
      'No. A fingerprint is the evidence collected at one moment. Device identity is the resolved identifier that comes from matching fingerprints over time and across browsers.',
  },
  {
    question: 'Does incognito mode stop device identity?',
    answer:
      'Incognito clears cookies and local storage. It does not change the hardware, operating system, graphics stack, or network path. Those signals can still support a match, though confidence depends on the evidence available.',
  },
  {
    question: 'Is device identity legal under GDPR?',
    answer:
      'Device identity can be built in a privacy-preserving way, but the legal analysis depends on what you collect, why, and where you operate. Evenstamp offers first-party proxying and self-hosting to limit data leaving your environment. Talk to your counsel about your specific obligations.',
  },
  {
    question: 'Can device identity link a Chrome session to a Firefox session?',
    answer:
      'It can when the two browsers run on the same hardware and expose enough consistent signals. Cross-browser matching is a probability, not a guarantee, which is why a confidence score matters.',
  },
  {
    question: 'What happens on a shared device?',
    answer:
      'Multiple people using one device can look like one identity. Behavior and account history help separate them, and the risk score lets you apply additional checks instead of a hard block.',
  },
  {
    question: 'How is Evenstamp different from FingerprintJS?',
    answer:
      'Both collect browser signals. Evenstamp focuses on cross-browser identity for abuse prevention, adds network and behavior signals, and offers a self-hosted deployment. The FingerprintJS comparison covers pricing and deployment differences in detail.',
  },
  {
    question: 'Can I self-host Evenstamp?',
    answer:
      'Yes. The Scale / Sovereign plan includes a single-file Docker deployment that runs inside your infrastructure. See the pricing page for plan details.',
  },
];

const SIGNALS: Array<{
  title: string;
  body: ReactNode;
  accent: 'green' | 'blue' | 'yellow' | 'red' | 'purple';
}> = [
  {
    title: 'Hardware and graphics',
    accent: 'green',
    body: (
      <>
        GPU model and driver strings, WebGL capabilities, canvas rendering, and
        audio rendering. These are expensive to spoof consistently across every
        code path a browser exposes.
      </>
    ),
  },
  {
    title: 'Operating system and display',
    accent: 'blue',
    body: (
      <>
        Platform, version, screen geometry, pixel ratio, installed fonts,
        language, and timezone. A Windows machine claiming to be a Mac usually
        disagrees with itself somewhere in this layer.
      </>
    ),
  },
  {
    title: 'Compute and timing',
    accent: 'yellow',
    body: (
      <>
        WebAssembly math results, floating-point behavior, and operation timing.
        Software emulation and virtual GPUs often produce different numbers from
        the hardware they claim to be.
      </>
    ),
  },
  {
    title: 'Behavior',
    accent: 'purple',
    body: (
      <>
        Pointer movement, keystroke timing, form interaction, and navigation
        patterns. Scripts tend to click without approach paths and type at a
        constant cadence.
      </>
    ),
  },
  {
    title: 'Network',
    accent: 'red',
    body: (
      <>
        ASN, TCP characteristics, round-trip timing, TLS fingerprint, and proxy or
        VPN signals. A residential proxy can hide the operator, not the shape of
        the connection.
      </>
    ),
  },
  {
    title: 'Consistency',
    accent: 'green',
    body: (
      <>
        Whether the browser's claims match what the hardware actually does. A
        spoofed browser can fake one layer. Faking all of them at once is harder.
      </>
    ),
  },
];

const USE_CASES: Array<{
  title: string;
  body: ReactNode;
  accent: 'green' | 'blue' | 'yellow' | 'red' | 'purple';
}> = [
  {
    title: 'Fake accounts and multi-accounting',
    accent: 'green',
    body: (
      <>
        One person creates many accounts across browsers, cookie jars, and
        networks. Device identity links the sessions that account-level checks
        treat as strangers. See the{' '}
        <a
          href="/multi-accounting"
          className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
        >
          multi-accounting playbook
        </a>
        .
      </>
    ),
  },
  {
    title: 'Promo and trial abuse',
    accent: 'blue',
    body: (
      <>
        Repeat signups for welcome codes, referral bonuses, or free trials.
        Detecting the device behind the account is more durable than checking the
        email address. See the{' '}
        <a
          href="/free-trial-abuse"
          className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
        >
          free trial abuse playbook
        </a>{' '}
        and{' '}
        <a
          href="/promo-abuse"
          className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
        >
          promo abuse prevention
        </a>
        .
      </>
    ),
  },
  {
    title: 'Bot and scraping traffic',
    accent: 'yellow',
    body: (
      <>
        Automated sessions that present as ordinary browsers. Device integrity,
        behavior, and network signals can separate a script from a shopper.
      </>
    ),
  },
  {
    title: 'Account takeover',
    accent: 'red',
    body: (
      <>
        A login from a device that does not match the account's history. The
        DeviceID gives you a signal that survives a new IP address or a cleared
        cookie.
      </>
    ),
  },
  {
    title: 'AI agent traffic',
    accent: 'purple',
    body: (
      <>
        Autonomous browsers that look like desktop Chrome. Cloud network origin,
        virtual GPUs, and low pointer entropy are useful evidence. See{' '}
        <a
          href="/ai-agent-detection"
          className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
        >
          AI agent detection
        </a>
        .
      </>
    ),
  },
];

export default function DeviceIdentityPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Device Identity', path: '/device-identity' },
  ]);
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Device Identity: What It Is and How Fraud Teams Use It',
    description:
      'How device identity works, how it differs from a device fingerprint, and how fraud teams use it to recognize repeat devices across browsers and networks.',
    url: canonicalUrl,
    datePublished: '2026-11-22',
    dateModified: '2026-12-20',
    author: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    about: [
      'Device identity',
      'Device fingerprinting',
      'Fraud prevention',
      'Bot detection',
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={articleSchema} />
      <SiteHeader />
      <main id="main-content">
        <SectionFrame id="overview">
          <div className="max-w-3xl space-y-5">
            <nav
              aria-label="Breadcrumb"
              className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted"
            >
              <a href="/" className="hover:text-ink">
                Home
              </a>
              <span className="px-2">/</span>
              <span className="text-ink">Device Identity</span>
            </nav>
            <div className="eyebrow">// Device identity</div>
            <h1 className="text-3xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              Device identity, explained for fraud and abuse teams.
            </h1>
            <p className="text-base leading-relaxed text-ink-body">
              Cookies get cleared, email addresses get aliased, and IP addresses
              move behind VPNs and proxies. Each signal can identify a visitor
              for a while, but none of them survives a determined repeat abuser.
            </p>
            <p className="text-base leading-relaxed text-ink-body">
              Device identity is the layer underneath those signals. It asks a
              narrower question: is this the same physical device, even when the
              browser, network, and account have changed?
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#definition" className="button-primary !text-xs !py-2">
                Start with the definition
              </a>
              <a href="/pricing" className="button-secondary !text-xs !py-2">
                Start free trial
              </a>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Last updated 2026-12-20 · Based on public product documentation
            </p>
          </div>
          <div className="mt-8">
            <StatStrip
              stats={[
                {
                  value: '3',
                  label: 'Browsers linked by one DeviceID (Chrome, Safari, Firefox)',
                },
                {
                  value: '0-100',
                  label: 'Risk score returned with every session',
                },
                {
                  value: '<50ms',
                  label: 'Added latency per identification',
                },
                {
                  value: '1 file',
                  label: 'Self-hosted Docker deployment on Scale / Sovereign',
                },
              ]}
            />
          </div>
        </SectionFrame>

        <SeoSection
          id="definition"
          eyebrow="// Definition"
          title="A persistent identifier built from device evidence."
          intro="Device identity is a confidence-scored identifier for a device that visits your site. It is built from signals the device exposes: hardware, operating system, display, fonts, graphics rendering, timing, behavior, and network characteristics. The system combines those signals into a stable ID and updates its confidence as new evidence arrives."
        >
          <CardGrid
            items={[
              {
                title: 'Mobile platform IDs',
                accent: 'green',
                body: (
                  <>
                    Apple's IDFA and Android's GAID identify a device inside the
                    advertising or app ecosystem that issued them. They are useful
                    for mobile attribution and weak for cross-site fraud analysis.
                  </>
                ),
              },
              {
                title: 'Enterprise device identity',
                accent: 'blue',
                body: (
                  <>
                    Directories such as Azure AD identify managed laptops and
                    phones for access control. They answer a different question:
                    is this device allowed on the corporate network?
                  </>
                ),
              },
              {
                title: 'Web fraud device identity',
                accent: 'yellow',
                body: (
                  <>
                    Web teams do not control the operating system or the device
                    inventory. They build identity from browser and network
                    signals, then resolve those signals into a DeviceID that
                    survives cookie clears.
                  </>
                ),
              },
              {
                title: 'Why the distinction matters',
                accent: 'purple',
                body: (
                  <>
                    A vendor may call a browser-attribute hash a device identity.
                    Ask whether it reconciles fingerprints over time, handles
                    collisions, and reports a confidence score. That is the part
                    that helps a fraud decision.
                  </>
                ),
              },
            ]}
          />
          <div className="mt-6">
            <Callout tone="blue" title="The short definition">
              A device fingerprint supplies evidence. Device identity is the
              resolved identifier that comes from reconciling that evidence across
              sessions and browsers.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="device-id-vs-fingerprint"
          eyebrow="// Terminology"
          title="Device ID, device fingerprint, and device identity are not the same thing."
          intro="The words get used interchangeably. They describe different objects, and the difference matters when you evaluate a vendor."
        >
          <CompareTable
            headers={['Term', 'What it is', 'What it is good for']}
            rows={[
              [
                'Device ID',
                'An identifier assigned by a platform or app, such as IDFA, GAID, a hardware serial, or a cookie value',
                'Recognizing a device inside the platform that issued the ID',
              ],
              [
                'Device fingerprint',
                'The set of signals collected at a moment, such as a canvas hash, GPU string, font list, timezone, and audio rendering',
                'Supplying evidence about the device',
              ],
              [
                'Device identity',
                'The resolved identifier produced by matching fingerprints over time and across browsers, with a confidence score',
                'Making fraud decisions when cookies and accounts change',
              ],
            ]}
            caption="A library that hashes browser attributes gives you a fingerprint. A system that matches fingerprints, handles collisions, and reports confidence gives you device identity."
          />
          <div className="mt-6 max-w-3xl text-sm leading-relaxed text-ink-body">
            <p>
              For a full walkthrough of the signals, the matching stages, and
              the questions to ask a vendor, see the{' '}
              <a
                href="/device-fingerprinting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device fingerprinting guide
              </a>
              .
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="why-signals-fail"
          eyebrow="// Why single signals fail"
          title="Cookies, email addresses, and IP addresses each break in a different way."
          intro="Each signal still has value. The problem is treating any single one as identity."
        >
          <CardGrid
            items={[
              {
                title: 'Cookies',
                accent: 'green',
                body: (
                  <>
                    Easy to clear, absent in incognito windows, and blocked across
                    sites by many browsers. A cookie answers who visited this
                    browser before, not who owns the device.
                  </>
                ),
              },
              {
                title: 'Email addresses',
                accent: 'blue',
                body: (
                  <>
                    Aliases, plus-addressing, and disposable domains let one
                    person create many accounts. Email verification proves control
                    of an inbox, not uniqueness of a person.
                  </>
                ),
              },
              {
                title: 'IP addresses',
                accent: 'yellow',
                body: (
                  <>
                    Shared by households, offices, and carrier networks, then
                    changed by VPNs and residential proxies. Blocking an IP can
                    take out real customers along with the abuser.
                  </>
                ),
              },
              {
                title: 'Anti-detect browsers',
                accent: 'red',
                body: (
                  <>
                    Spoof canvas, WebGL, fonts, and other signals to make one
                    machine look like many. The spoofing itself can create
                    inconsistencies that a careful system can detect.
                  </>
                ),
              },
            ]}
          />
        </SeoSection>

        <SeoSection
          id="signals"
          eyebrow="// Signals"
          title="Six layers of evidence behind a durable match."
          intro="Fraud teams rarely rely on one signal. They look for agreement across layers."
        >
          <CardGrid items={SIGNALS} columns={3} />
          <div className="mt-6">
            <Callout tone="yellow" title="Corroborate before you enforce">
              A single odd signal proves little. A cloud ASN plus a software GPU
              plus zero pointer entropy is a much stronger finding.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="use-cases"
          eyebrow="// Use cases"
          title="Where device identity changes the decision."
          intro="The same identifier supports several abuse workflows. Each one needs its own risk threshold."
        >
          <CardGrid items={USE_CASES} columns={3} />
          <div className="mt-6">
            <p className="max-w-3xl text-sm leading-relaxed text-ink-body">
              For an e-commerce-specific view of these workflows, see{' '}
              <a
                href="/ecommerce-fraud-detection"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                e-commerce fraud detection
              </a>
              .
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="how-evenstamp-builds-it"
          eyebrow="// How Evenstamp builds it"
          title="A cross-browser DeviceID with an explainable risk score."
          intro="Evenstamp collects device and browser signals with a JavaScript SDK, encrypts the payload in the browser, and sends it to your backend or ours. The server decrypts the payload, evaluates it against the device's history, and returns a DeviceID plus a risk score from 0 to 100."
        >
          <CompareTable
            headers={['Layer', 'What Evenstamp collects', 'Why it matters']}
            rows={[
              [
                'Browser integrity',
                'Canvas and WebGL rendering, fonts, display metrics, WebAssembly math',
                'Cheap spoofing tools often disagree across these surfaces',
              ],
              [
                'Behavior',
                'Pointer kinematics, keystroke timing, scroll and touch patterns',
                'Scripts click without approach paths and type at a constant cadence',
              ],
              [
                'Network',
                'ASN, TCP and TLS round-trip timing, proxy and VPN signals',
                'A residential proxy can hide the operator, not the connection shape',
              ],
              [
                'Identity graph',
                'BrowserID, DeviceID, link confidence, and per-rule findings',
                'Connects sessions that cookies and accounts treat as separate',
              ],
              [
                'Deployment',
                'Hosted API or a single-file Docker deployment',
                'Keeps device data inside your infrastructure when required',
              ],
            ]}
            caption="Signals are weighted across GPU, operating system and display, WebAssembly math, behavior, and network. The exact weights are configurable on the Scale / Sovereign plan."
          />
          <div className="mt-6 space-y-4">
            <p className="max-w-3xl text-sm leading-relaxed text-ink-body">
              The matching step is conservative. A candidate must clear a
              similarity threshold before it can link to an existing device.
              High-risk sessions cannot overwrite the stable attributes that anchor
              an identity. When the evidence is weak, Evenstamp reports a new or
              uncertain device instead of forcing a match.
            </p>
            <Callout tone="green" title="Cross-browser, not cross-site">
              Evenstamp links sessions that belong to the same physical device. It
              does not track people across unrelated websites or build advertising
              profiles. Identity graphs stay scoped to your account.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="accuracy-privacy"
          eyebrow="// Accuracy and privacy"
          title="Uncertainty is normal. The score tells you how much to trust a match."
          intro="Shared devices, new hardware, and sophisticated spoofing all produce uncertainty. What matters is whether the system reports its confidence and lets you set the threshold."
        >
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              Evenstamp reports a risk score alongside the DeviceID, so you can
              treat a likely match differently from a certain one. A shared family
              laptop and a fraud farm should not trigger the same response.
            </p>
            <p>
              The SDK can run behind a first-party proxy, and the self-hosted
              option keeps data on your infrastructure. The{' '}
              <a
                href="/privacy"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                privacy page
              </a>{' '}
              describes what is collected and how long sessions are retained.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="faq"
          eyebrow="// FAQ"
          title="Device identity questions"
          intro="Short answers for teams evaluating the approach."
        >
          <FaqList items={FAQ_ITEMS} />
        </SeoSection>

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
