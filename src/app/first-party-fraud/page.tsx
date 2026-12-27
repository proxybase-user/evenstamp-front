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
const canonicalUrl = `${siteUrl}/first-party-fraud`;
const LAST_UPDATED = '2026-12-27';

export const metadata: Metadata = {
  title: 'First-Party Fraud: Definition, Types & Detection (2026)',
  description:
    'First-party fraud explained: account opening fraud, false claims, friendly fraud and chargeback abuse, plus how device identity links repeat accounts across real identities.',
  keywords: [
    'first-party fraud',
    'what is first-party fraud',
    'first-party fraud vs third-party fraud',
    'first-party fraud in banking',
    'first-party fraud examples',
    'first-party fraud detection',
    'first-party misuse',
    'friendly fraud',
    'chargeback fraud',
    'second-party fraud',
    'account opening fraud',
    'false claims fraud',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'First-Party Fraud: Definition, Types & Detection (2026)',
    description:
      'First-party fraud explained: account opening fraud, false claims, friendly fraud and chargeback abuse, plus how device identity links repeat accounts across real identities.',
    url: canonicalUrl,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'First-Party Fraud: Definition, Types & Detection (2026)',
    description:
      'First-party fraud explained: account opening fraud, false claims, friendly fraud and chargeback abuse, plus how device identity links repeat accounts across real identities.',
  },
};

const FAQ_ITEMS = [
  {
    question: 'What is first-party fraud?',
    answer:
      'First-party fraud is fraud committed by a real customer using their own identity. Common forms include account opening fraud, where someone opens credit or an account with no intent to repay, false claims such as disputing a delivered order or abusing returns, and policy abuse such as promo or trial farming.',
  },
  {
    question:
      'What is the difference between first-party and third-party fraud?',
    answer:
      'First-party fraud uses the real customer and their own identity. Third-party fraud uses someone else: a stolen card, a hijacked account, or a synthetic identity built from real and made-up details. Second-party fraud sits between them, where a family member or friend uses an identity, often with permission.',
  },
  {
    question: 'Is friendly fraud the same as first-party fraud?',
    answer:
      'Friendly fraud is one form of first-party fraud: a cardholder disputes a charge they made, also called chargeback fraud or chargeback abuse. Card networks call the wider family first-party misuse. First-party fraud is broader and also covers account opening fraud and policy abuse like returns and promotions.',
  },
  {
    question: 'What is second-party fraud?',
    answer:
      'Second-party fraud is when someone uses the identity of a person they know, such as a relative or a friend, often with permission. It sits between first-party and third-party fraud, and the two people often share a device or an address, which is one more reason device history matters.',
  },
  {
    question: 'What are examples of first-party fraud?',
    answer:
      'Misstating income on a loan application, opening several credit lines to draw them down and abandon them (bust-out and loan stacking), claiming a delivered order never arrived, wearing an outfit once and returning it (wardrobing), and redeeming a promotion, trial, or referral bonus across many accounts.',
  },
  {
    question: 'What are common red flags of first-party fraud?',
    answer:
      'A new account or claim filed from a device already linked to another identity, a burst of claims on an established account, returns and refunds clustered at policy edges, and several applications or accounts created from one machine in a short window.',
  },
  {
    question: 'How do you detect first-party fraud?',
    answer:
      'Compare each new signup, order, and claim with the history of the device behind it, not only the account making it. A DeviceID that already appears on other accounts, orders, or claims flags repeat first-party abuse that per-account checks miss.',
  },
  {
    question: 'How do you prevent first-party fraud?',
    answer:
      'Keep KYC and credit checks, then add three things: step-up verification for new accounts on known devices, per-device caps on refunds, credits, and claims, and review for clusters of accounts or claims from one machine.',
  },
  {
    question: 'Does Evenstamp replace KYC or chargeback tools?',
    answer:
      'No. Evenstamp identifies devices and scores session risk. It does not verify documents, process payments, or file chargebacks. It adds the cross-account device link that identity checks and payment tools do not see.',
  },
  {
    question: 'What does Evenstamp cost?',
    answer:
      'Sandbox is free and capped at 1,000 identifications per month. Paid plans include a 14-day free trial: Starter is $29 per month for 50,000 checks, Growth is $79 for 250,000, and Scale / Sovereign is $199 for 1,000,000 checks or unlimited self-hosted.',
  },
];

const SOURCES = [
  {
    label: 'Evenstamp: return fraud',
    href: `${siteUrl}/return-fraud`,
    note: 'Wardrobing, bracketing, refund abuse, and electronics returns',
  },
  {
    label: 'Evenstamp: promo abuse prevention',
    href: `${siteUrl}/promo-abuse`,
    note: 'Coupon and discount abuse and the prevention layers',
  },
  {
    label: 'Evenstamp: free trial abuse',
    href: `${siteUrl}/free-trial-abuse`,
    note: 'The SaaS version of the reset loop',
  },
  {
    label: 'Evenstamp: multi-accounting detection',
    href: `${siteUrl}/multi-accounting`,
    note: 'Account farming, duplicate accounts, and the KYC boundary',
  },
  {
    label: 'Evenstamp: ecommerce fraud detection',
    href: `${siteUrl}/ecommerce-fraud-detection`,
    note: 'Where device identity sits next to payment and order checks',
  },
  {
    label: 'Evenstamp: device identity',
    href: `${siteUrl}/device-identity`,
    note: 'How the cross-browser DeviceID is resolved and scored',
  },
  {
    label: 'Evenstamp: device fingerprinting',
    href: `${siteUrl}/device-fingerprinting`,
    note: 'How device signals are collected, matched, and evaluated',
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

  await fetch('/api/claim-review', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ orderId, deviceId, isNewDevice, riskScore }),
  });
});`;

export default function FirstPartyFraudPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'First-Party Fraud', path: '/first-party-fraud' },
  ]);
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'First-Party Fraud: Definition, Types & Detection',
    description:
      'A practical guide to first-party fraud: the two main families, how it shows up in banking and e-commerce, the red flags, and how device identity links repeat accounts across real identities.',
    url: canonicalUrl,
    datePublished: LAST_UPDATED,
    dateModified: LAST_UPDATED,
    author: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    about: [
      'First-party fraud',
      'Friendly fraud',
      'Chargeback fraud',
      'Account opening fraud',
      'False claims fraud',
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
              <span className="text-ink">First-Party Fraud</span>
            </nav>
            <div className="eyebrow">// First-party fraud playbook</div>
            <h1 className="text-3xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              First-party fraud: the customer is real, and so is the abuse.
            </h1>
            <p className="text-base leading-relaxed text-ink-body">
              First-party fraud is when a real person uses their own identity
              to misrepresent something for financial gain. The name, the
              documents, and the account can all be genuine. The abuse
              happens anyway: a claim for an order that arrived, a dress
              returned after a weekend out, a promotion redeemed for the
              tenth time, a loan taken out with no plan to repay.
            </p>
            <p className="text-base leading-relaxed text-ink-body">
              Most controls check whether an identity is real. First-party
              fraud passes that check by design. The pattern across
              accounts, devices, orders, and claims is what gives it away,
              and that is where device-level evidence belongs.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#types" className="button-primary !text-xs !py-2">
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
                  label:
                    'Script tag to install on signup, checkout, and claims pages',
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
          id="definition"
          eyebrow="// Definition"
          title="What is first-party fraud?"
          intro="First-party fraud covers several schemes with one thing in common: the person is who they say they are."
        >
          <div className="max-w-3xl">
            <Callout tone="green" title="Direct answer">
              First-party fraud is fraud committed by a real customer using
              their own identity. The two main forms are account opening
              fraud, where someone opens credit or an account with no intent
              to repay, and false claims fraud, where a customer disputes a
              real charge or abuses a return, refund, or promotion policy.
            </Callout>
          </div>
          <div className="mt-6">
            <CompareTable
              headers={['Type', 'Whose identity', 'Examples', 'What catches it']}
              rows={[
                [
                  'First-party fraud',
                  'The customer and their own real identity',
                  'Disputing a delivered order, returning a worn item, loan stacking, bust-out',
                  'Account and device history, claim patterns, cross-account links',
                ],
                [
                  'Second-party fraud',
                  'Someone they know, often with permission',
                  'A relative takes out credit in a family member name; shared account misuse',
                  'Shared device and address links, household review',
                ],
                [
                  'Third-party fraud',
                  'A stolen or synthetic identity',
                  'Stolen cards, synthetic identity accounts, account takeover',
                  'Identity verification, KYC, payment checks, spoof signals',
                ],
              ]}
              caption="These labels are industry shorthand, not legal definitions. One case can span several: credit taken out in the name of a relative from the family laptop is second-party fraud and a device-link problem at the same time."
            />
          </div>
          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              Card networks also call the family first-party misuse. When the
              claim is a cardholder disputing a charge they made, the common
              name is friendly fraud or chargeback fraud. This guide uses
              first-party fraud for the whole family.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="types"
          eyebrow="// The types"
          title="The forms first-party fraud takes."
          intro="Account opening fraud and false claims fraud are the two families. Most programs see several of these at once."
        >
          <CardGrid
            columns={3}
            items={[
              {
                title: 'Account opening fraud',
                accent: 'green',
                body: (
                  <>
                    Someone opens a card, loan, or account with a real
                    identity and no plan to repay it. Stated income or
                    employment may be inflated to pass the decision.
                  </>
                ),
              },
              {
                title: 'Bust-out and loan stacking',
                accent: 'blue',
                body: (
                  <>
                    Several credit lines are opened in a short window, drawn
                    to the limit, and abandoned before repayment shows. Each
                    application looks normal on its own, and only the
                    pattern across them stands out.
                  </>
                ),
              },
              {
                title: 'False claims',
                accent: 'yellow',
                body: (
                  <>
                    The parcel arrives, then the claim says it never did or
                    arrived damaged. A single claim looks like a delivery
                    problem; a burst of claims across accounts is a
                    different pattern.
                  </>
                ),
              },
              {
                title: 'Return and refund abuse',
                accent: 'purple',
                body: (
                  <>
                    Wardrobing, bracketing, empty boxes, and refunds claimed
                    before inspection.{' '}
                    <a
                      href="/return-fraud"
                      className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                    >
                      Return fraud
                    </a>{' '}
                    is the retail side of first-party abuse.
                  </>
                ),
              },
              {
                title: 'Friendly fraud (chargeback abuse)',
                accent: 'red',
                body: (
                  <>
                    A customer disputes a charge they authorized and keeps
                    the goods or service. The merchant loses the sale and the
                    dispute fee. It is the card-network form of first-party
                    misuse.
                  </>
                ),
              },
              {
                title: 'Promo and trial farming',
                accent: 'green',
                body: (
                  <>
                    One person redeems a welcome code, free trial, referral
                    bonus, or signup credit again and again through new
                    accounts. See{' '}
                    <a
                      href="/promo-abuse"
                      className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                    >
                      promo abuse prevention
                    </a>{' '}
                    and the{' '}
                    <a
                      href="/free-trial-abuse"
                      className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
                    >
                      free trial abuse playbook
                    </a>
                    .
                  </>
                ),
              },
            ]}
          />
        </SeoSection>

        <SeoSection
          id="banking"
          eyebrow="// In banking"
          title="First-party fraud in banking and fintech."
          intro="Banks and lenders see first-party fraud at account opening and at the first statement. The applicant is a real person. The risk is that the account was never meant to be repaid."
        >
          <CompareTable
            headers={['Form', 'What happens', 'What it looks like in the data']}
            rows={[
              [
                'Bust-out',
                'A card or credit line is opened, drawn to the limit quickly, and abandoned. Payments stop after a small first payment',
                'A new account with fast drawdown and no repayment history',
              ],
              [
                'Loan stacking',
                'Applications land at several lenders in a short window, before any repayment is reported',
                'Several inquiries and approvals across lenders within days',
              ],
              [
                'Application misrepresentation',
                'Income, employment, or address details are inflated or borrowed to pass the credit decision',
                'Claimed details that do not match verified records',
              ],
              [
                'Friendly fraud',
                'A cardholder with a genuine account disputes charges they made, or claims fraud on their own purchase',
                'Disputes clustered on one account or one shared device',
              ],
            ]}
            caption="The forms overlap. A loan stack that is never repaid ends as a bust-out."
          />
          <div className="mt-6">
            <Callout tone="yellow" title="KYC verifies a person, not a pattern">
              A document check confirms the applicant is who they say they
              are. It does not say whether the same laptop submitted six
              other applications last week under six names. Device identity
              adds what KYC does not see: one machine behind several
              identities. It does not prove intent, so device clusters
              belong in review.
            </Callout>
          </div>
          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              The{' '}
              <a
                href="/multi-accounting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                multi-accounting playbook
              </a>{' '}
              covers the KYC boundary in more depth, and the{' '}
              <a
                href="/device-identity"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device identity guide
              </a>{' '}
              explains how a DeviceID is resolved and scored.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="red-flags"
          eyebrow="// Examples and red flags"
          title="First-party fraud examples and red flags."
          intro="No single flag proves first-party fraud. These combinations are what justify a closer look."
        >
          <CompareTable
            headers={['Red flag', 'Example', 'Why it matters']}
            rows={[
              [
                'One device, several identities',
                'Three applications or accounts created from one machine within a week',
                'The identity changes; the hardware does not',
              ],
              [
                'A clean account turns',
                'An account with months of normal orders files three not-received claims in a month',
                'First-party abuse often starts after an account has built trust',
              ],
              [
                'Claims and returns at the policy edge',
                'Refunds requested before inspection, returns filed on the last day of the window, the same high-value SKU returned repeatedly',
                'Policy abuse hides inside valid-looking requests',
              ],
              [
                'Details tuned to the threshold',
                'Stated income or order values just above an approval cutoff or just under a review limit',
                'Misrepresentation written for the rule, not the facts',
              ],
              [
                'Account cycling',
                'The device behind a capped or banned account shows up on a brand-new account',
                'The cap reset; the machine did not',
              ],
            ]}
            caption="Track these per device as well as per account. A flag that only shows up when two accounts are compared is invisible in a single-account view."
          />
        </SeoSection>

        <SeoSection
          id="why-controls-fail"
          eyebrow="// Why controls miss it"
          title="Why the usual controls miss first-party fraud."
          intro="Every control below is worth keeping. None of them compares a fresh account with the device that already abused you."
        >
          <CompareTable
            headers={['Control', 'What it proves', 'How first-party abuse gets past it']}
            rows={[
              [
                'KYC and document checks',
                'The applicant is who they claim to be',
                'Genuine identities commit fraud too, and one person can pass with several identities',
              ],
              [
                'Credit bureau and payment checks',
                'The file exists and the card is valid',
                'A real identity with a clean history can bust out or dispute later',
              ],
              [
                'Email and phone verification',
                'Someone controls an inbox and a number',
                'Aliases, disposable domains, and rented numbers per account',
              ],
              [
                'Return caps and refund review',
                'One account hit its limit',
                'A new account on the same laptop starts with a clean history',
              ],
              [
                'Chargeback representment',
                'A dispute was challenged with delivery evidence',
                'It answers a claim after the loss and does not link the same cardholder across accounts',
              ],
              [
                'Order fraud scoring',
                'The purchase looked normal',
                'The purchase is normal. First-party abuse shows up after it, at the claim or the repayment',
              ],
            ]}
            caption="Keep these controls. The missing piece is a link between the fresh account and the machine that already has a history."
          />
        </SeoSection>

        <SeoSection
          id="detection"
          eyebrow="// Detection"
          title="How to detect first-party fraud."
          intro="First-party fraud detection compares each new signup, order, and claim against the history of the device behind it, not only the account making it."
        >
          <CompareTable
            headers={[
              'Signal',
              'What it catches in first-party abuse',
              'Why it holds up',
            ]}
            rows={[
              [
                'Device identity',
                'One machine behind several identities, accounts, or claim histories',
                'Hardware, OS, graphics, and network evidence survive cookie clears and browser switches',
              ],
              [
                'Hardware and graphics',
                'A machine filing claims or opening accounts under several names',
                'Canvas, WebGL, and audio rendering reflect the GPU and driver. Keeping them consistent across every path is expensive',
              ],
              [
                'Compute and timing',
                'Emulator and VM farms opening accounts in bulk',
                'WebAssembly math results and operation timing differ from the hardware a virtual machine claims',
              ],
              [
                'Network and edge',
                'Proxies rotating around IP, address, and card limits',
                'ASN, TCP TTL and MSS, and TCP versus TLS timing describe the connection, not the browser',
              ],
              [
                'Behavior',
                'Scripted signups and auto-filled claim forms',
                'Pointer paths, keystroke cadence, and burst timing differ from a person typing an order number',
              ],
              [
                'Identity graph',
                'Repeat accounts, claims, and disputes across browsers and cookie clears',
                'A DeviceID matched over time and across browsers with a confidence score',
              ],
            ]}
            caption="Evenstamp returns per-rule findings next to the score. None of them proves first-party fraud on its own. Together they show whether a fresh account sits on a machine with a history."
          />
          <div className="mt-6">
            <Callout tone="blue" title="Probabilistic by design">
              Every identification returns a stable DeviceID, a confidence
              score, and per-rule findings. A device match is evidence for
              review or step-up. A person stays in charge of the decision
              and the appeal path.
            </Callout>
          </div>
          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              The{' '}
              <a
                href="/device-fingerprinting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device fingerprinting guide
              </a>{' '}
              covers how the signals are collected and matched. The{' '}
              <a
                href="/multi-accounting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                multi-accounting playbook
              </a>{' '}
              covers duplicate accounts, and the{' '}
              <a
                href="/ecommerce-fraud-detection"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                ecommerce fraud detection guide
              </a>{' '}
              shows where device checks sit next to payment and order
              scoring.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="implementation"
          eyebrow="// Implementation"
          title="Put device identity in the signup, order, and claims flow."
          intro="The check belongs where value changes hands or leaves: account creation, checkout, trial start, and every refund or claim."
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
                3. Store the DeviceID
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-body">
                Write the DeviceID to the account, order, and claim records.
                On a new claim, query which other accounts have already used
                that machine.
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
              title="claims page · capture the verdict"
              language="javascript"
              code={VERDICT_SNIPPET}
            />
          </div>
          <div className="mt-6 max-w-3xl space-y-3 text-sm leading-relaxed text-ink-body">
            <p>
              On the server, look up whether that DeviceID already appears
              on other accounts, orders, or claims. A new account on a known
              machine can go to step-up verification or review instead of an
              instant approval or refund. The engine returns a stable
              DeviceID for linked sessions and flags whether the session is
              a new device.
            </p>
            <p>
              Run it in monitor mode first. Compare device-linked clusters
              against known customers and support tickets before you put
              friction in front of anyone.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="limits"
          eyebrow="// Limits"
          title="What device identity will not tell you about first-party fraud."
          intro="Know where identity verification and payments end and the device layer begins."
        >
          <CompareTable
            headers={['Claim', 'Reality']}
            rows={[
              [
                'Verifies identity',
                'That is KYC and document verification. Evenstamp links machines; it does not confirm who a person is',
              ],
              [
                'Proves intent',
                'A high score or device link says the pattern is worth a look. A person owns the decision and the appeal path',
              ],
              [
                'Wins a chargeback',
                'Representment is a payments process. Device evidence can support a dispute file; it does not file one',
              ],
              [
                'Catches a first-time abuser',
                'A first claim on a long-standing account looks like a normal claim. Device history shows repeat patterns across accounts',
              ],
              [
                'Covers native mobile apps',
                'The public SDK runs in the browser. Native apps would need the HTTP API, and the available signals differ',
              ],
            ]}
            caption="Use the score as one layer of your risk policy."
          />
        </SeoSection>

        <SeoSection
          id="pricing"
          eyebrow="// Pricing"
          title="What first-party fraud protection costs."
          intro="Prices below are the published monthly list prices. Annual billing and overage are on the pricing page."
        >
          <CompareTable
            headers={['Plan', 'Monthly price', 'Included', 'Fits']}
            rows={[
              ['Sandbox', '$0', '1,000 checks, hard cap', 'Proving the install'],
              [
                'Starter',
                '$29',
                '50,000 checks',
                'SaaS tools and e-commerce stores',
              ],
              [
                'Growth',
                '$79',
                '250,000 checks',
                'High-volume signup, checkout, and claims flows',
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
              monthly signup and claim volume. The{' '}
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
          title="First-party fraud questions"
          intro="Short answers for fraud, risk, and trust teams deciding whether device checks belong in the account and claims flow."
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
