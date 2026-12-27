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
const canonicalUrl = `${siteUrl}/bot-detection`;

export const metadata: Metadata = {
  title: 'Bot Detection: Identify the Machine Behind the Request',
  description:
    'Bot detection that links headless browsers, scrapers, scalpers, and AI agents to a device. Hardware, wire, and behavior signals in one risk score.',
  keywords: [
    'bot detection',
    'bot management solutions',
    'bot detection software',
    'bot detection tools',
    'best bot detection software',
    'bot detection api',
    'bot traffic detection',
    'headless browser detection',
    'scraping protection',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'Bot Detection: Identify the Machine Behind the Request',
    description:
      'Bot detection that links headless browsers, scrapers, scalpers, and AI agents to a device. Hardware, wire, and behavior signals in one risk score.',
    url: canonicalUrl,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bot Detection: Identify the Machine Behind the Request',
    description:
      'Bot detection that links headless browsers, scrapers, scalpers, and AI agents to a device. Hardware, wire, and behavior signals in one risk score.',
  },
};

const FAQ_ITEMS = [
  {
    question: 'Does Evenstamp replace Cloudflare bot management or a WAF?',
    answer:
      'No. A WAF and a CDN bot manager see the request at the edge. Evenstamp sees the device across sessions, browsers, and networks. Run both and combine the verdicts in your own policy.',
  },
  {
    question: 'Can Evenstamp detect headless Chrome and Playwright?',
    answer:
      'It looks for automation flags, CDP artifacts, patched browser APIs, and inconsistencies between browser realms. A careful operator can reduce those signals. Treat the output as evidence, not a single verdict.',
  },
  {
    question: 'Does Evenstamp block bots automatically?',
    answer:
      'It returns a DeviceID and a risk score from 0 to 100. You decide whether to allow, challenge, rate-limit, or block. Most teams run in shadow mode first and enforce after measuring false positives.',
  },
  {
    question: 'How much latency does bot detection add?',
    answer:
      'The engine targets under 50ms of added latency per identification. The browser sends one sealed payload, and the decision returns with the ingest response.',
  },
  {
    question: 'Does bot detection work without cookies?',
    answer:
      'Yes. Device and hardware signals do not depend on cookies, so clearing them does not reset the identity. The DeviceID persists as long as the hardware and browser stack look the same.',
  },
  {
    question: 'Can it detect AI agents and browser-use tools?',
    answer:
      'Partly. Agents that drive a real browser produce a real device and can look legitimate. Evenstamp can flag automation and behavioral tells, but agent traffic often needs its own allow, verify, or block policy. The AI agent detection guide covers that case.',
  },
  {
    question: 'How do I choose bot detection software?',
    answer:
      'Match the approach to the traffic you lose. Edge bot management suits request floods, behavioral checks suit scripted interaction, and device identity suits the same machine returning under new accounts. Test candidates against traffic you already know is bad before you commit.',
  },
  {
    question: 'How do I test bot detection on my traffic?',
    answer:
      'Start with the Sandbox tier, which includes 1,000 identifications per month. Run the SDK in shadow mode on one workflow, compare the verdicts against your existing rule outcomes, then set thresholds.',
  },
];

const BOT_TYPES: Array<{
  title: string;
  body: ReactNode;
  accent: 'green' | 'blue' | 'yellow' | 'red' | 'purple';
}> = [
  {
    title: 'Inventory scalpers',
    accent: 'red',
    body: (
      <>
        Automated buyers complete checkout in seconds and rotate proxies between
        drops. Device identity links the sessions that share one machine, even
        when the accounts and IPs differ.
      </>
    ),
  },
  {
    title: 'Credential stuffers',
    accent: 'yellow',
    body: (
      <>
        One machine works through a list of accounts. The login cadence is
        scripted, and the device repeats across many usernames. Both signals are
        visible before a successful takeover.
      </>
    ),
  },
  {
    title: 'Promo and trial abusers',
    accent: 'green',
    body: (
      <>
        A new email and a cleared cookie look like a new customer. The laptop
        does not. Device history exposes repeat redemptions that account-level
        checks miss. See the{' '}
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
    title: 'Content scrapers',
    accent: 'blue',
    body: (
      <>
        Modern scrapers run real browsers and render JavaScript. Runtime
        integrity and request cadence separate a headless farm from a customer,
        but policy has to distinguish them from legitimate crawlers.
      </>
    ),
  },
  {
    title: 'AI agents',
    accent: 'purple',
    body: (
      <>
        Browser-use agents open pages, click, and type on behalf of a person.
        The machine may be real. Classify the traffic before you decide whether
        to allow it, verify it, or block it.
      </>
    ),
  },
  {
    title: 'API abusers',
    accent: 'red',
    body: (
      <>
        Direct API calls skip the browser entirely. Device signals do not cover
        that path. Use account velocity, key reputation, and wire telemetry at
        the edge instead.
      </>
    ),
  },
];

export default function BotDetectionPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Bot Detection', path: '/bot-detection' },
  ]);
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Bot Detection: Identify the Machine Behind the Request',
    description:
      'How device identity, hardware probes, behavior, and wire telemetry combine to detect scrapers, scalpers, credential stuffers, and AI agents.',
    url: canonicalUrl,
    datePublished: '2026-11-29',
    dateModified: '2026-12-27',
    author: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    about: [
      'Bot detection',
      'Bot management',
      'Headless browser detection',
      'Device identity',
      'Scraping protection',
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
              <span className="text-ink">Bot Detection</span>
            </nav>
            <div className="eyebrow">// Bot detection</div>
            <h1 className="text-3xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              Bot detection is easier when you identify the machine behind the
              request.
            </h1>
            <p className="text-base leading-relaxed text-ink-body">
              Most bot checks start with the request. User agent strings, IP
              reputation, rate limits, and a CAPTCHA when something looks wrong.
              Cheap bots fall out immediately. The ones that cost you money run
              real browsers, rotate residential proxies, and answer the
              challenge.
            </p>
            <p className="text-base leading-relaxed text-ink-body">
              Evenstamp adds a device layer. The SDK collects hardware, runtime,
              and behavior signals, seals them in the browser, and sends the
              payload to the engine. The engine returns a DeviceID with a risk
              score from 0 to 100. A hundred sessions can link to one machine
              even when every cookie, account, and IP is new.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#signals" className="button-primary !text-xs !py-2">
                See the signals
              </a>
              <a href="/pricing" className="button-secondary !text-xs !py-2">
                Start free trial
              </a>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Last updated 2026-12-27 · Complements WAF, CAPTCHA, and rate limits
            </p>
          </div>
          <div className="mt-8">
            <StatStrip
              stats={[
                {
                  value: '0-100',
                  label: 'Risk score returned with every session',
                },
                {
                  value: '<50ms',
                  label: 'Added latency per identification',
                },
                {
                  value: '5',
                  label: 'Signal layers weighted in one verdict',
                },
                {
                  value: '3',
                  label: 'Browsers linked by one DeviceID',
                },
              ]}
            />
          </div>
        </SectionFrame>

        <SeoSection
          id="what-counts-as-a-bot"
          eyebrow="// The traffic"
          title="The expensive bots run real browsers."
          intro="A curling user agent is easy to catch. The expensive abuse looks like a customer until you compare the machine behind it."
        >
          <CardGrid items={BOT_TYPES} columns={3} />
          <div className="mt-6">
            <Callout tone="yellow" title="Classify before you block">
              A scraper, a scalper, and a browser agent can all be automated.
              They do not deserve the same policy. Decide what each class is
              allowed to do before you write a rule.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="signals"
          eyebrow="// Signals"
          title="Evidence that survives a new cookie."
          intro="Every layer below can be faked on its own. Faking all of them at the same time, consistently, is the hard part."
        >
          <CompareTable
            headers={['Layer', 'What it reveals', 'Why it holds up']}
            rows={[
              [
                'Browser integrity',
                'Automation flags, CDP artifacts, patched APIs, differences between the main thread, a worker, and an iframe',
                'A tool that patches one realm rarely patches all of them with the same behavior',
              ],
              [
                'Hardware',
                'GPU limits, WebGL and WebGPU capabilities, shader timing, WebAssembly math results',
                'A spoofed GPU string is easy. Matching the timing and limits of that GPU is not',
              ],
              [
                'Behavior',
                'Pointer velocity and jerk, keystroke dwell and flight, scroll inertia, touch pressure',
                'Scripts tend to move in straight lines at constant speed and type on a fixed cadence',
              ],
              [
                'Network and wire',
                'ASN, proxy and VPN labels, TCP TTL and MSS, TCP versus TLS round-trip timing, JA4',
                'Catches the VM and proxy infrastructure around the browser, not only the browser itself',
              ],
              [
                'Identity graph',
                'BrowserID and DeviceID across sessions, browsers, and networks',
                'One machine that keeps returning is more suspicious than one session that looks odd',
              ],
            ]}
            caption="No single layer is decisive. The engine weights agreement across layers and reports per-rule findings your team can inspect."
          />
        </SeoSection>

        <SeoSection
          id="detection-to-policy"
          eyebrow="// From score to policy"
          title="Turn the score into a policy."
          intro="Blocking every high score punishes shared devices and unusual customers. A tiered response keeps false positives away from the checkout."
        >
          <CompareTable
            headers={['Situation', 'Suggested action', 'Why']}
            rows={[
              [
                'Normal behavior, low risk',
                'Allow',
                'Most traffic should pass without friction. Save challenges for uncertainty',
              ],
              [
                'New device, high-value action',
                'Step up',
                'Ask for a second factor or a CAPTCHA instead of blocking a possible customer',
              ],
              [
                'Device seen in prior abuse',
                'Rate-limit or hold',
                'Repeat identity is stronger evidence than a single session score',
              ],
              [
                'High automation confidence',
                'Block or challenge',
                'Reserve hard blocks for sessions you can explain in a review',
              ],
              [
                'Shared or ambiguous device',
                'Manual review',
                'Family laptops, offices, and library computers produce collisions',
              ],
            ]}
            caption="Set thresholds with your fraud or trust team. Measure the false-positive rate before you enforce."
          />
        </SeoSection>

        <SeoSection
          id="where-it-fits"
          eyebrow="// Where it fits"
          title="Five entry points, one identity."
          intro="Start with the workflow that loses the most money. The same DeviceID follows the visitor across the others."
        >
          <CompareTable
            headers={['Workflow', 'What to check', 'Suggested action']}
            rows={[
              [
                'Signup',
                'Device history and accounts per device',
                'Limit or verify new accounts from a known device',
              ],
              [
                'Login',
                'Device match against account history',
                'Step up authentication when the device is new',
              ],
              [
                'Checkout and drops',
                'Device risk plus request velocity',
                'Hold high-risk orders for review or queue protection',
              ],
              [
                'Promo and trial redemption',
                'Prior redemptions on the same device',
                'Reject repeat redemptions or route them to support',
              ],
              [
                'Content access',
                'Automation signals and request cadence',
                'Rate-limit scrapers while allowing verified crawlers',
              ],
            ]}
            caption="Evenstamp is not a WAF or a CDN. It feeds the identity signal into the systems that already make access and fulfillment decisions."
          />
        </SeoSection>

        <SeoSection
          id="software"
          eyebrow="// Software approaches"
          title="Bot detection software compared by approach."
          intro="Most lists of best bot detection software rank vendors by category. The more useful question is which detection approach fits the traffic you are losing. Most production stacks combine two or more."
        >
          <CompareTable
            headers={[
              'Approach',
              'How it decides',
              'Catches',
              'Leaves to another layer',
            ]}
            rows={[
              [
                'Edge bot management and WAF (Cloudflare, Akamai, DataDome, HUMAN)',
                'Request reputation, edge heuristics, rate limits, and challenges before the request reaches your app',
                'Volumetric attacks, known-bad IPs, and automated request patterns',
                'The same real browser coming back under new accounts, IPs, and cookies',
              ],
              [
                'CAPTCHA and challenge widgets (hCaptcha, reCAPTCHA)',
                'Challenges a session that looks uncertain',
                'Basic automation and low-effort abuse',
                'The link between a challenged session and the device behind it',
              ],
              [
                'Behavioral analytics',
                'Pointer paths, keystroke cadence, scroll, and interaction timing',
                'Scripted interaction and some browser automation',
                'The machine itself once the bot drives a real browser',
              ],
              [
                'Device identity (Evenstamp, Fingerprint)',
                'Hardware, network, and behavior signals resolve a DeviceID across sessions and browsers',
                'Repeat machines behind new accounts, proxies, and cookie clears',
                'DDoS protection, verified-crawler policy, and edge network controls',
              ],
              [
                'Log and rate analysis',
                'Historical patterns in request logs and account activity',
                'Bursts and slow abuse after the fact',
                'Slow abuse that stays under thresholds and changes identity between sessions',
              ],
            ]}
            caption="Categories overlap and vendors bundle several approaches. The table describes what each approach is built to see. Test candidates against traffic you already know is bad."
          />
          <div className="mt-6">
            <Callout tone="green" title="Direct answer">
              Bot detection software works by inspecting the request (edge
              and rate rules), the browser (behavior and automation checks),
              or the device behind it (device identity). Choose the layer
              that sees the abuse you actually lose, then feed its verdict
              into one policy.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="limits"
          eyebrow="// Limits"
          title="What bot detection will not do for you."
          intro="Know the edges before you promise the fraud team a silver bullet."
        >
          <CompareTable
            headers={['Claim', 'Reality']}
            rows={[
              [
                'Stops DDoS and L3/L4 attacks',
                'That is edge work. Evenstamp scores sessions, not packets, and should sit behind a WAF or CDN',
              ],
              [
                'Replaces CAPTCHA',
                'It can decide when a challenge is warranted. The challenge itself is a separate tool',
              ],
              [
                'Manages verified crawlers',
                'Robots.txt, good-bot verification, and crawler allowlists are separate policy. Do not treat every bot as hostile',
              ],
              [
                'Proves fraudulent intent',
                'A high score says the session looks automated or risky. A human still owns the decision and the appeal path',
              ],
              [
                'Covers direct API traffic',
                'The SDK runs in a browser. API abuse needs account, key, and wire-level controls instead',
              ],
            ]}
            caption="Use the score as one layer. A layered program beats a single-signal block."
          />
        </SeoSection>

        <SeoSection
          id="measurement"
          eyebrow="// Measurement"
          title="Four numbers to watch before and after rollout."
          intro="A bot verdict is only useful if it changes a decision without punishing real customers."
        >
          <CardGrid
            items={[
              {
                title: 'Automation rate by action',
                accent: 'green',
                body: (
                  <>
                    Measure the share of signups, logins, and checkouts that
                    score as automated. A single global rate hides which
                    workflow is under attack.
                  </>
                ),
              },
              {
                title: 'False-positive rate',
                accent: 'blue',
                body: (
                  <>
                    The share of legitimate customers challenged or blocked. Run
                    in shadow mode first and compare the device verdict against
                    what your team would have done.
                  </>
                ),
              },
              {
                title: 'Repeat-device rate',
                accent: 'yellow',
                body: (
                  <>
                    The share of flagged sessions that link to a device already
                    seen in a risky context. Repeat identity is the signal your
                    old stack could not see.
                  </>
                ),
              },
              {
                title: 'Review load',
                accent: 'purple',
                body: (
                  <>
                    A good score routes uncertain cases to review and leaves
                    clear cases alone. Watch the queue, not only the block rate.
                  </>
                ),
              },
            ]}
          />
        </SeoSection>

        <SeoSection
          id="how-evenstamp-works"
          eyebrow="// How Evenstamp works"
          title="Collect in the browser, decide on your server."
          intro="The SDK collects device and browser signals, encrypts the payload in the browser, and sends it to your backend or ours. The engine returns a DeviceID and a risk score."
        >
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              Matching is conservative. Signals are weighted across GPU,
              operating system and display, WebAssembly math, behavior, and
              network. A candidate must clear a similarity threshold before it
              can link to an existing device. High-risk sessions cannot
              overwrite the stable attributes that anchor an identity.
            </p>
            <p>
              The SDK can run behind a first-party proxy, which keeps the
              request on your domain. The Scale and Sovereign plans add a
              single-file Docker deployment that runs inside your
              infrastructure. The{' '}
              <a
                href="/device-identity"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device identity guide
              </a>{' '}
              covers the signal model in more detail.
            </p>
          </div>
          <div className="mt-6">
            <Callout tone="blue" title="Read the related guides">
              <p>
                <a
                  href="/ecommerce-fraud-detection"
                  className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                >
                  E-commerce fraud detection
                </a>{' '}
                covers checkout and promo abuse. The{' '}
                <a
                  href="/ai-agent-detection"
                  className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                >
                  AI agent detection guide
                </a>{' '}
                covers browser-use agents and why they need a separate policy.
                The{' '}
                <a
                  href="/device-fingerprinting"
                  className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                >
                  device fingerprinting guide
                </a>{' '}
                covers the signal stack in depth.
              </p>
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="faq"
          eyebrow="// FAQ"
          title="Bot detection questions"
          intro="Short answers for teams evaluating the device layer."
        >
          <FaqList items={FAQ_ITEMS} />
        </SeoSection>

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
