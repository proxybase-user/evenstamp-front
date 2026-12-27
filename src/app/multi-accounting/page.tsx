import type { Metadata } from 'next';
import CtaSection from '@/components/CtaSection';
import CodeBlock from '@/components/CodeBlock';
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
const canonicalUrl = `${siteUrl}/multi-accounting`;
const LAST_UPDATED = '2026-12-27';

export const metadata: Metadata = {
  title: 'Account Farming and Multi-Accounting Detection',
  description:
    'How account farming and multi-accounting work, why KYC and email checks miss them, and how cross-browser device identity links repeat accounts without punishing shared devices.',
  keywords: [
    'account farming',
    'multi-accounting',
    'multi-account fraud',
    'multi account abuse',
    'multi-accounting detection',
    'multi-accounting prevention',
    'duplicate account detection',
    'fake account detection',
    'account farming detection',
    'KYC fraud',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'Account Farming and Multi-Accounting Detection',
    description:
      'How account farming and multi-accounting work, why KYC and email checks miss them, and how cross-browser device identity links repeat accounts without punishing shared devices.',
    url: canonicalUrl,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Account Farming and Multi-Accounting Detection',
    description:
      'How account farming and multi-accounting work, why KYC and email checks miss them, and how cross-browser device identity links repeat accounts without punishing shared devices.',
  },
};

const FAQ_ITEMS = [
  {
    question: 'Is multi-accounting always fraud?',
    answer:
      'No. People keep work and personal accounts, families share devices, and privacy-conscious users switch browsers. Enforce on abuse patterns and value transfer rather than account count alone, and judge what the accounts do with their access.',
  },
  {
    question: 'How does device identity link accounts across browsers?',
    answer:
      'Evenstamp resolves a DeviceID from hardware, operating system, graphics, WASM, and network evidence. It is designed to recognize the same physical machine in Chrome, Safari, and Firefox, and every match carries a confidence score. Test the match rate on your own traffic before enforcement.',
  },
  {
    question: 'Does KYC stop multi-accounting?',
    answer:
      'Not by itself. KYC verifies a claimed identity at a point in time. Synthetic or borrowed identities can pass one verification each, and the same machine can run many KYC flows. Device identity adds the linkage axis that a document check does not cover.',
  },
  {
    question: 'What about shared devices and false positives?',
    answer:
      'They are real. Households, offices, cybercafés, and resold phones all create device collisions. Use confidence thresholds, review device clusters instead of auto-banning on one match, and keep an appeal path for legitimate account holders.',
  },
  {
    question: 'Can anti-detect browsers evade device identity?',
    answer:
      'Sometimes. Anti-detect browsers generate internally consistent profiles, and no vendor should promise a perfect wall. Evenstamp correlates hardware, behavior, network, and runtime evidence rather than trusting one signal. The goal is to make farming expensive at volume.',
  },
  {
    question: 'Is device fingerprinting legal under GDPR?',
    answer:
      'It can be, but legality depends on what you collect, your legal basis, retention, and where the data lives. Evenstamp supports first-party proxying and a self-hosted deployment for teams that must keep telemetry in their own environment. Confirm your basis with counsel.',
  },
  {
    question: 'How fast is integration, and what does it cost?',
    answer:
      'One script tag and one event listener. The Sandbox plan is free and capped at 1,000 identifications per month. Paid plans include a 14-day trial: Starter is $29 per month for 50,000 checks, Growth is $79 for 250,000, and Scale / Sovereign is $199 for 1,000,000 checks or unlimited self-hosted.',
  },
  {
    question: 'Does it work for native mobile apps?',
    answer:
      'The public SDK is web-focused. Native mobile clients would need the HTTP API, and the device signals available on iOS and Android differ from the browser.',
  },
  {
    question: 'How does multi-accounting detection work?',
    answer:
      'Multi-accounting detection links each new account to a DeviceID and checks which accounts already share that machine. Behavior, network, and runtime signals add context, and clusters route to review or step-up instead of an automatic ban.',
  },
  {
    question: 'How do you prevent multi-accounting?',
    answer:
      'Key caps and promotional credits to the DeviceID so a new account on a known machine inherits the history. Then apply the smallest action per device cluster: monitor, step up verification, limit bonuses and referrals, review, and block repeat high-risk machines last.',
  },
  {
    question: 'What is duplicate account detection?',
    answer:
      'Duplicate account detection looks for accounts that belong to the same person. Matching on email, phone, or payment data catches some. A DeviceID link catches the duplicates that changed every contact detail on a new account.',
  },
];

const SOURCES = [
  {
    label: 'Evenstamp: device identity guide',
    href: `${siteUrl}/device-identity`,
    note: 'How cross-browser DeviceID is resolved and where it stops short',
  },
  {
    label: 'Evenstamp: first-party fraud',
    href: `${siteUrl}/first-party-fraud`,
    note: 'The wider family: abuse by real customers across accounts and claims',
  },
  {
    label: 'Evenstamp: bot detection',
    href: `${siteUrl}/bot-detection`,
    note: 'Behavior, automation, and edge signals used in the risk score',
  },
  {
    label: 'Evenstamp: TLS fingerprinting',
    href: `${siteUrl}/tls-fingerprinting`,
    note: 'Wire-level telemetry that browser spoofing does not change',
  },
  {
    label: 'Evenstamp: free trial abuse playbook',
    href: `${siteUrl}/free-trial-abuse`,
    note: 'The trial-eligibility version of the same identity problem',
  },
  {
    label: 'Evenstamp: e-commerce fraud detection',
    href: `${siteUrl}/ecommerce-fraud-detection`,
    note: 'Promo abuse, reseller bots, and checkout controls',
  },
  {
    label: 'Evenstamp: privacy and GDPR',
    href: `${siteUrl}/privacy`,
    note: 'Data handling, retention, and first-party proxy posture',
  },
  {
    label: 'Evenstamp: pricing',
    href: `${siteUrl}/pricing`,
    note: 'Sandbox, Starter, Growth, and Scale / Sovereign limits',
  },
  {
    label: 'Multilogin',
    href: 'https://multilogin.com/',
    note: 'Commercial anti-detect browser with per-profile fingerprints',
  },
  {
    label: 'GoLogin',
    href: 'https://gologin.com/',
    note: 'Anti-detect browser profiles used for multi-accounting',
  },
];

const EMBED_SNIPPET = `<script src="https://evenstamp.com/embed/v1.js"
        data-site-key="es_pub_your_site_key"
        async></script>`;

const VERDICT_SNIPPET = `window.addEventListener('evenstamp:verdict', async (event) => {
  const { deviceId, isNewDevice, riskScore } = event.detail;

  await fetch('/api/account-risk', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ deviceId, isNewDevice, riskScore }),
  });
});`;

export default function MultiAccountingPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Multi-Accounting', path: '/multi-accounting' },
  ]);
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Account Farming and Multi-Accounting Detection',
    description:
      'A practical guide to linking farmed and duplicate accounts with cross-browser device identity, behavior, and network evidence.',
    url: canonicalUrl,
    datePublished: '2026-12-06',
    dateModified: LAST_UPDATED,
    author: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    about: [
      'Account farming',
      'Multi-accounting',
      'Multi-account fraud',
      'Duplicate account detection',
      'KYC fraud',
      'Device identity',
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
              <span className="text-ink">Multi-Accounting</span>
            </nav>
            <div className="eyebrow">// Identity graph playbook</div>
            <h1 className="text-3xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              Account farming and multi-accounting: stop one person from becoming
              fifty customers.
            </h1>
            <p className="text-base leading-relaxed text-ink-body">
              A multi-account operation is a portfolio: fresh emails, borrowed
              or synthetic identities, coherent browser profiles, and rotated
              networks. Each account is designed to pass on its own; the link is
              the machine creating them. KYC checks each claim; device identity
              checks the machine behind them. The enforcement policy decides what
              to do with that link.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#graph" className="button-primary !text-xs !py-2">
                See how accounts link
              </a>
              <a href="/pricing" className="button-secondary !text-xs !py-2">
                Start 14-day free trial
              </a>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Last updated 2026-12-27 · Product limits checked against the
              pricing page
            </p>
          </div>
          <div className="mt-8">
            <StatStrip
              stats={[
                {
                  value: '1',
                  label: 'Script tag to install on signup and login',
                },
                {
                  value: '1,000',
                  label: 'Free Sandbox identifications per month',
                },
                {
                  value: '$79',
                  label: 'Growth plan for 250,000 checks',
                },
                {
                  value: '14 days',
                  label: 'Free trial on paid plans',
                },
              ]}
            />
          </div>
        </SectionFrame>

        <SeoSection
          id="portfolio"
          eyebrow="// The portfolio"
          title="Each account looks new; the machine does not."
          intro="Farming is an inventory business. The operator does not need one perfect fake customer; they need many accounts that each pass the checks you run at signup."
        >
          <CardGrid
            items={[
              {
                title: 'Account farming',
                accent: 'green',
                body: (
                  <>
                    Accounts are created ahead of demand, aged, and sold. The
                    email, phone, and sometimes the identity are fresh; the
                    machine doing the work is not.
                  </>
                ),
              },
              {
                title: 'Synthetic identity rotation',
                accent: 'blue',
                body: (
                  <>
                    Borrowed or fabricated identities clear document checks one
                    at a time. KYC verifies each claimed identity; it does not
                    compare the machines behind them.
                  </>
                ),
              },
              {
                title: 'Browser profile factories',
                accent: 'yellow',
                body: (
                  <>
                    Anti-detect browsers give each account a coherent user
                    agent, canvas, WebGL, font set, and timezone. Cookie clearing
                    is no longer the main technique.
                  </>
                ),
              },
              {
                title: 'Network rotation',
                accent: 'purple',
                body: (
                  <>
                    Residential proxies and mobile IPs spread accounts across
                    ASNs and geographies. One operator can look like a national
                    customer base.
                  </>
                ),
              },
              {
                title: 'Bonus and referral harvesting',
                accent: 'red',
                body: (
                  <>
                    Accounts exist to redeem sign-up credits, referral bonuses,
                    and promotions, then move value to one beneficiary. The
                    accounts are the mechanism; the payout is the goal. See the{' '}
                    <a
                      href="/free-trial-abuse"
                      className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                    >
                      free trial abuse playbook
                    </a>{' '}
                    for the SaaS version of this loop, or{' '}
                    <a
                      href="/promo-abuse"
                      className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                    >
                      promo abuse prevention
                    </a>{' '}
                    for coupon and referral abuse.
                  </>
                ),
              },
              {
                title: 'Marketplace manipulation',
                accent: 'green',
                body: (
                  <>
                    Many accounts manufacture seller reputation, reviews, or
                    demand. The accounts are the product, and each one needs to
                    survive on its own.
                  </>
                ),
              },
            ]}
          />
        </SeoSection>

        <SeoSection
          id="why-controls-fail"
          eyebrow="// Why controls fail"
          title="Account checks answer a different question."
          intro="Every control below is worth keeping. Each one proves something about a claim, a document, or a single browser profile; none answers whether this machine has been seen before."
        >
          <CompareTable
            headers={['Control', 'What it proves', 'How the portfolio gets past it']}
            rows={[
              [
                'Email and phone verification',
                'Control of a contact point',
                'Disposable mail, rented numbers, verification farms',
              ],
              [
                'KYC document check',
                'A valid document tied to a claimed person',
                'Synthetic or borrowed identities; each check passes on its own',
              ],
              [
                'IP and geo rules',
                'A network location',
                'Residential proxies and mobile IPs',
              ],
              [
                'Browser fingerprint',
                'One browser profile looks familiar',
                'Anti-detect profiles with coherent spoofing',
              ],
              [
                'Email or phone linkage',
                'Shared contact data',
                'Deliberately unique contact data per account',
              ],
              [
                'Manual review',
                'A human looked once',
                'Volume, time, and dormant accounts that look normal',
              ],
            ]}
            caption="This table is qualitative. The common failure is treating one wrapper-level check as if it establishes a new customer."
          />
        </SeoSection>

        <SeoSection
          id="graph"
          eyebrow="// The graph"
          title="Account identity is a claim; device identity is evidence."
          intro="The useful signal is where the claims and the evidence intersect."
        >
          <CompareTable
            headers={[
              'Identifier',
              'Scope',
              'Survives cookie clear',
              'Survives browser switch',
            ]}
            rows={[
              ['Session cookie', 'One browser session', 'No', 'No'],
              ['Email address', 'A claimed contact point', 'Yes', 'Yes'],
              ['KYC identity', 'A claimed person', 'Yes', 'Yes'],
              ['BrowserID', 'One browser profile', 'Usually', 'No'],
              ['DeviceID', 'The physical machine', 'Usually', 'Yes, probabilistic'],
            ]}
            caption="BrowserID and DeviceID are probabilistic matches with confidence scores, not absolute identifiers. Email and KYC survive a browser switch because they are claims, not device evidence."
          />
          <div className="mt-8">
            <CardGrid
              items={[
                {
                  title: 'Cross-browser DeviceID',
                  accent: 'green',
                  body: (
                    <>
                      Evenstamp is designed to recognize the same physical
                      machine in Chrome, Safari, and Firefox. Clearing cookies or
                      switching browsers does not reset the hardware. See{' '}
                      <a
                        href="/device-identity"
                        className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                      >
                        how device identity works
                      </a>
                      . The{' '}
                      <a
                        href="/device-fingerprinting"
                        className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                      >
                        device fingerprinting guide
                      </a>{' '}
                      covers the signal layers behind it.
                    </>
                  ),
                },
                {
                  title: 'Behavior and automation',
                  accent: 'blue',
                  body: (
                    <>
                      Account-creation cadence, pointer kinematics, keystroke
                      timing, and scroll patterns separate a farmer running a
                      script from a person opening a second account. See{' '}
                      <a
                        href="/bot-detection"
                        className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                      >
                        bot detection
                      </a>
                      .
                    </>
                  ),
                },
                {
                  title: 'Network and edge telemetry',
                  accent: 'yellow',
                  body: (
                    <>
                      ASN, proxy and VPN labels, TCP TTL and MSS, and
                      TCP-versus-TLS RTT are used where the edge or probe exposes
                      them. A spoofed profile does not spoof the wire. See{' '}
                      <a
                        href="/tls-fingerprinting"
                        className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                      >
                        TLS fingerprinting
                      </a>
                      .
                    </>
                  ),
                },
                {
                  title: 'Runtime integrity',
                  accent: 'purple',
                  body: (
                    <>
                      CDP probes, canvas farbling traps, and cross-realm checks
                      look for the tools that automate account creation. They
                      raise the cost of running a farm without pretending every
                      automation signal is proof of fraud.
                    </>
                  ),
                },
              ]}
            />
          </div>
          <div className="mt-6">
            <Callout tone="blue" title="Probabilistic by design">
              Every identification returns a confidence score, a separate
              spoof/automation score, and individual anomaly findings. Device
              clusters are review evidence; the enforcement decision stays with
              your policy.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="detection"
          eyebrow="// Detection"
          title="Multi-accounting detection: how duplicate accounts get linked."
          intro="Multi-accounting detection starts from one question: does this new account belong to a machine you have seen before? Account farming detection, duplicate account checks, and referral-ring reviews are the same link seen from different angles."
        >
          <CompareTable
            headers={['Detection layer', 'What it compares', 'What it catches']}
            rows={[
              [
                'Device identity',
                'The DeviceID of the new account against every account already linked to that machine',
                'Account farming and duplicate account detection across emails, names, and browsers',
              ],
              [
                'Behavioral patterns',
                'Signup cadence, pointer and keystroke timing, and shared form patterns',
                'Scripted account creation, and operators who fill forms the same way',
              ],
              [
                'Network and edge',
                'IP, ASN, proxy labels, and TCP/TLS timing against earlier abuse clusters',
                'Residential proxy rotation and the VM infrastructure behind a farm',
              ],
              [
                'Runtime integrity',
                'Automation flags, patched browser APIs, and anti-detect inconsistencies',
                'Profile factories and automation tooling run at volume',
              ],
              [
                'Graph review',
                'Clusters of accounts that share devices, payment instruments, or claim patterns',
                'Referral rings and stored-credit harvesting that look like separate customers',
              ],
            ]}
            caption="A single match is a reason to look. A cluster with shared devices, timing, and value flows is a reason to act."
          />
          <div className="mt-6">
            <Callout tone="green" title="Direct answer">
              Multi-accounting detection links each new account to a
              DeviceID and checks which accounts already share that
              machine. Duplicate account detection can start from an email,
              phone, or payment match, but the device link is what survives
              a new address, a new name, and a new browser profile.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="kyc"
          eyebrow="// KYC boundary"
          title="KYC verifies a person; device identity links machines."
          intro="For fintech, crypto, and iGaming teams, KYC is mandatory and useful. It also works one account at a time: one identity, one account. Device identity adds the machine that keeps coming back."
        >
          <CompareTable
            headers={['Signal', 'What it establishes', 'What it misses']}
            rows={[
              [
                'KYC document',
                'A claimed identity passed verification',
                'The same machine behind multiple verified identities',
              ],
              [
                'Device identity',
                'Hardware linkage across accounts and browsers',
                'Who the person is',
              ],
              [
                'Behavior',
                'Whether the session looks automated or human',
                'Intent and identity',
              ],
              [
                'Network',
                'Infrastructure and location signals',
                'NAT and proxy ambiguity',
              ],
            ]}
            caption="No single signal decides an account. The combination is what supports a review or a limit."
          />
          <div className="mt-6">
            <Callout tone="yellow" title="Do not turn a match into a verdict">
              A shared device plus a passed KYC is a reason to look, not to close
              the account outright. Device clusters should route to review with
              confidence and behavioral context attached.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="enforcement"
          eyebrow="// Enforcement"
          title="Multi-accounting prevention: the smallest action that stops the portfolio."
          intro="Blocking every shared device is expensive and wrong. The ladder below keeps genuine multi-account users (and households) moving while making farming unprofitable."
        >
          <CompareTable
            headers={['Stage', 'What happens', 'When it fits']}
            rows={[
              [
                '1. Monitor',
                'Link accounts by DeviceID and surface clusters in the dashboard.',
                'First weeks, while you learn your collision rate',
              ],
              [
                '2. Add friction',
                'Require step-up verification when a new account shares a device with a high-risk cluster.',
                'Repeat device with risky behavior',
              ],
              [
                '3. Limit',
                'Cap bonuses, referral credit, or withdrawals per device cluster.',
                'Value-transfer patterns',
              ],
              [
                '4. Review',
                'Route clusters to fraud operations with confidence and behavior context.',
                'High-value accounts or ambiguous evidence',
              ],
              [
                '5. Block',
                'Deny account creation or freeze payouts for repeat high-risk machines.',
                'Sustained abuse after evidence',
              ],
            ]}
            caption="Start in monitor mode for at least two weeks. Measure legitimate device collisions before you tighten anything."
          />
          <div className="mt-6">
            <Callout tone="yellow" title="A shared device can be a household">
              Households, offices, cybercafés, and resold phones all create
              collisions. Use confidence thresholds, cluster-level risk, and
              appeals. A false positive on a depositing customer costs more than
              a farmed account.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="implementation"
          eyebrow="// Implementation"
          title="Attach a DeviceID to every account."
          intro="Evenstamp installs with one loader script. Your account service stores the DeviceID and uses it to find the cluster."
        >
          <div className="grid gap-4 md:grid-cols-3">
            <article className="card-feature !p-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-green">
                1. Create a site
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-body">
                In the dashboard, add your website and copy its{' '}
                <code className="font-mono text-[12px] text-ink">es_pub_…</code>{' '}
                key. Sandbox includes 1,000 checks per month.
              </p>
            </article>
            <article className="card-feature !p-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-blue">
                2. Add the loader
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-body">
                The loader identifies once per page load and dispatches an{' '}
                <code className="font-mono text-[12px] text-ink">
                  evenstamp:verdict
                </code>{' '}
                event with the result.
              </p>
            </article>
            <article className="card-feature !p-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-yellow">
                3. Index the device
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-body">
                Store the DeviceID with the account and index it. On signup,
                query the accounts already linked to that device to see the
                cluster.
              </p>
            </article>
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <CodeBlock
              title="embed/v1.js · site-wide install"
              language="html"
              code={EMBED_SNIPPET}
            />
            <CodeBlock
              title="signup page · capture the verdict"
              language="javascript"
              code={VERDICT_SNIPPET}
            />
          </div>
          <div className="mt-6 max-w-3xl space-y-3 text-sm leading-relaxed text-ink-body">
            <p>
              On the server, write the DeviceID to the account record and query
              by it when a new account is created. The engine returns a stable
              DeviceID for linked sessions and flags whether the current session
              is a new device, so your first rule can be as simple as surfacing
              every account that shares a DeviceID.
            </p>
            <p>
              Run it in monitor mode first. Compare device clusters against known
              customer accounts and support tickets before you put friction in
              front of anyone.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="pricing"
          eyebrow="// Pricing"
          title="What multi-accounting detection costs."
          intro="Prices below are the published monthly list prices. Annual billing and overage are on the pricing page."
        >
          <CompareTable
            headers={['Plan', 'Monthly price', 'Included', 'Fits']}
            rows={[
              ['Sandbox', '$0', '1,000 checks, hard cap', 'Proving linkage on test traffic'],
              ['Starter', '$29', '50,000 checks', 'Small marketplaces and SaaS'],
              [
                'Growth',
                '$79',
                '250,000 checks',
                'High-volume signup and promotional flows',
              ],
              [
                'Scale / Sovereign',
                '$199',
                '1,000,000 checks or unlimited self-hosted',
                'Regulated fintech, crypto, and iGaming',
              ],
            ]}
            caption="Source: Evenstamp pricing page, checked 2026-12-27. Overage is $0.80 per 10,000 checks on Starter, $0.50 on Growth, and $0.30 on Scale Cloud. Paid plans include a 14-day free trial."
          />
          <div className="mt-6">
            <p className="max-w-3xl text-sm leading-relaxed text-ink-body">
              For regulated teams, the self-hosted option on Scale / Sovereign
              keeps device telemetry inside your own environment. The{' '}
              <a
                href="/alternatives/fingerprintjs"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                FingerprintJS comparison
              </a>{' '}
              shows the equal-volume pricing math.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="faq"
          eyebrow="// FAQ"
          title="Multi-accounting questions"
          intro="Short answers for fraud and risk teams deciding whether device identity belongs in the account flow."
        >
          <FaqList items={FAQ_ITEMS} />
        </SeoSection>

        <SeoSection
          id="sources"
          eyebrow="// Sources"
          title="Where these claims come from"
          intro="Product limits and prices were checked against Evenstamp pages on December 27, 2026. External links describe anti-detect browser capabilities."
        >
          <SourceList items={SOURCES} />
        </SeoSection>

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
