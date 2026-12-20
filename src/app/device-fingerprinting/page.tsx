import type { Metadata } from 'next';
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
  SourceList,
  StatStrip,
} from '@/components/seo-blocks';
import {
  getBaseUrl,
  getBreadcrumbSchema,
  getFaqSchema,
} from '@/lib/seo-schemas';

const siteUrl = getBaseUrl();
const canonicalUrl = `${siteUrl}/device-fingerprinting`;
const LAST_UPDATED = '2026-12-20';

const TITLE =
  'Device Fingerprinting: How It Works and How to Evaluate It (2026)';
const DESCRIPTION =
  'Device fingerprinting explained: the signals a browser exposes, how matching works, where it fails, and how to evaluate device fingerprinting software and vendors.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'device fingerprinting',
    'what is device fingerprinting',
    'how does device fingerprinting work',
    'browser fingerprinting',
    'device fingerprinting software',
    'device fingerprinting solutions',
    'device fingerprinting api',
    'device fingerprint vs device identity',
    'device fingerprint',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: canonicalUrl,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

const FAQ_ITEMS = [
  {
    question: 'What is device fingerprinting?',
    answer:
      'Device fingerprinting is the collection of attributes a browser and device expose, such as canvas rendering, GPU strings, fonts, display metrics, timing, and network behavior, combined into a signature that identifies the device behind a session. It does not depend on a cookie or any value stored on the device.',
  },
  {
    question: 'How does device fingerprinting work?',
    answer:
      'The browser collects signals from several layers, the values are normalized and hashed, and the server compares the new signature with stored signatures. When enough evidence agrees, the session is linked to an existing device. When it does not, a careful system reports a new or uncertain device instead of forcing a match.',
  },
  {
    question: 'Is device fingerprinting the same as cookies?',
    answer:
      'No. A cookie is a value your site stores in the browser, and the visitor can clear it. A fingerprint is computed from device attributes the visitor does not control as easily, so it can survive cookie clears and incognito windows.',
  },
  {
    question: 'Is device fingerprinting the same as a biometric fingerprint?',
    answer:
      'No. A biometric fingerprint reads a physical finger with a scanner. Device fingerprinting reads software, hardware, and network attributes from a browser session. The shared word is the only connection.',
  },
  {
    question: 'Can device fingerprinting link a device across browsers?',
    answer:
      'A browser-scoped hash usually cannot. A cross-browser device identity system can, by matching stable hardware layers and edge signals and reporting a confidence score. Evenstamp treats the link as probabilistic, not certain.',
  },
  {
    question: 'How accurate is device fingerprinting?',
    answer:
      'Accuracy depends on the signals collected, the matching rules, and the traffic mix. No vendor benchmark substitutes for a test on your own sessions. Measure match rates and false positives by browser and device type before you enforce anything.',
  },
  {
    question: 'Does incognito mode stop device fingerprinting?',
    answer:
      'No. Incognito clears cookies and local storage. It does not change the hardware, operating system, graphics stack, or network path, so those signals can still support a match.',
  },
  {
    question: 'Is device fingerprinting legal?',
    answer:
      'It can be, depending on what you collect, why, and where you operate. A device fingerprint can be personal data under GDPR and similar laws, so you need a lawful basis, data minimization, a retention limit, and vendor agreements. This page is not legal advice; confirm your position with counsel.',
  },
  {
    question: 'Is device fingerprinting free?',
    answer:
      'Open-source libraries such as FingerprintJS are free under permissive licenses, but you operate the collection and matching yourself. Hosted platforms charge per call or per plan. Evenstamp includes a free Sandbox tier of 1,000 checks per month and paid plans from $29 per month for 50,000 checks.',
  },
];

const SOURCES = [
  {
    label: 'FingerprintJS open-source repository',
    href: 'https://github.com/fingerprintjs/fingerprintjs',
    note: 'MIT-licensed browser fingerprinting library',
  },
  {
    label: 'EFF: Cover Your Tracks',
    href: 'https://coveryourtracks.eff.org/',
    note: 'Browser fingerprint test from the Electronic Frontier Foundation',
  },
  {
    label: 'AmIUnique',
    href: 'https://amiunique.org/',
    note: 'Open research tool that shows the attributes your browser exposes',
  },
  {
    label: 'Fingerprint: pricing',
    href: 'https://fingerprint.com/pricing/',
    note: 'Free 1,000 API calls per month; Pro Plus $99 per month for 20,000 calls; $4 per 1,000 additional (checked December 20, 2026)',
  },
  {
    label: 'Evenstamp: device identity',
    href: `${siteUrl}/device-identity`,
    note: 'How the cross-browser DeviceID is resolved and scored',
  },
  {
    label: 'Evenstamp: pricing',
    href: `${siteUrl}/pricing`,
    note: 'Sandbox, Starter, Growth, and Scale / Sovereign plans',
  },
];

export default function DeviceFingerprintingPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Device Fingerprinting', path: '/device-fingerprinting' },
  ]);
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline:
      'Device Fingerprinting: How It Works and How to Evaluate It (2026)',
    description:
      'How device fingerprinting collects browser and device signals, how matching works, where it fails, and how to evaluate device fingerprinting software and vendors.',
    url: canonicalUrl,
    datePublished: LAST_UPDATED,
    dateModified: LAST_UPDATED,
    author: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    about: [
      'Device fingerprinting',
      'Browser fingerprinting',
      'Device identity',
      'Fraud prevention',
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
              <span className="text-ink">Device Fingerprinting</span>
            </nav>
            <div className="eyebrow">// Device fingerprinting</div>
            <h1 className="text-3xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              Device fingerprinting: what it is, how it works, and how to
              evaluate it.
            </h1>
            <p className="text-base leading-relaxed text-ink-body">
              Device fingerprinting is the collection of the attributes a
              browser and device expose, turned into a signature that identifies
              the device behind a session. It does not depend on a token stored
              in the browser, so clearing cookies or opening an incognito window
              does not reset it.
            </p>
            <p className="text-base leading-relaxed text-ink-body">
              That makes it a useful layer for fraud and abuse teams, and a
              complicated one to buy. Two vendors can both say &quot;device
              fingerprinting&quot; and mean different things: a browser-scoped
              hash, a resolved device ID, or a fraud suite with fingerprinting
              inside it.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#how-it-works" className="button-primary !text-xs !py-2">
                How it works
              </a>
              <a href="/pricing" className="button-secondary !text-xs !py-2">
                Start free trial
              </a>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Last updated 2026-12-20 · Vendor pricing verified December 20,
              2026
            </p>
          </div>
          <div className="mt-8">
            <StatStrip
              stats={[
                {
                  value: '6',
                  label: 'Signal layers a fingerprint typically combines',
                },
                {
                  value: '0-100',
                  label: 'Risk score returned with every session',
                },
                {
                  value: '<50ms',
                  label: 'Added latency per Evenstamp identification',
                },
                {
                  value: '3',
                  label: 'Browsers linked by one cross-browser DeviceID',
                },
              ]}
            />
          </div>
        </SectionFrame>

        <SeoSection
          id="definition"
          eyebrow="// Definition"
          title="What is device fingerprinting?"
          intro="Device fingerprinting is a way to recognize a device without storing anything on it. The browser is asked for attributes it already exposes, those values are combined into a signature, and the server keeps that signature. The next visit from the same device produces the same signature and can be linked to the first."
        >
          <CompareTable
            headers={['Term', 'What it is', 'What it answers']}
            rows={[
              [
                'Cookie',
                'A value your site stores in the browser',
                'Who visited in this browser profile before',
              ],
              [
                'Device fingerprint',
                'The attributes collected from a browser and device at one moment',
                'What does this device look like right now',
              ],
              [
                'Biometric fingerprint',
                'A physical finger scan read by a sensor',
                'Which person is present',
              ],
              [
                'Device identity',
                'The resolved identifier produced by matching fingerprints over time and across browsers',
                'Is this the same physical device as before',
              ],
            ]}
            caption="Biometric fingerprinting shares the name and nothing else. Device fingerprinting works entirely from software, hardware, and network attributes."
          />
          <div className="mt-6">
            <Callout tone="blue" title="The short definition">
              Device fingerprinting identifies a device from the attributes it
              exposes, rather than from a stored token. A fingerprint is
              evidence; a device identity is the match you make with it.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="how-it-works"
          eyebrow="// How it works"
          title="How device fingerprinting works, step by step."
          intro="Every implementation runs the same four stages. Vendors differ most at collection and at matching."
        >
          <CompareTable
            headers={['Stage', 'What happens', 'Where implementations differ']}
            rows={[
              [
                '1. Collect',
                'The page queries browser APIs for rendering, fonts, display, hardware, language, timezone, and runtime behavior',
                'Which attributes are read, and whether collection covers workers and iframes as well as the main thread',
              ],
              [
                '2. Normalize',
                'Values are smoothed and canonicalized, then combined into one or more hashes',
                'A single hash is simple but opaque. Per-layer hashes allow comparison and explanation',
              ],
              [
                '3. Match',
                'The new signature is compared with stored signatures to find a likely existing device',
                'Exact lookup on a hash, or similarity scoring with thresholds, collision handling, and a confidence score',
              ],
              [
                '4. Sustain',
                'The device record is updated as new sessions and evidence arrive',
                'How hardware changes, shared devices, and high-risk sessions are allowed to update the record',
              ],
            ]}
            caption="A library that hashes browser attributes stops after stage 2. A device identity platform runs stages 3 and 4, which is where most of the engineering sits."
          />
        </SeoSection>

        <SeoSection
          id="signals"
          eyebrow="// Signals"
          title="What a browser reveals, layer by layer."
          intro="Each layer is weak on its own. Fingerprinting works because browsers leak a lot of small facts, and keeping all of them consistent while spoofing is expensive."
        >
          <CompareTable
            headers={['Layer', 'What it includes', 'What it helps separate']}
            rows={[
              [
                'Canvas and graphics',
                'Rendered canvas output, WebGL parameters and shader results, GPU strings, WebGPU limits, audio rendering',
                'Hardware and driver differences, and spoofing that disagrees between rendering paths. See canvas fingerprinting below',
              ],
              [
                'Device and display',
                'Platform, browser version, screen geometry, pixel ratio, font list, language, timezone',
                'Claims about the operating system that contradict its own fonts, display, or locale',
              ],
              [
                'Compute and timing',
                'WebAssembly math results, floating-point behavior, operation timing',
                'Emulators and virtual GPUs that deviate from the hardware they claim to be',
              ],
              [
                'Browser integrity',
                'Automation flags, DevTools artifacts, patched APIs, differences between the main thread, workers, and iframes',
                'Headless tooling and spoofing extensions that patch one realm but not all',
              ],
              [
                'Network and edge',
                'ASN, TLS handshake shape (JA4), TCP TTL and MSS, TCP versus TLS round-trip timing, proxy and VPN labels',
                'The proxy and datacenter infrastructure around the browser. See TLS fingerprinting below',
              ],
              [
                'Behavior',
                'Pointer paths and velocity, keystroke timing, scroll inertia, touch pressure',
                'Scripts that move in straight lines, type on a cadence, and submit forms in bursts',
              ],
            ]}
            caption="No layer is decisive. The score rises when independent layers agree on the same conclusion."
          />
          <div className="mt-8">
            <CardGrid
              columns={3}
              items={[
                {
                  title: 'Canvas fingerprinting',
                  accent: 'green',
                  body: (
                    <>
                      How a drawn scene separates GPUs, and why the same machine
                      can produce different hashes.{' '}
                      <a
                        href="/canvas-fingerprinting"
                        className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                      >
                        Read the canvas guide
                      </a>
                      .
                    </>
                  ),
                },
                {
                  title: 'TLS fingerprinting',
                  accent: 'blue',
                  body: (
                    <>
                      What the handshake reveals about the client before the
                      first byte of HTTP. See the{' '}
                      <a
                        href="/tls-fingerprinting"
                        className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                      >
                        TLS fingerprinting guide
                      </a>
                      .
                    </>
                  ),
                },
                {
                  title: 'Device identity',
                  accent: 'yellow',
                  body: (
                    <>
                      How fingerprints become a cross-browser DeviceID with a
                      confidence score. Read{' '}
                      <a
                        href="/device-identity"
                        className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                      >
                        how device identity works
                      </a>
                      .
                    </>
                  ),
                },
              ]}
            />
          </div>
        </SeoSection>

        <SeoSection
          id="fingerprint-vs-identity"
          eyebrow="// Fingerprint vs identity"
          title="A browser hash is evidence; a device identity is what you act on."
          intro="Most fingerprinting libraries return a hash scoped to one browser. Fraud teams need an identifier that survives browser switches and a confidence level they can set thresholds on."
        >
          <CompareTable
            headers={['Approach', 'What you get back', 'Where it breaks']}
            rows={[
              [
                'Browser hash library (for example FingerprintJS)',
                'A hash of browser attributes, usually stable within one browser profile',
                'Changes with browser updates and hardware. A new profile or a spoofing extension can produce a new hash',
              ],
              [
                'Server-matched device identity (for example Evenstamp)',
                'A DeviceID matched across sessions, browsers, and networks, with a confidence and risk score',
                'Probabilistic, not absolute. Needs thresholds and a policy for shared devices',
              ],
            ]}
            caption="A hash is cheap to compute and easy to reset; matching identities across sessions costs more to run and is harder to fool."
          />
          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              A hash computed in the browser is at the mercy of anything running
              in the browser, from a privacy extension to an anti-detect
              profile. Moving collection, matching, and consistency checks to
              the server, and adding edge signals the browser cannot touch, is
              what makes cross-browser identity possible.
            </p>
            <p>
              The{' '}
              <a
                href="/device-identity"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device identity guide
              </a>{' '}
              walks through the matching model and where the approach stops.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="use-cases"
          eyebrow="// Where it is used"
          title="What teams do with device fingerprints."
          intro="Fingerprinting earned its privacy reputation in advertising. In fraud and abuse work, the same signals answer a narrower question: whether this machine has been here before under another name."
        >
          <CardGrid
            columns={3}
            items={[
              {
                title: 'Multi-accounting',
                accent: 'green',
                body: (
                  <>
                    One operator, many accounts across browsers and cookie
                    jars. The device links sessions that account checks treat as
                    strangers.{' '}
                    <a
                      href="/multi-accounting"
                      className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                    >
                      Multi-accounting playbook
                    </a>
                    .
                  </>
                ),
              },
              {
                title: 'Free trial abuse',
                accent: 'blue',
                body: (
                  <>
                    A fresh email and a clean browser profile on the same
                    laptop. Cap trials per device instead of per account.{' '}
                    <a
                      href="/free-trial-abuse"
                      className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                    >
                      Free trial abuse playbook
                    </a>
                    .
                  </>
                ),
              },
              {
                title: 'Promo and coupon abuse',
                accent: 'yellow',
                body: (
                  <>
                    Welcome codes and referral bonuses collected again and again
                    by the same machine.{' '}
                    <a
                      href="/promo-abuse"
                      className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                    >
                      Promo abuse prevention
                    </a>
                    .
                  </>
                ),
              },
              {
                title: 'E-commerce fraud',
                accent: 'red',
                body: (
                  <>
                    A new account or a new card on a device your store has
                    already seen behind a chargeback.{' '}
                    <a
                      href="/ecommerce-fraud-detection"
                      className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                    >
                      E-commerce fraud detection
                    </a>
                    .
                  </>
                ),
              },
              {
                title: 'Bot detection',
                accent: 'purple',
                body: (
                  <>
                    Automated buyers, scrapers, and credential stuffers whose
                    requests look ordinary.{' '}
                    <a
                      href="/bot-detection"
                      className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                    >
                      Bot detection
                    </a>
                    .
                  </>
                ),
              },
              {
                title: 'AI agent detection',
                accent: 'green',
                body: (
                  <>
                    Browser-use agents that drive a real browser and need their
                    own allow, verify, or block policy.{' '}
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
            ]}
          />
        </SeoSection>

        <SeoSection
          id="limits"
          eyebrow="// Limits"
          title="Where device fingerprinting fails."
          intro="Fingerprinting is probabilistic. The failure modes are predictable, and any vendor should be able to explain how it handles them."
        >
          <CompareTable
            headers={['Failure mode', 'What happens', 'What good looks like']}
            rows={[
              [
                'Shared devices',
                'A family laptop or office machine looks like one identity used by several people',
                'A match counts as risk, not proof; behavior and account context separate people',
              ],
              [
                'Hardware and browser changes',
                'A driver update, a new GPU, or a browser version moves some signals',
                'Matching leans on stable layers and re-verifies instead of hard-blocking on one mismatch',
              ],
              [
                'Identical hardware fleets',
                'Corporate laptops from the same model can collide on weak signatures',
                'Additional signals and a confidence score separate them',
              ],
              [
                'Privacy protections',
                'Safari, Firefox, and Chrome limit or randomize different surfaces',
                'Match rates are measured per browser, and signals are weighted accordingly',
              ],
              [
                'Anti-detect browsers',
                'A tool makes every profile look like a coherent new machine',
                'Internal consistency checks across layers and realms expose the patched profile',
              ],
            ]}
            caption="Test accuracy on your own traffic, not the vendor's benchmark. Measure match rate and false positives by browser, device type, and workflow."
          />
        </SeoSection>

        <SeoSection
          id="evaluating"
          eyebrow="// Choosing a vendor"
          title="How to evaluate device fingerprinting software and solutions."
          intro="The market mixes browser-hash libraries, device identity platforms, and fraud suites. They do different jobs at different prices, so compare them on the questions that decide your outcome."
        >
          <CompareTable
            headers={['Category', 'What it gives you', 'Typical pricing']}
            rows={[
              [
                'Open-source library',
                'A browser hash you collect, store, and match yourself. No cross-browser identity out of the box',
                'Free license; you pay for engineering and infrastructure',
              ],
              [
                'Device identity platform',
                'Collected signals matched into a device ID with confidence and risk findings',
                'Per-call or monthly plans, published or custom',
              ],
              [
                'Fraud suite with device data',
                'Device intelligence bundled with email, phone, IP, and case review',
                'Sales-led platform contracts',
              ],
              [
                'In-house build',
                'Full control over signals and matching, and full ownership of maintenance',
                'Engineering headcount and long-term tuning',
              ],
            ]}
            caption="Categories overlap. Judge candidates on the identifier they produce and the evidence behind it, not on the label."
          />
          <div className="mt-6">
            <CompareTable
              headers={['Question to ask', 'Why it matters']}
              rows={[
                [
                  'Is the identifier a browser hash or a resolved device ID? Does it link Chrome, Safari, and Firefox?',
                  'Defines whether you get a fingerprint or an identity, and whether a browser switch resets the visitor',
                ],
                [
                  'Which signals are collected in the browser, and which at the edge?',
                  'Edge telemetry, such as TLS and TCP timing, is much harder to spoof from inside the page',
                ],
                [
                  'How are matches scored, and what happens on a shared device?',
                  'Reveals whether the vendor thinks in thresholds and confidence, or in a single verdict',
                ],
                [
                  'Where does data live, how long is it retained, and can you self-host?',
                  'Decides your GDPR and data-residency story before procurement asks',
                ],
                [
                  'What does the invoice look like at your volume, including overage?',
                  'Per-call pricing is cheap at 1,000 calls and expensive at 1,000,000',
                ],
                [
                  'Can you see why a session was scored the way it was?',
                  'Explainable findings are what a fraud team tunes thresholds on and answers appeals with',
                ],
              ]}
              caption="Run the same two to four week shadow test on every candidate, then compare match rates, false positives, and the decisions your team would have made."
            />
          </div>
          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              The{' '}
              <a
                href="/alternatives/fingerprintjs"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                FingerprintJS comparison
              </a>{' '}
              applies these questions to one popular vendor, with equal-volume
              pricing at six volumes and migration steps. Evenstamp publishes
              its own plan prices and overage rates on the{' '}
              <a
                href="/pricing"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                pricing page
              </a>
              .
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="privacy"
          eyebrow="// Privacy and the law"
          title="Is device fingerprinting legal? The answer depends on how you use it."
          intro="Device fingerprinting collected a privacy reputation in advertising. Fraud prevention applies the same class of signals to a different purpose, which changes the analysis but not the obligations."
        >
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              Under GDPR and similar laws, a device fingerprint can be personal
              data. You need a lawful basis, a documented purpose, data
              minimization, and a retention limit. Fraud prevention is often run
              on legitimate interest with a balancing test, or on whichever
              basis your counsel advises.
            </p>
            <p>
              Rules on browser storage and device access, such as the ePrivacy
              Directive in the EU and its national equivalents, can treat
              fingerprinting similarly to cookies. Get jurisdiction-specific
              advice before you collect.
            </p>
            <p>
              Product choices reduce legal exposure: collect only what the
              decision needs, keep identity graphs scoped to your own site
              instead of tracking people across unrelated websites, and keep
              data in your own environment where you can. The{' '}
              <a
                href="/privacy"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                privacy page
              </a>{' '}
              documents what Evenstamp collects, retention defaults, and the
              self-hosted option.
            </p>
          </div>
          <div className="mt-6 max-w-3xl">
            <Callout tone="yellow" title="Not legal advice">
              This section summarizes common considerations, not a legal
              opinion. Confirm your basis and disclosures with counsel for the
              jurisdictions you operate in.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="how-evenstamp"
          eyebrow="// How Evenstamp does it"
          title="Collect in the browser, seal the payload, match on the server."
          intro="Evenstamp runs the four stages above with one rule: the browser is not trusted with the verdict. The engine combines browser signals, behavior, and edge telemetry, then returns a DeviceID and a risk score from 0 to 100."
        >
          <CompareTable
            headers={['Layer', 'What Evenstamp collects', 'Why it matters']}
            rows={[
              [
                'Browser and hardware',
                'Canvas and WebGL rendering, fonts, display metrics, WebAssembly math, browser integrity probes',
                'Separates real hardware from emulation and catches profiles that disagree with themselves',
              ],
              [
                'Behavior',
                'Pointer kinematics, keystroke timing, scroll and touch patterns',
                'Separates people from scripts during signup, login, and redemption',
              ],
              [
                'Network and edge',
                'ASN, proxy and VPN labels, TCP TTL and MSS, TCP versus TLS round-trip timing',
                'Adds signals from the wire that a spoofed browser cannot change',
              ],
              [
                'Identity graph',
                'BrowserID, cross-browser DeviceID, link confidence, and per-rule findings',
                'Connects sessions that cookies, accounts, and IPs treat as separate',
              ],
              [
                'Deployment',
                'Hosted API, or a single-file Docker deployment on Scale / Sovereign',
                'Keeps fingerprint data inside your infrastructure when required',
              ],
            ]}
            caption="Signals are weighted across GPU, operating system and display, WebAssembly math, behavior, and network. High-risk sessions cannot overwrite the stable attributes that anchor an identity."
          />
          <div className="mt-6">
            <Callout tone="green" title="Read next">
              <p>
                The{' '}
                <a
                  href="/device-identity"
                  className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                >
                  device identity guide
                </a>{' '}
                covers the cross-browser matching model. The{' '}
                <a
                  href="/canvas-fingerprinting"
                  className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                >
                  canvas
                </a>{' '}
                and{' '}
                <a
                  href="/tls-fingerprinting"
                  className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                >
                  TLS
                </a>{' '}
                guides go deep on two signal layers. The{' '}
                <a
                  href="/alternatives/fingerprintjs"
                  className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                >
                  FingerprintJS comparison
                </a>{' '}
                covers pricing and migration.
              </p>
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="faq"
          eyebrow="// FAQ"
          title="Device fingerprinting questions"
          intro="Short answers for teams evaluating the technology or a vendor."
        >
          <FaqList items={FAQ_ITEMS} />
        </SeoSection>

        <SeoSection
          id="sources"
          eyebrow="// Sources"
          title="Where these claims come from"
          intro="Vendor pricing and packaging change. These are the public pages behind the comparison, checked on December 20, 2026."
        >
          <SourceList items={SOURCES} />
        </SeoSection>

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
