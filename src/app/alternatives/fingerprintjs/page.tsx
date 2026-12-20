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
  SourceList,
  StatStrip,
} from '@/components/seo-blocks';
import {
  getBaseUrl,
  getBreadcrumbSchema,
  getFaqSchema,
} from '@/lib/seo-schemas';

const siteUrl = getBaseUrl();
const canonicalUrl = `${siteUrl}/alternatives/fingerprintjs`;

export const metadata: Metadata = {
  title: 'FingerprintJS Pricing & Alternatives (2026): OSS vs Pro vs Self-Hosted',
  description:
    'FingerprintJS pricing and alternatives: equal-volume cost vs Fingerprint Pro, self-hosting, and cross-browser identity. Prices checked December 2026.',
  keywords: [
    'fingerprintjs alternative',
    'fingerprint pro alternative',
    'fingerprintjs pricing',
    'fingerprint pro pricing',
    'self-hosted device fingerprinting',
    'cross-browser device identity',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'FingerprintJS Pricing & Alternatives (2026): OSS vs Pro vs Self-Hosted',
    description:
      'FingerprintJS pricing and alternatives: equal-volume cost vs Fingerprint Pro, self-hosting, and cross-browser identity. Prices checked December 2026.',
    url: canonicalUrl,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FingerprintJS Pricing & Alternatives (2026): OSS vs Pro vs Self-Hosted',
    description:
      'FingerprintJS pricing and alternatives: equal-volume cost vs Fingerprint Pro, self-hosting, and cross-browser identity. Prices checked December 2026.',
  },
};

const FAQ_ITEMS = [
  {
    question: 'What does FingerprintJS cost in 2026?',
    answer:
      'The FingerprintJS open-source library is free. Fingerprint’s pricing page, checked December 20, 2026, lists a free tier of 1,000 web/iOS API calls per month, Pro Plus from $99 per month for 20,000 calls, and $4 for each additional 1,000 calls. Enterprise pricing is custom.',
  },
  {
    question: 'Is FingerprintJS free?',
    answer:
      'Yes. The open-source FingerprintJS library in the fingerprintjs/fingerprintjs repository is MIT-licensed and free to use. The commercial Fingerprint platform has a separate free tier: 1,000 API calls per month, plus up to 500,000 Android calls, on its public pricing page.',
  },
  {
    question: 'What is the difference between FingerprintJS and Fingerprint Pro?',
    answer:
      'FingerprintJS is the client-side browser fingerprinting library: it hashes attributes in the browser and returns a visitor identifier. Fingerprint Pro, marketed as Fingerprint, is the commercial platform: client-side collection with server-side processing, over 100 browser and device signals, Smart Signals, and mobile SDKs, according to Fingerprint’s own documentation.',
  },
  {
    question: 'What is the cheapest device fingerprinting alternative?',
    answer:
      'It depends on volume and how much you build yourself. The open-source FingerprintJS library is free, but you pay for the infrastructure and engineering to run matching. Among hosted platforms, using list prices checked December 20, 2026, Evenstamp Starter is $29 per month for 50,000 checks versus $99 per month for 20,000 web/iOS calls on Fingerprint Pro Plus. Compare equal-volume invoices and what each plan includes before you switch.',
  },
  {
    question: 'Is Evenstamp a drop-in replacement for FingerprintJS?',
    answer:
      'No. The client and server flow is similar, but the SDK, payload schema, and risk findings differ. Plan a short migration and run both systems in shadow mode before you switch enforcement.',
  },
  {
    question: 'Does Fingerprint offer self-hosting?',
    answer:
      'Fingerprint’s public pricing page lists Free, Pro Plus, and custom Enterprise plans. It did not describe a self-hosted deployment when we checked on December 20, 2026. Confirm current options with Fingerprint sales.',
  },
  {
    question: 'How much cheaper is Evenstamp?',
    answer:
      'At equal monthly volume, published list prices produce roughly 3.4x lower cost at 20,000 checks, 7.6x at 50,000, 5.3x at 100,000, 12.9x at 250,000, 10.1x at 500,000, and 20.2x at 1,000,000. The exact multiple depends on volume, billing cycle, and overage. The pricing table on this page shows the math.',
  },
  {
    question: 'Can Evenstamp link a Chrome session to a Firefox session?',
    answer:
      'Evenstamp claims cross-browser hardware identity across Chrome, Safari, and Firefox. Matching is probabilistic and comes with a confidence score. Test it against your own traffic before you rely on it for enforcement.',
  },
  {
    question: 'Does Evenstamp have a free tier?',
    answer:
      'Evenstamp offers a 14-day free trial on all plans. Fingerprint offers a free tier with 1,000 web/iOS calls per month and up to 500,000 Android calls, according to its public pricing page.',
  },
  {
    question: 'What if my product is mobile-first?',
    answer:
      'Fingerprint publishes native SDKs for iOS, Android, React Native, and Flutter. Evenstamp’s public SDK is web-focused, with an HTTP API for other clients. If native mobile coverage is the priority, Fingerprint may be the better fit.',
  },
  {
    question: 'Which vendor is more accurate?',
    answer:
      'Neither vendor’s accuracy claim is a substitute for a test on your traffic. Run both systems in shadow mode for two to four weeks and compare match rates, false positives, and the decisions your team would have made.',
  },
];

const PRICING_ROWS = [
  ['20,000', '$99', '$29 (Starter)', '3.4x'],
  ['50,000', '$219', '$29 (Starter)', '7.6x'],
  ['100,000', '$419', '$79 (Growth)', '5.3x'],
  ['250,000', '$1,019', '$79 (Growth)', '12.9x'],
  ['500,000', '$2,019', '$199 (Scale / Sovereign)', '10.1x'],
  ['1,000,000', '$4,019', '$199 (Scale / Sovereign)', '20.2x'],
];

const SOURCES = [
  {
    label: 'Fingerprint: pricing',
    href: 'https://fingerprint.com/pricing/',
    note: 'Free 1,000 API calls per month; Pro Plus $99 for 20,000 web/iOS calls; $4 per additional 1,000 (checked December 20, 2026)',
  },
  {
    label: 'Fingerprint: device intelligence platform',
    href: 'https://fingerprint.com/',
    note: 'Product positioning, Smart Signals, SDK coverage',
  },
  {
    label: 'FingerprintJS open-source repository',
    href: 'https://github.com/fingerprintjs/fingerprintjs',
    note: 'MIT-licensed browser fingerprinting library; README describes the accuracy gap versus the commercial platform',
  },
  {
    label: 'SEON',
    href: 'https://seon.io/',
    note: 'Fraud prevention and AML platform combining email, phone, IP, device, and behavioral signals',
  },
  {
    label: 'Evenstamp: pricing',
    href: `${siteUrl}/pricing`,
    note: 'Starter, Growth, and Scale / Sovereign plan details',
  },
  {
    label: 'Evenstamp: device fingerprinting',
    href: `${siteUrl}/device-fingerprinting`,
    note: 'How device fingerprinting works and how to evaluate vendors',
  },
  {
    label: 'Evenstamp: device identity',
    href: `${siteUrl}/device-identity`,
    note: 'How the cross-browser DeviceID is built',
  },
];

export default function FingerprintJsAlternativePage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Device Fingerprinting', path: '/device-fingerprinting' },
    { name: 'FingerprintJS Alternative', path: '/alternatives/fingerprintjs' },
  ]);
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'FingerprintJS Pricing & Alternatives (2026): OSS vs Pro vs Self-Hosted',
    description:
      'A dated comparison of FingerprintJS and Evenstamp on equal-volume pricing, self-hosting, cross-browser identity, and bot signals.',
    url: canonicalUrl,
    datePublished: '2026-11-22',
    dateModified: '2026-12-20',
    author: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    about: [
      'FingerprintJS',
      'Device fingerprinting',
      'Device identity',
      'Self-hosted fraud prevention',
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
              <a href="/device-fingerprinting" className="hover:text-ink">
                Device Fingerprinting
              </a>
              <span className="px-2">/</span>
              <span className="text-ink">FingerprintJS Alternative</span>
            </nav>
            <div className="eyebrow">// Buyer&apos;s guide</div>
            <h1 className="text-3xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              FingerprintJS pricing and alternatives: OSS, Pro, and self-hosted.
            </h1>
            <p className="text-base leading-relaxed text-ink-body">
              Fingerprint is a mature device intelligence platform with a strong
              open-source library. Teams look at alternatives for cost at scale,
              self-hosted deployment, or a different identity model. This page
              compares public facts as of December 20, 2026. The{' '}
              <a
                href="/device-fingerprinting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device fingerprinting guide
              </a>{' '}
              covers the underlying technology.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#pricing" className="button-primary !text-xs !py-2">
                See the pricing math
              </a>
              <a href="/pricing" className="button-secondary !text-xs !py-2">
                Start free trial
              </a>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Last updated 2026-12-20 · Verify current vendor pricing before you buy
            </p>
          </div>
          <div className="mt-8">
            <StatStrip
              stats={[
                {
                  value: '$99',
                  label: 'Fingerprint Pro Plus for 20,000 web/iOS calls',
                },
                {
                  value: '$4',
                  label: 'Fingerprint overage per additional 1,000 calls',
                },
                {
                  value: '$29',
                  label: 'Evenstamp Starter for 50,000 checks',
                },
                {
                  value: '~20x',
                  label: 'Lower equal-volume cost at 1,000,000 checks',
                },
              ]}
            />
          </div>
        </SectionFrame>

        <SeoSection
          id="fingerprint-strengths"
          eyebrow="// What Fingerprint does well"
          title="A mature platform with broad SDK coverage."
          intro="Fingerprint has real strengths, and the comparison should start there."
        >
          <CardGrid
            items={[
              {
                title: 'Mature open-source library',
                accent: 'green',
                body: (
                  <>
                    FingerprintJS is a widely used source-available library with a
                    large developer community. Teams can start without a sales
                    call and inspect the client code.
                  </>
                ),
              },
              {
                title: 'Broad SDK coverage',
                accent: 'blue',
                body: (
                  <>
                    Web, iOS, Android, React Native, and Flutter SDKs cover more
                    client platforms than Evenstamp&apos;s web-focused public SDK.
                  </>
                ),
              },
              {
                title: 'Smart Signals',
                accent: 'yellow',
                body: (
                  <>
                    Suspect score, VPN and proxy detection, incognito detection,
                    browser tampering, and bot signals are packaged as add-ons on
                    paid plans.
                  </>
                ),
              },
              {
                title: 'Enterprise footprint',
                accent: 'purple',
                body: (
                  <>
                    A large customer base, published enterprise SLA, and
                    procurement-friendly contracts make Fingerprint an easy choice
                    for large organizations.
                  </>
                ),
              },
            ]}
          />
        </SeoSection>

        <SeoSection
          id="why-alternatives"
          eyebrow="// Why teams look elsewhere"
          title="The reasons usually involve cost, control, or the identity model."
          intro="Each question has a different answer depending on volume, risk tolerance, and where your data is allowed to live."
        >
          <CardGrid
            items={[
              {
                title: 'Cost at high volume',
                accent: 'green',
                body: (
                  <>
                    Fingerprint Pro Plus starts at $99 for 20,000 web/iOS calls,
                    then $4 per additional 1,000. At millions of checks per month,
                    the overage line dominates the invoice.
                  </>
                ),
              },
              {
                title: 'Self-hosting and data residency',
                accent: 'blue',
                body: (
                  <>
                    Fingerprint&apos;s public pricing page describes cloud plans and
                    custom Enterprise. It does not describe a self-hosted
                    deployment. Regulated teams often need the engine inside their
                    own network.
                  </>
                ),
              },
              {
                title: 'Identity model',
                accent: 'yellow',
                body: (
                  <>
                    Both vendors claim cross-browser identity. The implementations
                    differ in signals, linkage rules, and how confidence is
                    exposed. Teams sometimes want a second opinion on the same
                    traffic.
                  </>
                ),
              },
              {
                title: 'Bundled abuse workflow',
                accent: 'purple',
                body: (
                  <>
                    Evenstamp combines device identity, behavior, network edge
                    telemetry, and AI agent findings in one risk score, with
                    published overage rates and a self-hosted tier.
                  </>
                ),
              },
            ]}
          />
        </SeoSection>

        <SeoSection
          id="oss-vs-pro"
          eyebrow="// Open source vs Pro"
          title="FingerprintJS and Fingerprint Pro are different products with similar names."
          intro="The open-source library and the commercial platform come from the same company but do different jobs. Fingerprint's own README and pricing page describe each."
        >
          <CompareTable
            headers={[
              '',
              'FingerprintJS (open source)',
              'Fingerprint Pro (commercial)',
              'Evenstamp',
            ]}
            rows={[
              [
                'License',
                'MIT',
                'Commercial SaaS',
                'Commercial SDK and engine; self-hosted option',
              ],
              [
                'Signal processing',
                'Client-side in the browser',
                'Client-side collection with server-side processing, per the README',
                'Client-side collection in a sealed envelope, server-side matching',
              ],
              [
                'Signals',
                'Browser attributes collected by the library',
                'Over 100 browser and device signals plus network-level data, per the README',
                'Browser, behavior, network edge, and identity graph findings',
              ],
              [
                'Spoof resistance',
                'README says fingerprints are vulnerable to spoofing and reverse engineering',
                'Server-side checks, per Fingerprint',
                'Cross-layer consistency checks and per-rule spoof findings',
              ],
              [
                'Cross-browser identity',
                'Not provided; the hash is browser-scoped',
                'Yes, per public product claims',
                'Yes, cross-browser hardware DeviceID',
              ],
              [
                'Pricing',
                'Free',
                '$99/mo for 20,000 web/iOS calls, then $4 per 1,000',
                '$29/mo for 50,000 checks',
              ],
              [
                'Self-hosting',
                'Library runs in your page; you build the matching',
                'No self-hosted option on the public pricing page',
                'Single-file Docker on Scale / Sovereign',
              ],
            ]}
            caption="Sources: the FingerprintJS repository README and LICENSE file, and Fingerprint's pricing page, checked December 20, 2026. Fingerprint's commercial platform is marketed as Fingerprint; Pro Plus is its published self-serve plan."
          />
        </SeoSection>

        <SeoSection
          id="alternatives"
          eyebrow="// Alternatives"
          title="FingerprintJS alternatives compared by approach."
          intro="Alternatives fall into four groups. Pick the group by the question you need answered: a browser hash, a device identity platform, a fraud suite, or a build of your own."
        >
          <CompareTable
            headers={['Option', 'What it is', 'Best fit', 'Pricing model']}
            rows={[
              [
                'FingerprintJS (open source) + self-build',
                'MIT browser fingerprinting library. You collect, store, hash, and match',
                'Teams with engineering time that want a browser hash and full ownership of the stack',
                'Free library; you pay for infrastructure and maintenance',
              ],
              [
                'Fingerprint Pro (Fingerprint)',
                'Commercial device intelligence platform with web and mobile SDKs and Smart Signals',
                'Mobile-first products, large enterprises, and teams that want a mature managed vendor',
                'Free tier of 1,000 calls/mo; Pro Plus $99/mo for 20,000; $4 per 1,000 after',
              ],
              [
                'SEON',
                'Fraud prevention and AML platform combining email, phone, IP, device, and behavioral data',
                'Teams that want enrichment and case review across email, phone, and device in one suite',
                'Custom pricing through sales',
              ],
              [
                'Evenstamp',
                'Cross-browser DeviceID, 0-100 risk score, edge and behavior signals, self-hosted option',
                'Web teams fighting multi-accounting, trial, and promo abuse at high volume',
                '$29/mo for 50,000 checks; self-hosted on Scale / Sovereign',
              ],
            ]}
            caption="Descriptions reflect public product pages checked December 20, 2026. Categories overlap, and vendors bundle features differently. Test candidates on your own traffic."
          />
        </SeoSection>

        <SeoSection
          id="pricing"
          eyebrow="// Pricing"
          title="Equal-volume pricing, using published list prices."
          intro="Per-call rates are easy to quote and easy to misread. The table below estimates the monthly invoice at six volumes, using each vendor's public list price on December 20, 2026."
        >
          <CompareTable
            headers={[
              'Monthly checks',
              'Fingerprint Pro Plus',
              'Evenstamp',
              'Approx. difference',
            ]}
            rows={PRICING_ROWS}
            caption="Method: Fingerprint Pro Plus is $99 for 20,000 web/iOS calls, then $4 per additional 1,000. Evenstamp figures use the plan whose included monthly quota covers the volume, the same way the pricing-page calculator picks a plan, with published overage above that quota. Because the plans are billed by tier, the multiple rises within a tier and drops when a larger plan applies. Figures exclude annual discounts, taxes, and enterprise agreements. Fingerprint includes Android calls up to 500,000 per month on its public pricing page. Verify current pricing with each vendor before you buy."
          />
          <div className="mt-6 space-y-4">
            <Callout tone="yellow" title="About the 25x claim">
              Fingerprint&apos;s entry unit rate is $4.95 per 1,000 calls ($99 ÷
              20,000). Evenstamp&apos;s Scale rate is $0.199 per 1,000 checks ($199
              ÷ 1,000,000). That unit-rate comparison is where a 25x figure comes
              from. At equal monthly volume, the invoice difference ranges from
              about 3.4x at 20,000 checks to about 20.2x at 1,000,000. Use the
              table above for budgeting.
            </Callout>
            <p className="max-w-3xl text-sm leading-relaxed text-ink-body">
              The comparison also depends on what you count. Fingerprint bundles
              some signals into higher tiers. Evenstamp includes behavior,
              network, and device findings in the plan prices above. Model your own
              volume and feature requirements before you decide.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="features"
          eyebrow="// Features"
          title="Where the products differ."
          intro="Both platforms identify devices. The differences show up in deployment, mobile coverage, pricing structure, and how much of the abuse workflow is included."
        >
          <CompareTable
            headers={[
              'Capability',
              'Fingerprint (public info, Dec 2026)',
              'Evenstamp',
            ]}
            rows={[
              [
                'Web device identification',
                'JavaScript SDK and hosted API',
                'JavaScript/npm SDK and HTTP API',
              ],
              [
                'Cross-browser identity',
                'Yes, per public product claims',
                'Yes, cross-browser hardware DeviceID',
              ],
              [
                'Native mobile SDKs',
                'iOS, Android, React Native, Flutter',
                'Public SDK is web-focused; HTTP API for other clients',
              ],
              [
                'Bot and AI agent signals',
                'Smart Signals, bot detection, AI agent detection',
                'Device integrity, behavior, edge telemetry, AI agent findings',
              ],
              [
                'Self-hosted deployment',
                'No public self-hosted product on the pricing page',
                'Yes, single-file Docker on Scale / Sovereign',
              ],
              [
                'Data residency',
                'Not addressed on the public pricing page',
                'Self-hosted option keeps data in your environment',
              ],
              [
                'Data retention',
                '7 days on Free, 30 days on Pro Plus, 90 days on Enterprise (public pricing page)',
                'Sessions retained 90 days by default; configurable 7 to 365 days; self-hosted data stays in your database',
              ],
              [
                'Open-source library',
                'Yes, FingerprintJS',
                'No, commercial SDK',
              ],
              [
                'Free entry',
                '1,000 web/iOS calls per month; Android up to 500,000',
                '14-day free trial on all plans',
              ],
              [
                'Paid entry price',
                '$99/mo for 20,000 web/iOS calls',
                '$29/mo for 50,000 checks',
              ],
              [
                'Overage',
                '$4 per additional 1,000 calls',
                '$0.80 per 10,000 on Starter; $0.50 on Growth; $0.30 on Scale Cloud',
              ],
            ]}
            caption="Product claims are the vendors' own. This table reflects public pages on December 20, 2026. Limits, tiers, and packaging change; confirm details with each vendor."
          />
        </SeoSection>

        <SeoSection
          id="when-fingerprint"
          eyebrow="// When Fingerprint fits"
          title="Choose Fingerprint when mobile coverage or procurement matters more than price."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <article className="card-feature !p-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-green">
                Mobile-first products
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-body">
                If most of your traffic comes from native iOS or Android apps,
                Fingerprint&apos;s mobile SDKs and mobile signal coverage are a
                practical advantage.
              </p>
            </article>
            <article className="card-feature !p-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-blue">
                Open-source evaluation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-body">
                Teams that want to inspect or self-assemble a client-side
                fingerprinting library can start with FingerprintJS without a
                commercial contract.
              </p>
            </article>
            <article className="card-feature !p-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-yellow">
                Enterprise procurement
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-body">
                A published enterprise SLA and a large existing customer base can
                shorten security review and procurement, especially in large
                organizations.
              </p>
            </article>
            <article className="card-feature !p-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-purple">
                Existing integration
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-body">
                If Fingerprint already works for your team, switching costs may
                outweigh the savings. Measure before you migrate.
              </p>
            </article>
          </div>
        </SeoSection>

        <SeoSection
          id="when-evenstamp"
          eyebrow="// When Evenstamp fits"
          title="Choose Evenstamp when cost, self-hosting, or cross-browser abuse work is the priority."
        >
          <CardGrid
            items={[
              {
                title: 'High-volume web traffic',
                accent: 'green',
                body: (
                  <>
                    The published overage rates are lower, and the gap widens as
                    volume grows. At 1,000,000 monthly checks, the equal-volume
                    list-price difference is about 20x.
                  </>
                ),
              },
              {
                title: 'Data must stay in your network',
                accent: 'blue',
                body: (
                  <>
                    Scale / Sovereign includes a single-file Docker deployment.
                    The engine runs inside your infrastructure with SQLite
                    storage.
                  </>
                ),
              },
              {
                title: 'Risk score for abuse decisions',
                accent: 'yellow',
                body: (
                  <>
                    It combines device, behavior, network, and edge findings. You
                    can act on one number or inspect the per-rule findings.
                  </>
                ),
              },
              {
                title: 'Cross-browser web identity',
                accent: 'purple',
                body: (
                  <>
                    If your abuse problem moves between Chrome, Safari, and
                    Firefox, a hardware-based DeviceID is the relevant test. See{' '}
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
        </SeoSection>

        <SeoSection
          id="migration"
          eyebrow="// Migration"
          title="How to switch without breaking your fraud decisions."
          intro="A vendor swap is a data project before it is a code change. Run both systems side by side long enough to compare decisions."
        >
          <CompareTable
            headers={['Step', 'What to do']}
            rows={[
              [
                '1. Inventory',
                'List every place you call Fingerprint: signup, login, checkout, promo redemption, and any server-side checks.',
              ],
              [
                '2. Map fields',
                'Decide how visitorId, requestId, and smart signals map to DeviceID, risk score, and findings. Some fields will not have a one-to-one equivalent.',
              ],
              [
                '3. Install in staging',
                'Add the Evenstamp SDK on a staging domain. Use the playground to confirm the payload and sealed envelope arrive correctly.',
              ],
              [
                '4. Shadow both',
                'Run both systems for two to four weeks. Compare match rates, false positives, and the actions your team would have taken.',
              ],
              [
                '5. Set thresholds',
                'Start in monitor mode. Add step-up checks for uncertain matches. Enforce only after the shadow data supports the cutoff.',
              ],
              [
                '6. Cut over',
                'Move one workflow at a time. Keep a rollback path and watch support tickets for false-positive spikes.',
              ],
            ]}
            caption="Migration effort depends on how deeply your application depends on vendor-specific signals. Budget for schema mapping and a shadow period."
          />
        </SeoSection>

        <SeoSection
          id="faq"
          eyebrow="// FAQ"
          title="FingerprintJS alternative questions"
          intro="Short answers for teams comparing the two platforms."
        >
          <FaqList items={FAQ_ITEMS} />
        </SeoSection>

        <SeoSection
          id="sources"
          eyebrow="// Sources"
          title="Where these numbers come from"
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
