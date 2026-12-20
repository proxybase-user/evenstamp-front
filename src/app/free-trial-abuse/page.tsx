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
const canonicalUrl = `${siteUrl}/free-trial-abuse`;
const LAST_UPDATED = '2026-12-20';

export const metadata: Metadata = {
  title: 'Free Trial Abuse: How to Stop Repeat Signups',
  description:
    'How free trial abuse works, why email, IP, and cookie checks miss it, and how cross-browser device identity limits repeat trials without blocking real users.',
  keywords: [
    'free trial abuse',
    'trial abuse',
    'free trial abuse prevention',
    'prevent free trial abuse',
    'trial abuse detection',
    'free trial fraud',
    'one trial per device',
    'duplicate account detection',
    'trial abuse SaaS',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'Free Trial Abuse: How to Stop Repeat Signups',
    description:
      'How free trial abuse works, why email, IP, and cookie checks miss it, and how cross-browser device identity limits repeat trials without blocking real users.',
    url: canonicalUrl,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Trial Abuse: How to Stop Repeat Signups',
    description:
      'How free trial abuse works, why email, IP, and cookie checks miss it, and how cross-browser device identity limits repeat trials without blocking real users.',
  },
};

const FAQ_ITEMS = [
  {
    question: 'How do AI credits change free trial abuse?',
    answer:
      'Metered trials turn every reset into a direct cost: API calls, GPU minutes, model tokens, or storage. A per-account limit does not help when the same device can open a new account. Track usage by DeviceID and cap the credit pool per device so a second trial on the same machine inherits the used state.',
  },
  {
    question: 'Will this block legitimate users on shared devices?',
    answer:
      'It can, if you enforce bluntly. Device identity is evidence, not a verdict on its own. Start in monitor mode, require verification instead of blocking when confidence is low, and keep an appeal path. Shared family computers, office machines, and resold devices are the common false-positive sources.',
  },
  {
    question: 'Is device fingerprinting legal under GDPR?',
    answer:
      'It can be, but legality depends on what you collect, your legal basis, retention, and where the data lives. Evenstamp supports first-party proxying and a self-hosted deployment for teams that must keep telemetry inside their own environment. Confirm your basis with counsel for your jurisdiction.',
  },
  {
    question: 'Does incognito mode stop device identity?',
    answer:
      'No. Incognito clears cookies and local storage. It does not change the GPU, fonts, WASM math, or the network path. Those signals can still support a match, with confidence depending on how much evidence is available in that browser.',
  },
  {
    question: 'Can anti-detect browsers beat this?',
    answer:
      'Sometimes, and no vendor should claim otherwise. Anti-detect browsers are built to make each profile internally consistent. Evenstamp correlates hardware, behavior, network, and runtime evidence instead of trusting any single signal. The goal is to make the loop expensive at volume.',
  },
  {
    question: 'Do I have to block repeat signups?',
    answer:
      'No. Most teams start by flagging for review or requiring verification when a device has already taken a trial. Blocking is the last rung of the enforcement ladder; use it for repeated high-risk attempts after you have evidence.',
  },
  {
    question: 'How long does integration take?',
    answer:
      'One script tag and one event listener. Most teams see verdicts in staging the same afternoon. The longer task is choosing thresholds, which is why we recommend a monitor period before you enforce anything.',
  },
  {
    question: 'Does it work for native mobile apps?',
    answer:
      'The public SDK is web-focused. Native mobile clients would need the HTTP API, and the device signals available on iOS and Android differ from the browser.',
  },
  {
    question: 'What does it cost to test?',
    answer:
      'The Sandbox plan is free and capped at 1,000 identifications per month. Paid plans include a 14-day free trial: Starter is $29 per month for 50,000 checks, Growth is $79 for 250,000, and Scale / Sovereign is $199 for 1,000,000 checks or unlimited self-hosted.',
  },
];

const SOURCES = [
  {
    label: 'Evenstamp: pricing',
    href: `${siteUrl}/pricing`,
    note: 'Sandbox, Starter, Growth, and Scale / Sovereign limits and overage rates',
  },
  {
    label: 'Evenstamp: device identity guide',
    href: `${siteUrl}/device-identity`,
    note: 'How cross-browser DeviceID is resolved and where it stops short',
  },
  {
    label: 'Evenstamp: bot detection',
    href: `${siteUrl}/bot-detection`,
    note: 'Behavior, automation, and edge signals used in the risk score',
  },
  {
    label: 'Evenstamp: canvas fingerprinting',
    href: `${siteUrl}/canvas-fingerprinting`,
    note: 'Client-side rendering signals and anti-detect limitations',
  },
  {
    label: 'Evenstamp: TLS fingerprinting',
    href: `${siteUrl}/tls-fingerprinting`,
    note: 'Wire-level telemetry that browser spoofing does not change',
  },
  {
    label: 'Evenstamp: privacy and GDPR',
    href: `${siteUrl}/privacy`,
    note: 'Data handling, retention, and first-party proxy posture',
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

  await fetch('/api/trial-eligibility', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ deviceId, isNewDevice, riskScore }),
  });
});`;

export default function FreeTrialAbusePage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Free Trial Abuse', path: '/free-trial-abuse' },
  ]);
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Free Trial Abuse: How to Stop Repeat Signups',
    description:
      'A practical guide to free trial abuse detection and prevention using cross-browser device identity, behavior, and network evidence.',
    url: canonicalUrl,
    datePublished: '2026-12-06',
    dateModified: LAST_UPDATED,
    author: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    about: [
      'Free trial abuse',
      'Trial abuse prevention',
      'Device fingerprinting',
      'Device identity',
      'Multi-accounting',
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
              <span className="text-ink">Free Trial Abuse</span>
            </nav>
            <div className="eyebrow">// Abuse playbook</div>
            <h1 className="text-3xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              Free trial abuse: stop the same machine from starting over.
            </h1>
            <p className="text-base leading-relaxed text-ink-body">
              Trial abuse works as a loop: a fresh email, a clean browser
              profile, a new network path, and the same laptop underneath. If
              eligibility only checks the wrapper, every pass looks like a new
              customer. The goal is to break the loop without turning away real
              users.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#stack" className="button-primary !text-xs !py-2">
                See what survives the loop
              </a>
              <a href="/pricing" className="button-secondary !text-xs !py-2">
                Start 14-day free trial
              </a>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Last updated 2026-12-20 · Product limits checked against the
              pricing page
            </p>
          </div>
          <div className="mt-8">
            <StatStrip
              stats={[
                {
                  value: '1',
                  label: 'Script tag to install on your signup pages',
                },
                {
                  value: '1,000',
                  label: 'Free Sandbox identifications per month',
                },
                {
                  value: '$29',
                  label: 'Starter plan for 50,000 checks',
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
          id="loop"
          eyebrow="// The loop"
          title="New email, same machine."
          intro="Most detection advice treats trial abuse as a signup-fraud problem. It is a linkage problem. The abuser can reset every identifier your site controls except the hardware and its behavior."
        >
          <CardGrid
            items={[
              {
                title: 'A fresh email',
                accent: 'green',
                body: (
                  <>
                    Plus-addressing and catch-all domains make unlimited
                    addresses on one inbox, and disposable providers cost
                    pennies. Email verification proves only that someone
                    controls an inbox.
                  </>
                ),
              },
              {
                title: 'Clean browser storage',
                accent: 'blue',
                body: (
                  <>
                    Incognito, a cleared profile, or a new local profile removes
                    cookies and local storage. That is the browser working as
                    designed.
                  </>
                ),
              },
              {
                title: 'A different browser fingerprint',
                accent: 'yellow',
                body: (
                  <>
                    Anti-detect browsers such as Multilogin and GoLogin generate
                    a coherent user agent, canvas, WebGL, font set, and timezone
                    per profile. Each profile looks like a distinct browser.
                  </>
                ),
              },
              {
                title: 'A rotated network path',
                accent: 'purple',
                body: (
                  <>
                    Residential proxies and mobile IPs put the same person
                    behind many addresses. IP reputation is shared by everyone
                    on that NAT.
                  </>
                ),
              },
              {
                title: 'A fresh payment instrument',
                accent: 'red',
                body: (
                  <>
                    Virtual and prepaid cards pass card-on-file checks that only
                    test validity.
                  </>
                ),
              },
              {
                title: 'An automated signup',
                accent: 'green',
                body: (
                  <>
                    Scripted flows run the loop at scale. They also tend to
                    produce synthetic pointer and keyboard trajectories that
                    real people do not.
                  </>
                ),
              },
            ]}
          />
        </SeoSection>

        <SeoSection
          id="compute-cost"
          eyebrow="// Why it matters now"
          title="Free trial abuse is now a compute-cost problem."
          intro="When a trial bundles API calls, GPU minutes, model tokens, or storage, every reset is a real bill. The wrapper costs pennies; the compute behind it does not."
        >
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              Trials used to be a seat and a few clicks. Now many trials are
              metered usage: credits, generations, tokens, or compute minutes.
              A person who takes ten trials burns ten credit pools you pay for,
              and the reset loop above still applies.
            </p>
            <p>
              Cap the credit pool per device, not per account. If a DeviceID has
              already consumed a trial, the next account on that machine should
              inherit the used state instead of starting a fresh grant. The{' '}
              <a
                href="/multi-accounting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                multi-accounting playbook
              </a>{' '}
              covers the version where one operator runs hundreds of accounts.
              The same loop drives welcome codes and referral bonuses; the{' '}
              <a
                href="/promo-abuse"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                promo abuse playbook
              </a>{' '}
              covers that version.
            </p>
          </div>
          <div className="mt-6">
            <Callout tone="yellow" title="One trial per device includes the credits">
              Bind the metered grant to the same DeviceID as the trial. If a
              second signup is blocked but credits are keyed to the email
              address, the loop reopens.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="why-controls-fail"
          eyebrow="// Why controls fail"
          title="Each control is useful, but none answers the real question alone."
          intro="The controls below are worth keeping. The gap is that each one proves something narrow about the wrapper, while the abuse loop only needs the wrapper to change."
        >
          <CompareTable
            headers={['Control', 'What it proves', 'How the loop gets past it']}
            rows={[
              [
                'Email verification',
                'Someone controls an inbox',
                'Aliases, catch-all domains, disposable mail',
              ],
              [
                'IP rate limits',
                'One address is hitting you',
                'CGNAT, mobile networks, residential proxy pools',
              ],
              [
                'Cookie or local storage flag',
                'One browser profile is returning',
                'Incognito, cleared storage, new profile',
              ],
              [
                'Card verification',
                'A payment instrument is valid',
                'Virtual and prepaid cards',
              ],
              [
                'CAPTCHA',
                'A human solved one challenge',
                'Solver farms and human-assisted automation',
              ],
              [
                'Device fingerprint alone',
                'One browser build looks familiar',
                'Profile-randomizing anti-detect browsers',
              ],
            ]}
            caption="This table is qualitative. Every control listed has legitimate uses; the point is that signup eligibility needs a signal the abuser cannot cheaply reset."
          />
        </SeoSection>

        <SeoSection
          id="stack"
          eyebrow="// What survives"
          title="The machine is the part abusers cannot cheaply replace."
          intro="Evenstamp builds a device verdict from layers that are hard to change consistently, then reports how much confidence the evidence supports."
        >
          <CardGrid
            items={[
              {
                title: 'Hardware and silicon invariants',
                accent: 'green',
                body: (
                  <>
                    Canvas rendering, WebGL limits, WebGPU subgroup behavior,
                    WASM math constants, audio, and font sets are collected in
                    the browser. Anti-detect profiles randomize these, but they
                    must stay coherent with the claimed OS, GPU, and browser.
                    See{' '}
                    <a
                      href="/canvas-fingerprinting"
                      className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                    >
                      canvas fingerprinting
                    </a>
                    . The{' '}
                    <a
                      href="/device-fingerprinting"
                      className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                    >
                      device fingerprinting guide
                    </a>{' '}
                    explains how the layers combine.
                  </>
                ),
              },
              {
                title: 'Cross-browser identity',
                accent: 'blue',
                body: (
                  <>
                    The DeviceID is designed to recognize the same physical
                    machine in Chrome, Safari, and Firefox. Clearing cookies or
                    switching browsers does not reset the hardware. See{' '}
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
              {
                title: 'Behavior and automation',
                accent: 'yellow',
                body: (
                  <>
                    Pointer kinematics, keystroke dwell and flight, scroll
                    inertia, and touch patterns separate scripted signups from
                    people exploring a product. The engine scores behavior, not
                    presence alone. See{' '}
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
                accent: 'purple',
                body: (
                  <>
                    ASN, proxy and VPN labels, TCP TTL and MSS, and TCP-versus-TLS
                    RTT are used where the edge or probe exposes them. A spoofed
                    browser does not spoof the wire. See{' '}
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
            ]}
          />
          <div className="mt-6">
            <Callout tone="blue" title="Probabilistic by design">
              Every identification returns a confidence score, a separate
              spoof/automation score, and individual anomaly findings. You choose
              the threshold, and a low-confidence match is reported as low
              confidence.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="enforcement"
          eyebrow="// Enforcement"
          title="Detection and enforcement are separate decisions."
          intro="The cheapest control is a response that keeps good users moving and makes the loop unprofitable."
        >
          <CompareTable
            headers={['Stage', 'What happens', 'When it fits']}
            rows={[
              [
                '1. Monitor',
                'Log deviceId, isNewDevice, and riskScore. No user-visible change.',
                'First two weeks, while you learn your collision rate',
              ],
              [
                '2. Add friction',
                'Require email or phone verification when a device has taken a trial before.',
                'Repeat device with otherwise low risk',
              ],
              [
                '3. Limit',
                'Shorten the trial or cap credits per device.',
                'Repeat device with an abuse pattern',
              ],
              [
                '4. Review',
                'Queue the signup for manual review or support contact.',
                'High risk with an account that still looks real',
              ],
              [
                '5. Block',
                'Decline the signup or end the trial.',
                'Repeated high-risk attempts after evidence',
              ],
            ]}
            caption="Start in monitor mode for at least two weeks. Measure how many legitimate signups share a device before you tighten anything."
          />
          <div className="mt-6">
            <Callout tone="yellow" title="Plan for false positives">
              Shared family computers, office machines, cybercafés, resold
              devices, and privacy browsers all create device collisions. Use
              confidence thresholds, keep an appeal path, and never make one
              signal the whole decision. A false positive on a paying customer
              costs more than a free trial.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="implementation"
          eyebrow="// Implementation"
          title="Put device identity in the signup path."
          intro="Evenstamp installs with one loader script and returns a verdict to your page. Your signup endpoint decides what to do with it."
        >
          <div className="grid gap-4 md:grid-cols-3">
            <article className="card-feature !p-6">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-green">
                1. Create a site
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-body">
                In the dashboard, add your website and copy its{' '}
                <code className="font-mono text-[12px] text-ink">es_pub_…</code>{' '}
                key. Sandbox includes 1,000 checks per month, so you can wire
                the flow before you pay for anything.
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
                3. Enforce on your server
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-body">
                Store the DeviceID with the trial record. A returning device can
                then be verified, limited, reviewed, or blocked using the ladder
                above.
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
              On the server, check whether that DeviceID already has a trial. If
              it does, apply the next rung of your ladder instead of issuing a
              second one. The engine returns a stable DeviceID for linked
              sessions and flags whether the current session is a new device, so
              your first rule can be as simple as one trial per DeviceID.
            </p>
            <p>
              Run it in monitor mode first. Compare device-linked signups
              against your support tickets and known customers before you put
              friction in front of anyone.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="pricing"
          eyebrow="// Pricing"
          title="What trial-abuse protection costs."
          intro="Prices below are the published monthly list prices. Annual billing and overage are on the pricing page."
        >
          <CompareTable
            headers={['Plan', 'Monthly price', 'Included', 'Fits']}
            rows={[
              ['Sandbox', '$0', '1,000 checks, hard cap', 'Proving the install'],
              ['Starter', '$29', '50,000 checks', 'AI SaaS and small web apps'],
              [
                'Growth',
                '$79',
                '250,000 checks',
                'High-volume signup and trial flows',
              ],
              [
                'Scale / Sovereign',
                '$199',
                '1,000,000 checks or unlimited self-hosted',
                'Regulated and high-volume teams',
              ],
            ]}
            caption="Source: Evenstamp pricing page, checked 2026-12-13. Overage is $0.80 per 10,000 checks on Starter, $0.50 on Growth, and $0.30 on Scale Cloud. Paid plans include a 14-day free trial."
          />
          <div className="mt-6">
            <p className="max-w-3xl text-sm leading-relaxed text-ink-body">
              For a team comparing this against a per-call device
              intelligence contract, the relevant number is the equal-volume cost
              at your monthly signup count, not the list price of the first tier.
              The{' '}
              <a
                href="/alternatives/fingerprintjs"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                FingerprintJS comparison
              </a>{' '}
              shows that math at four volumes.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="faq"
          eyebrow="// FAQ"
          title="Free trial abuse questions"
          intro="Short answers for teams deciding whether device identity belongs in the signup path."
        >
          <FaqList items={FAQ_ITEMS} />
        </SeoSection>

        <SeoSection
          id="sources"
          eyebrow="// Sources"
          title="Where these claims come from"
          intro="Product limits and prices were checked against Evenstamp pages on December 13, 2026. External links describe anti-detect browser capabilities."
        >
          <SourceList items={SOURCES} />
        </SeoSection>

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
