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
const canonicalUrl = `${siteUrl}/ecommerce-fraud-detection`;

export const metadata: Metadata = {
  title: 'E-commerce Fraud Prevention & Detection: Device-Level Abuse',
  description:
    'E-commerce fraud prevention and detection that links repeat devices across browsers and VPNs. Stop fake accounts, promo abuse, and reseller bots before checkout.',
  keywords: [
    'e-commerce fraud detection',
    'ecommerce fraud detection',
    'e-commerce fraud prevention',
    'ecommerce fraud prevention software',
    'ecommerce fraud prevention tools',
    'online store fraud detection',
    'fake account detection',
    'promo abuse prevention',
    'reseller bot detection',
    'policy abuse',
    'first-party fraud',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'E-commerce Fraud Prevention & Detection: Device-Level Abuse',
    description:
      'E-commerce fraud prevention and detection that links repeat devices across browsers and VPNs. Stop fake accounts, promo abuse, and reseller bots before checkout.',
    url: canonicalUrl,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'E-commerce Fraud Prevention & Detection: Device-Level Abuse',
    description:
      'E-commerce fraud prevention and detection that links repeat devices across browsers and VPNs. Stop fake accounts, promo abuse, and reseller bots before checkout.',
  },
};

const FAQ_ITEMS = [
  {
    question:
      'What is the difference between e-commerce fraud prevention and detection?',
    answer:
      'Detection identifies suspicious activity once it appears: an unusual order, a new account, a failed payment pattern. Prevention acts before the loss: limit signups, gate promotions, hold a risky checkout. Teams usually need both, and device identity can inform either decision.',
  },
  {
    question: 'What are the best e-commerce fraud prevention tools?',
    answer:
      'The categories solve different problems. Transaction risk scoring catches payment fraud. Device identity catches the same machine behind new accounts, cleared cookies, and new browsers. Bot management handles scripts, and manual review still catches the odd case. Pick the layer your stack is missing, then test two or three candidates on your own traffic before you commit.',
  },
  {
    question: 'Is Evenstamp a payment fraud tool?',
    answer:
      'No. Evenstamp identifies devices and scores session risk. It does not process payments, validate cards, or issue chargebacks. Use it alongside your payment fraud stack to catch repeat abuse that transaction-level tools miss.',
  },
  {
    question: 'Does Evenstamp replace Stripe Radar or a payment fraud vendor?',
    answer:
      'No. Payment fraud tools score the transaction. Evenstamp scores the device behind it. The two views are complementary. Run both and combine the signals in your own rules.',
  },
  {
    question: 'Can Evenstamp stop promo abuse and free-trial abuse?',
    answer:
      'It can identify when the same device redeems a promotion through a new account, browser, or network. That evidence is more durable than an email or phone check. You still need a policy for what to do when a repeat device appears.',
  },
  {
    question: 'Does it work for guest checkout?',
    answer:
      'Yes. Device signals do not require a login. You can score the session at checkout and link it to earlier visits, even when the shopper never creates an account.',
  },
  {
    question: 'Can Evenstamp link sessions across Chrome, Safari, and Firefox?',
    answer:
      'Evenstamp claims cross-browser hardware identity. Matching is probabilistic and comes with a confidence score. Test it on your own traffic before you enforce hard blocks.',
  },
  {
    question: 'Is Evenstamp GDPR-friendly?',
    answer:
      'Evenstamp is designed for privacy-scoped identity, with a first-party proxy option and a self-hosted deployment that keeps data in your environment. Your legal analysis still depends on what you collect and why. Review the privacy page and talk to your counsel.',
  },
  {
    question: 'How long does integration take?',
    answer:
      'The SDK install is small: add the script, request a challenge, and send the sealed payload to the ingest endpoint. Most teams can produce a risk score in a staging environment in an afternoon. Production rollout should include a shadow period.',
  },
];

const ABUSE_PATTERNS: Array<{
  title: string;
  body: ReactNode;
  accent: 'green' | 'blue' | 'yellow' | 'red' | 'purple';
}> = [
  {
    title: 'New account, same device',
    accent: 'green',
    body: (
      <>
        A shopper creates a second account after a ban or to claim a first-order
        discount. The email and cookie are new. The laptop is not.
      </>
    ),
  },
  {
    title: 'New card, same device',
    accent: 'blue',
    body: (
      <>
        Payment fraud tools see a different card and a plausible billing address.
        Device identity sees the same machine behind a string of declined
        attempts.
      </>
    ),
  },
  {
    title: 'Promo and trial abuse',
    accent: 'yellow',
    body: (
      <>
        Welcome codes, referral bonuses, and free trials get redeemed by the same
        person across multiple accounts. The promotion budget pays for the same
        device again and again. See{' '}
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
  {
    title: 'Reseller and scalper bots',
    accent: 'red',
    body: (
      <>
        Automated buyers clear limited inventory, then relist it. Device and
        behavior signals can separate a script from a customer before checkout
        completes.
      </>
    ),
  },
];

export default function EcommerceFraudDetectionPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'E-commerce Fraud Prevention', path: '/ecommerce-fraud-detection' },
  ]);
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'E-commerce Fraud Prevention & Detection: The Device Behind the Order',
    description:
      'How device identity complements payment fraud tools to catch repeat accounts, promo abuse, and reseller bots in e-commerce.',
    url: canonicalUrl,
    datePublished: '2026-11-22',
    dateModified: '2026-12-27',
    author: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    about: [
      'E-commerce fraud prevention',
      'E-commerce fraud detection',
      'Device identity',
      'Promo abuse prevention',
      'Reseller bots',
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
              <span className="text-ink">E-commerce Fraud Detection</span>
            </nav>
            <div className="eyebrow">// E-commerce fraud prevention &amp; detection</div>
            <h1 className="text-3xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              E-commerce fraud prevention starts with the device behind the order.
            </h1>
            <p className="text-base leading-relaxed text-ink-body">
              A payment fraud tool scores the transaction: a new card, a new
              email, a plausible billing address. It cannot see that the same
              laptop opened five accounts this week.
            </p>
            <p className="text-base leading-relaxed text-ink-body">
              Device identity fills that gap. Evenstamp links repeat sessions
              across browsers, cookie clears, and VPNs, then returns a DeviceID
              and a risk score your checkout, signup, and promo flows can act on.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#where-it-fits" className="button-primary !text-xs !py-2">
                See where it fits
              </a>
              <a href="/pricing" className="button-secondary !text-xs !py-2">
                Start free trial
              </a>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Last updated 2026-12-27 · Complements payment fraud and business rules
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
                  value: '3',
                  label: 'Browsers linked by one DeviceID',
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
          id="why-order-checks-miss"
          eyebrow="// The gap"
          title="Order-level checks see transactions. Repeat abusers operate between them."
          intro="Most e-commerce fraud stacks are built around the payment moment. That catches stolen cards. It misses the same person coming back with a new account, a new card, or a new promotion."
        >
          <CardGrid items={ABUSE_PATTERNS} />
          <div className="mt-6">
            <Callout tone="yellow" title="Look for the repeat device">
              A single new account is normal. A new account on a device that has
              already redeemed three welcome codes is not.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="what-device-identity-adds"
          eyebrow="// What device identity adds"
          title="A second view of the customer, built from the machine."
          intro="Device identity does not replace payment data or order history. It adds evidence that survives the changes abusers rely on."
        >
          <CompareTable
            headers={['Layer', 'What it reveals', 'How e-commerce teams use it']}
            rows={[
              [
                'Hardware and browser',
                'GPU, canvas, fonts, display, WebAssembly math, browser consistency',
                'Links a new account to a device your store has already seen',
              ],
              [
                'Network',
                'ASN, TCP and TLS timing, proxy and VPN signals',
                'Flags a residential proxy or cloud VM behind a normal-looking order',
              ],
              [
                'Behavior',
                'Pointer paths, keystroke timing, scroll and touch patterns',
                'Separates a script from a shopper during limited drops and promo runs',
              ],
              [
                'Identity graph',
                'BrowserID, DeviceID, confidence, and per-rule findings',
                'Shows that five accounts, three browsers, and two VPNs converge on one machine',
              ],
            ]}
            caption="Evenstamp returns a risk score and explainable findings. Your team decides whether to allow, review, step up, or block."
          />
        </SeoSection>

        <SeoSection
          id="where-it-fits"
          eyebrow="// Where it fits"
          title="Five places to use the score without rebuilding your stack."
          intro="Start with one workflow. Measure the false-positive rate before you enforce a hard block."
        >
          <CompareTable
            headers={['Workflow', 'What to check', 'Suggested action']}
            rows={[
              [
                'Account signup',
                'Device history and account velocity',
                'Allow, verify, or limit new accounts per device',
              ],
              [
                'Login',
                'Device match against account history',
                'Step up authentication when the device is new',
              ],
              [
                'Checkout',
                'Device risk alongside payment fraud signals',
                'Hold high-risk orders for review',
              ],
              [
                'Promo redemption',
                'Whether the device has redeemed before',
                'Reject repeat redemptions or require support approval',
              ],
              [
                'Returns and support',
                'Device linked to prior policy abuse',
                'Route to manual review before issuing a refund',
              ],
            ]}
            caption="Evenstamp is not a payment processor. It feeds the identity signal into the systems that already make payment and fulfillment decisions."
          />
        </SeoSection>

        <SeoSection
          id="evaluating-tools"
          eyebrow="// Choosing tools"
          title="How to evaluate ecommerce fraud prevention software."
          intro="Detection finds a suspicious order after it appears. Prevention makes a decision before the loss: limit the signup, gate the promo, hold the checkout. Most fraud programs need both, and most tools cover only one part."
        >
          <CompareTable
            headers={['Approach', 'What it catches', 'What it misses']}
            rows={[
              [
                'Transaction risk scoring (Stripe Radar, Signifyd, SEON)',
                'Stolen cards, unusual order values, and velocity across payment data',
                'The same device behind new accounts, emails, cards, and promotions',
              ],
              [
                'Device identity (Fingerprint, Evenstamp)',
                'Repeat devices across accounts, browsers, cookie clears, and VPNs',
                'First-time devices and shared family or office machines without a policy',
              ],
              [
                'Bot management and CAPTCHA (Cloudflare, hCaptcha)',
                'Scripted traffic, credential stuffing bursts, automated checkout',
                'Manual multi-accounting by a person changing the wrapper',
              ],
              [
                'Manual review',
                'Context-rich edge cases that need judgment',
                'Volume, speed, and repeatable thresholds',
              ],
            ]}
            caption="Categories overlap, and many vendors bundle several approaches. The table describes what each category is built to catch, not any vendor's full feature list. Test candidates on your own traffic."
          />
          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              Questions for every evaluation: which layer does the tool actually
              see, what evidence survives a cookie clear or a browser switch, how
              are false positives handled, where does the data live, and what does
              the invoice look like at your monthly volume.
            </p>
            <p>
              Device identity answers the repeat-account question. The{' '}
              <a
                href="/free-trial-abuse"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                free trial abuse playbook
              </a>{' '}
              shows the reset loop in detail.{' '}
              <a
                href="/multi-accounting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                multi-accounting detection
              </a>{' '}
              covers the version where one operator runs many accounts,{' '}
              <a
                href="/promo-abuse"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                promo abuse prevention
              </a>{' '}
              covers welcome codes and referrals, and{' '}
              <a
                href="/return-fraud"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                return fraud
              </a>{' '}
              covers wardrobing and refund abuse. The{' '}
              <a
                href="/first-party-fraud"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                first-party fraud
              </a>{' '}
              guide covers the wider family these playbooks belong to.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="measurement"
          eyebrow="// Measurement"
          title="Four numbers to watch before and after rollout."
          intro="A device signal is only useful if it changes a decision without punishing real customers."
        >
          <CardGrid
            items={[
              {
                title: 'Repeat-device rate',
                accent: 'green',
                body: (
                  <>
                    The share of new accounts, promo redemptions, or orders that
                    link to a device already seen in a risky context. Your old
                    stack could not see this.
                  </>
                ),
              },
              {
                title: 'Promo loss per device',
                accent: 'blue',
                body: (
                  <>
                    Track discount value by device as well as by account. A
                    promotion budget that looks fine by customer count can leak
                    through repeat devices.
                  </>
                ),
              },
              {
                title: 'False-positive rate',
                accent: 'yellow',
                body: (
                  <>
                    The share of legitimate customers challenged or blocked. Run
                    in shadow mode first and compare the device verdict against
                    what your team would have done.
                  </>
                ),
              },
              {
                title: 'Manual review load',
                accent: 'purple',
                body: (
                  <>
                    A good risk score should route the uncertain cases to review
                    and leave the clear cases alone. Watch the queue, not only the
                    block rate.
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
          intro="The SDK collects device and browser signals, encrypts the payload in the browser, and sends it to your backend or ours. The engine returns a DeviceID and a risk score from 0 to 100."
        >
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              Matching is conservative. Signals are weighted across GPU,
              operating system and display, WebAssembly math, behavior, and
              network. A candidate must clear a similarity threshold before it can
              link to an existing device. High-risk sessions cannot overwrite the
              stable attributes that anchor an identity.
            </p>
            <p>
              The SDK can run behind a first-party proxy, which keeps the request
              on your domain. The Scale / Sovereign plan adds a single-file Docker
              deployment that runs inside your infrastructure. The{' '}
              <a
                href="/device-identity"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device identity guide
              </a>{' '}
              covers the signal model in more detail, and the{' '}
              <a
                href="/device-fingerprinting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device fingerprinting guide
              </a>{' '}
              covers the technology end to end.
            </p>
          </div>
          <div className="mt-6">
            <Callout tone="blue" title="Works alongside payment fraud tools">
              Evenstamp does not process payments, validate cards, or replace your
              payment fraud vendor. It gives those systems a device identity signal
              they do not have on their own.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="limits"
          eyebrow="// Limits"
          title="What device identity will not do for you."
          intro="Device identity is one layer in a fraud program. Know what it does not cover."
        >
          <CompareTable
            headers={['Claim', 'Reality']}
            rows={[
              [
                'Stops every fraudulent order',
                'No identity signal catches every case. Shared devices, new hardware, and determined attackers produce uncertainty.',
              ],
              [
                'Replaces payment fraud scoring',
                'Payment fraud tools see card, issuer, and transaction data that device identity does not.',
              ],
              [
                'Replaces KYC or AML checks',
                'Device identity is not identity verification. It does not confirm a legal name or screen sanctions lists.',
              ],
              [
                'Requires no policy work',
                'You still need rules for what to do with a repeat device, a high score, or a shared family laptop.',
              ],
            ]}
            caption="Use the score as one input. A layered program beats a single-signal block."
          />
        </SeoSection>

        <SeoSection
          id="faq"
          eyebrow="// FAQ"
          title="E-commerce fraud prevention questions"
          intro="Short answers for teams evaluating the identity layer."
        >
          <FaqList items={FAQ_ITEMS} />
        </SeoSection>

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
