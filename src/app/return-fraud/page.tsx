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
const canonicalUrl = `${siteUrl}/return-fraud`;
const LAST_UPDATED = '2026-12-27';

export const metadata: Metadata = {
  title: 'Return Fraud Prevention: How to Detect & Stop Return Abuse (2026)',
  description:
    'Return fraud explained: wardrobing, bracketing, empty-box returns, and refund abuse, plus how device-level signals link repeat returners across accounts.',
  keywords: [
    'return fraud',
    'return fraud prevention',
    'return abuse',
    'return abuse prevention',
    'refund fraud',
    'refund abuse',
    'wardrobing',
    'bracketing',
    'return policy abuse',
    'serial returner',
    'return fraud detection',
    'return fraud software',
    'serial number return fraud',
    'imei return fraud',
    'ecommerce return fraud',
    'retail return fraud',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'Return Fraud Prevention: How to Detect & Stop Return Abuse (2026)',
    description:
      'Return fraud explained: wardrobing, bracketing, empty-box returns, and refund abuse, plus how device-level signals link repeat returners across accounts.',
    url: canonicalUrl,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Return Fraud Prevention: How to Detect & Stop Return Abuse (2026)',
    description:
      'Return fraud explained: wardrobing, bracketing, empty-box returns, and refund abuse, plus how device-level signals link repeat returners across accounts.',
  },
};

const FAQ_ITEMS = [
  {
    question: 'What is return fraud?',
    answer:
      'Return fraud is the misuse of a return or refund process to get money or goods someone is not entitled to. Common forms include wardrobing, bracketing, empty-box returns, swapped items, and false item-not-received claims. Some of it is opportunistic, and some is organized across many accounts.',
  },
  {
    question: 'Is return fraud illegal?',
    answer:
      'It depends on the conduct and the jurisdiction. Returning stolen goods, swapping price tags, or claiming a refund for an item that was delivered can be fraud. Returning a product in breach of a store return policy is usually a contract matter. Enforcement varies by location, so merchants tend to focus on prevention and clear policy.',
  },
  {
    question: 'What is the difference between return fraud and return abuse?',
    answer:
      'Return fraud covers deliberate schemes to get money or goods through returns, such as empty boxes or false claims. Return abuse is the wider, softer term: pushing a return policy past its intent, like returning most of what you buy or wearing an outfit once before sending it back. Both cost the merchant, and the response differs.',
  },
  {
    question: 'What is wardrobing?',
    answer:
      'Wardrobing is buying an item, using it, and returning it as unused. A dress worn to one event, a camera that comes back after a trip, or a power tool returned after a weekend project are typical examples. The returned item usually cannot be sold as new.',
  },
  {
    question: 'What is bracketing in retail?',
    answer:
      'Bracketing is buying several versions of an item, such as multiple sizes or colors, and returning the ones that do not fit. A shopper does it to avoid a second order. At high rates it becomes a cost the retailer absorbs in shipping and restocking.',
  },
  {
    question: 'How do I prevent return fraud?',
    answer:
      'Start with a clear return policy, inspect high-value returns before refunding, and score returns per account. Then track returns per device as well as per account so the same person cannot clear a return history by opening a new account. Measure the false-positive rate on shared devices before enforcing.',
  },
  {
    question: 'Can the same person return items on multiple accounts?',
    answer:
      'Yes. When a returner hits an account-level return cap, they can open a new account with a new email on the same machine. Device identity exposes that link: the account looks new, but the DeviceID has a return history under other accounts.',
  },
  {
    question: 'Which signals catch return abuse?',
    answer:
      'Device-level signals that survive a new account: hardware and graphics fingerprints, compute timing, network and edge telemetry, behavior on the returns form, and the identity graph that links sessions across accounts and browsers.',
  },
  {
    question: 'How do you detect return fraud?',
    answer:
      'Compare each return and refund claim with the history of the account and the device behind it, and inspect high-value returns before the refund releases. Per-account return rates catch a repeat returner on one account. Device history catches the same person on a new one.',
  },
  {
    question: 'What is serial number return fraud?',
    answer:
      'Serial number return fraud is sending back a different, older, or used unit in place of the one that shipped. Matching the serial number or IMEI scanned at fulfillment against the unit received catches the swap before the refund is released.',
  },
  {
    question: 'What software catches return fraud?',
    answer:
      'Returns platforms track return rates, labels, and inspections per account. Device identity adds the cross-account link: Evenstamp returns a DeviceID, a risk score, and per-rule findings that your returns platform or rules engine can use to hold a refund or route a claim to review.',
  },
  {
    question: 'What does Evenstamp cost?',
    answer:
      'Sandbox is free and capped at 1,000 identifications per month. Paid plans include a 14-day free trial: Starter is $29 per month for 50,000 checks, Growth is $79 for 250,000, and Scale / Sovereign is $199 for 1,000,000 checks or unlimited self-hosted.',
  },
];

const SOURCES = [
  {
    label: 'Evenstamp: first-party fraud',
    href: `${siteUrl}/first-party-fraud`,
    note: 'The wider family: account opening fraud, friendly fraud, and policy abuse by real customers',
  },
  {
    label: 'Evenstamp: ecommerce fraud detection',
    href: `${siteUrl}/ecommerce-fraud-detection`,
    note: 'How device identity complements payment fraud and order checks',
  },
  {
    label: 'Evenstamp: device fingerprinting',
    href: `${siteUrl}/device-fingerprinting`,
    note: 'How device signals are collected, matched, and evaluated',
  },
  {
    label: 'Evenstamp: device identity',
    href: `${siteUrl}/device-identity`,
    note: 'How the cross-browser DeviceID is resolved and scored',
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
    label: 'Evenstamp: pricing',
    href: `${siteUrl}/pricing`,
    note: 'Sandbox, Starter, Growth, and Scale / Sovereign limits and overage rates',
  },
  {
    label: 'Evenstamp: privacy and GDPR',
    href: `${siteUrl}/privacy`,
    note: 'Data handling, retention, and first-party proxy posture',
  },
];

const EMBED_SNIPPET = `<script src="https://evenstamp.com/embed/v1.js"
        data-site-key="es_pub_your_site_key"
        async></script>`;

const VERDICT_SNIPPET = `window.addEventListener('evenstamp:verdict', async (event) => {
  const { deviceId, isNewDevice, riskScore } = event.detail;

  await fetch('/api/return-eligibility', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ orderId, deviceId, isNewDevice, riskScore }),
  });
});`;

export default function ReturnFraudPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Return Fraud', path: '/return-fraud' },
  ]);
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Return Fraud Prevention: How to Detect & Stop Return Abuse',
    description:
      'A practical guide to return fraud prevention: the common forms, why account-level controls miss repeat returners, and how device-level signals limit return abuse.',
    url: canonicalUrl,
    datePublished: LAST_UPDATED,
    dateModified: LAST_UPDATED,
    author: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    about: [
      'Return fraud',
      'Return abuse',
      'Refund fraud',
      'Wardrobing',
      'E-commerce fraud prevention',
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
              <span className="text-ink">Return Fraud</span>
            </nav>
            <div className="eyebrow">// E-commerce abuse playbook</div>
            <h1 className="text-3xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              Return fraud: how it works and how to stop repeat offenders.
            </h1>
            <p className="text-base leading-relaxed text-ink-body">
              Return fraud covers the ways shoppers, resellers, and organized
              rings turn a return or refund process into money they were not
              owed. It includes a dress worn once and sent back, an empty box
              that arrives at the warehouse, and a refund claim for an order
              that did arrive.
            </p>
            <p className="text-base leading-relaxed text-ink-body">
              Many of these losses show up in the returns queue and get handled
              by policy, inspection, and account history. The harder version is
              the returner who hits a return cap and opens another account on
              the same laptop. That is an identity problem, and it is where
              device-level evidence belongs.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#forms" className="button-primary !text-xs !py-2">
                See the fraud types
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
                  label: 'Script tag to install on account and returns pages',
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
          id="forms"
          eyebrow="// The patterns"
          title="Return fraud takes a few different shapes."
          intro="Each form loses money at a different step in the returns process."
        >
          <CardGrid
            columns={3}
            items={[
              {
                title: 'Wardrobing',
                accent: 'green',
                body: (
                  <>
                    A dress worn to one event, a camera that comes back after a
                    trip, a tool used for a weekend project. The item returns
                    inside the window and usually cannot be sold as new.
                  </>
                ),
              },
              {
                title: 'Bracketing',
                accent: 'blue',
                body: (
                  <>
                    Several sizes or models ordered at once, one kept, the rest
                    returned. Shoppers do it to avoid a second order. At high
                    rates the retailer pays for the try-on in shipping and
                    restocking.
                  </>
                ),
              },
              {
                title: 'Empty box and item swap',
                accent: 'yellow',
                body: (
                  <>
                    A return arrives with a used or different item in the box,
                    or nothing at all. If the refund goes out before inspection,
                    the loss is locked in.
                  </>
                ),
              },
              {
                title: 'Receipt and price manipulation',
                accent: 'purple',
                body: (
                  <>
                    A swapped price tag, a found receipt, or a sale item
                    returned at list price. The same tricks moved online with
                    returns.
                  </>
                ),
              },
              {
                title: 'Refund abuse and false claims',
                accent: 'red',
                body: (
                  <>
                    The parcel arrives, but the claim says it never did or
                    arrived damaged. Some claims are real delivery problems. A
                    repeat pattern across accounts is not.
                  </>
                ),
              },
              {
                title: 'Account cycling',
                accent: 'green',
                body: (
                  <>
                    A serial returner hits the return cap and opens a new
                    account with a fresh email on the same machine. The new
                    account looks clean, but the laptop has a history.
                  </>
                ),
              },
            ]}
          />
          <div className="mt-6">
            <Callout tone="yellow" title="Different problems, different fixes">
              Empty boxes and wardrobing are order-level problems, and
              inspection and return history are the right tools. Account
              cycling and refund claims across new accounts are identity
              problems. They need a link between the accounts. Return fraud
              is one form of{' '}
              <a
                href="/first-party-fraud"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                first-party fraud
              </a>
              , the wider family of abuse by real customers.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="detection"
          eyebrow="// Detection"
          title="How to detect return fraud."
          intro="Return fraud detection compares each claim with the history of the account and the device behind it. Order checks catch what is in the parcel; pattern checks catch who keeps filing."
        >
          <CompareTable
            headers={['Detection layer', 'What it checks', 'What it catches']}
            rows={[
              [
                'Return-pattern analytics',
                'Return and refund rates by account, address, payment method, and SKU',
                'Serial returners on one account, and oddities like repeated high-value returns',
              ],
              [
                'Receiving and inspection',
                'Weight, seals, serial numbers, tags, and a functional test before the refund releases',
                'Empty boxes, swapped items, and used goods returned as new',
              ],
              [
                'Device identity',
                'Whether the DeviceID has returns or claims on other accounts',
                'Account cycling and repeat claims that start clean on a new account',
              ],
              [
                'Behavior and automation',
                'Claim-form cadence, pointer paths, and burst timing',
                'Scripted claims and bulk return forms',
              ],
            ]}
            caption="No single layer is proof. A claim that trips one layer goes to review or step-up. A claim that trips several is worth holding."
          />
          <div className="mt-6">
            <Callout tone="green" title="Direct answer">
              To detect return fraud, compare each return and refund claim
              with the history of the account and the device behind it, and
              inspect high-value returns before releasing the refund.
              Per-account return rates catch a repeat returner on one
              account. Device history catches the same person on a new one.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="why-controls-fail"
          eyebrow="// Why controls miss it"
          title="Where a well-run returns process still leaks."
          intro="Most controls prove something about one order or one account. On a new account, most of them start from zero."
        >
          <CompareTable
            headers={['Control', 'What it proves', 'How the loop gets past it']}
            rows={[
              [
                'Return window and return caps',
                'This account hit its limit',
                'A new account on the same laptop starts with a clean history',
              ],
              [
                'Email verification',
                'Someone controls an inbox',
                'Aliases, plus-addressing, disposable domains',
              ],
              [
                'Payment and address checks',
                'A valid card and a deliverable address',
                'Virtual and prepaid cards and reship addresses per account',
              ],
              [
                'Instant refunds',
                'The customer is not kept waiting',
                'Pays out before anyone opens the box',
              ],
              [
                'Warehouse inspection',
                'The item is what it claims to be',
                'Only helps if the refund waits for inspection. Boxes, weights, and tags can be faked',
              ],
              [
                'Order fraud scoring',
                'The purchase looked normal',
                'The purchase looks normal; the intent shows up later, at return time',
              ],
            ]}
            caption="Keep these controls. They make casual abuse harder. None of them connects a fresh account to the device that already returned goods."
          />
        </SeoSection>

        <SeoSection
          id="signals"
          eyebrow="// Signals"
          title="Signals that tie a return to a device across accounts."
          intro="The evidence that holds between claims comes from the device and the connection. It stays the same when the account, email, and browser profile change."
        >
          <CompareTable
            headers={[
              'Signal',
              'What it catches in a returns flow',
              'Why it holds up',
            ]}
            rows={[
              [
                'Hardware and graphics',
                'One machine filing returns under several accounts',
                'Canvas, WebGL, and audio rendering reflect the GPU and driver. Keeping them consistent across every path is expensive',
              ],
              [
                'Compute and timing',
                'Emulator and VM farms filing claims in bulk',
                'WebAssembly math results and operation timing differ from the hardware a virtual machine claims',
              ],
              [
                'Network and edge',
                'Proxies cycling around address and IP limits',
                'ASN, TCP TTL and MSS, and TCP versus TLS timing describe the connection, not the browser',
              ],
              [
                'Behavior',
                'Scripted claims and auto-filled return forms',
                'Pointer paths, keystroke cadence, and burst timing differ from a person typing an order number',
              ],
              [
                'Identity graph',
                'Repeat claims across accounts, browsers, and cookie clears',
                'A DeviceID matched over time and across browsers with a confidence score',
              ],
            ]}
            caption="Evenstamp returns per-rule findings next to the score. None of them proves fraud on its own. Together they show whether a new account sits on a device you have already refunded."
          />
          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              The{' '}
              <a
                href="/device-fingerprinting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device fingerprinting guide
              </a>{' '}
              covers how the signals are collected and matched, and the{' '}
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
              fingerprinting guides go deeper on two of the layers.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="electronics"
          eyebrow="// Electronics and device returns"
          title="Serial numbers, IMEI, and inspection for electronics returns."
          intro="Electronics carry their own identifiers. Matching the serial number or IMEI on the shipped unit with the one that comes back catches swaps and empty boxes before the refund leaves. Device identity covers the other half: who keeps sending them."
        >
          <CompareTable
            headers={['Check', 'What to compare', 'What it catches']}
            rows={[
              [
                'Serial number and IMEI',
                'The serial number or IMEI scanned at fulfillment against the returned unit',
                'Swapped, older, or different-model units returned in the original box',
              ],
              [
                'Weight and seals',
                'Shipped weight and tamper seals against the parcel received',
                'Empty boxes and partial returns',
              ],
              [
                'Setup and activation state',
                'Activation lock, setup state, and storage reported on the returned device',
                'Used devices returned as new, and locked units that cannot be resold',
              ],
              [
                'Functional test',
                'Power-on, ports, battery health, and a short diagnostic on high-value returns',
                'Working items claimed as defective, and damage done after delivery',
              ],
              [
                'Return history by device',
                'Prior returns and claims tied to the same DeviceID across accounts',
                'Account cycling, repeat claimants, and defective-return rings',
              ],
            ]}
            caption="Serial checks happen at receiving. Device history happens at the return request. Run both before a refund is released."
          />
          <div className="mt-6">
            <Callout tone="yellow" title="Serial numbers catch the parcel; device history catches the person">
              A serial number proves the returned unit is the one you
              shipped. It does not stop the same person from filing under a
              second account next week. Link the claim to a DeviceID to see
              both.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="where-it-fits"
          eyebrow="// Where it fits"
          title="Where device identity fits in the returns flow."
          intro="The signal belongs at the moment a return or refund is requested, next to your returns platform and order history."
        >
          <CompareTable
            headers={['Workflow', 'What to check', 'Suggested action']}
            rows={[
              [
                'Return request',
                'Accounts linked to the same DeviceID and their return history',
                'Flag or verify when the device has prior returns on other accounts',
              ],
              [
                'Refund approval',
                'Device risk and prior claims',
                'Refund after inspection for new or high-risk devices; keep instant refunds for trusted accounts',
              ],
              [
                'Store credit',
                'Credits already issued to this device',
                'Cap store credit per DeviceID instead of per account',
              ],
              [
                'Replacement or exchange',
                'Repeat "not received" or "damaged" claims from one machine',
                'Route the second claim to review',
              ],
              [
                'New account signup',
                'A known device with a return-abuse history',
                'Flag the account or hold the welcome offer',
              ],
            ]}
            caption="Evenstamp feeds the identity signal into the returns platform or rules engine that already makes the decision. It does not process refunds or inspect parcels."
          />
        </SeoSection>

        <SeoSection
          id="prevention"
          eyebrow="// Prevention"
          title="How to prevent return fraud without punishing good customers."
          intro="Returns are part of why people buy. A returns program should keep honest shoppers moving and make the abusive patterns expensive."
        >
          <CompareTable
            headers={['Layer', 'What to do', 'Why it works']}
            rows={[
              [
                'Policy',
                'A clear, short return window. An order lookup or receipt. A reasonable cap on free returns per account',
                'Sets expectations and limits the baseline cost of abuse',
              ],
              [
                'Receiving',
                'Inspect high-value returns before approval. Check weight, seals, serial numbers, and tags',
                'Catches empty-box and swap returns before the refund is released',
              ],
              [
                'Refund timing',
                'Instant refunds for trusted accounts. Refund after inspection for new or high-risk ones',
                'Keeps the fraudster from getting paid before anyone checks the parcel',
              ],
              [
                'Account-level scoring',
                'Track return rates per account and flag serial returners',
                'Your returns platform is already built for this, and it catches single-account abuse',
              ],
              [
                'Device-level limits',
                'Key caps, store credit, and claim history to a DeviceID. A new account on a known device inherits the history',
                'The machine is the part the returner does not change',
              ],
              [
                'Review for bursts',
                'Queue a cluster of claims from one device or subnet',
                'A human can catch patterns a threshold misses',
              ],
            ]}
            caption="Start in monitor mode. Hold nothing at first, measure how many legitimate households share a device, and tighten the thresholds after."
          />
          <div className="mt-6">
            <Callout tone="green" title="Direct answer">
              To prevent return fraud, set a clear return policy, inspect
              high-value returns before refunding, and track returns per device
              as well as per account so a new account cannot clear a return
              history.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="measurement"
          eyebrow="// Measurement"
          title="Four numbers to track in a returns program."
          intro="Track each number by device as well as by account, and compare the first weeks in monitor mode against life after enforcement."
        >
          <CardGrid
            items={[
              {
                title: 'Refund rate per device',
                accent: 'green',
                body: (
                  <>
                    Group refunds and returns by DeviceID as well as by account.
                    One device with several accounts and a high refund rate is
                    a pattern the account view hides.
                  </>
                ),
              },
              {
                title: '"Not received" claim rate',
                accent: 'blue',
                body: (
                  <>
                    Track claims per 1,000 orders and split them by device
                    linkage. A cluster of claims from one machine reads
                    differently from a carrier problem.
                  </>
                ),
              },
              {
                title: 'Return cost per device',
                accent: 'yellow',
                body: (
                  <>
                    Returns carry shipping, restocking, and lost margin.
                    Grouping them by DeviceID shows which machines cost more
                    than they bring in.
                  </>
                ),
              },
              {
                title: 'False-positive rate',
                accent: 'purple',
                body: (
                  <>
                    Households bracket sizes and return gifts. Measure how often
                    a legitimate customer gets held before you tighten a
                    threshold.
                  </>
                ),
              },
            ]}
          />
        </SeoSection>

        <SeoSection
          id="implementation"
          eyebrow="// Implementation"
          title="Put device identity in the return request."
          intro="The check belongs where the return is requested or the refund is approved, before the money moves."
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
                the returns flow before you pay for anything.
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
                3. Check on your server
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-body">
                Store the DeviceID with the return and refund records. A
                returning device can then be verified, held, or limited using
                the flow above.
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
              title="returns page · capture the verdict"
              language="javascript"
              code={VERDICT_SNIPPET}
            />
          </div>
          <div className="mt-6 max-w-3xl space-y-3 text-sm leading-relaxed text-ink-body">
            <p>
              On the server, check whether that DeviceID has returns or refunds
              on other accounts. If it does, apply the next step of your policy
              instead of issuing an instant refund. The engine returns a stable
              DeviceID for linked sessions and flags whether the current
              session is a new device.
            </p>
            <p>
              Run it in monitor mode first. Compare device-linked returns
              against your support tickets and known customers before you hold
              a single refund.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="limits"
          eyebrow="// Limits"
          title="What device identity will not tell you about returns."
          intro="Know where the returns platform ends and the device layer begins."
        >
          <CompareTable
            headers={['Claim', 'Reality']}
            rows={[
              [
                'Detects an empty box or swapped item',
                'That is receiving and inspection work. Device identity tells you who filed the return, not what is in the parcel',
              ],
              [
                'Replaces a returns platform or order history',
                'Returns platforms track per-account return rates, labels, and inspections. Evenstamp adds a link across accounts',
              ],
              [
                'Proves a claim is fraudulent',
                'A high score says the device looks risky or linked to prior abuse. A person owns the decision and the appeal path',
              ],
              [
                'Catches first-time wardrobing',
                'A first return on a long-standing account looks like a normal return. The device layer sees repeat patterns across accounts',
              ],
              [
                'Covers in-store returns',
                'The SDK runs in a browser. In-store returns are covered by POS and receipt data',
              ],
            ]}
            caption="Use the score as one layer of the return policy."
          />
        </SeoSection>

        <SeoSection
          id="pricing"
          eyebrow="// Pricing"
          title="What return-fraud protection costs."
          intro="Prices below are the published monthly list prices. Annual billing and overage are on the pricing page."
        >
          <CompareTable
            headers={['Plan', 'Monthly price', 'Included', 'Fits']}
            rows={[
              ['Sandbox', '$0', '1,000 checks, hard cap', 'Proving the install'],
              ['Starter', '$29', '50,000 checks', 'SaaS tools and e-commerce stores'],
              [
                'Growth',
                '$79',
                '250,000 checks',
                'High-volume checkout and returns flows',
              ],
              [
                'Scale / Sovereign',
                '$199',
                '1,000,000 checks or unlimited self-hosted',
                'Regulated and high-volume teams',
              ],
            ]}
            caption="Source: Evenstamp pricing page, checked 2026-12-27. Overage is $0.80 per 10,000 checks on Starter, $0.50 on Growth, and $0.30 on Scale Cloud. Paid plans include a 14-day free trial."
          />
          <div className="mt-6">
            <p className="max-w-3xl text-sm leading-relaxed text-ink-body">
              For a team comparing this against a per-call device intelligence
              contract, the relevant number is the equal-volume cost at your
              monthly order count, not the list price of the first tier. The{' '}
              <a
                href="/alternatives/fingerprintjs"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                FingerprintJS comparison
              </a>{' '}
              shows that math at six volumes.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="faq"
          eyebrow="// FAQ"
          title="Return fraud questions"
          intro="Short answers for teams deciding whether device checks belong in the returns path."
        >
          <FaqList items={FAQ_ITEMS} />
        </SeoSection>

        <SeoSection
          id="sources"
          eyebrow="// Sources"
          title="Where these claims come from"
          intro="Product limits and prices were checked against Evenstamp pages on December 27, 2026. The guides linked here cover the related abuse loops."
        >
          <SourceList items={SOURCES} />
        </SeoSection>

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
