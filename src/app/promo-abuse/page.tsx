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
const canonicalUrl = `${siteUrl}/promo-abuse`;
const LAST_UPDATED = '2026-12-20';

export const metadata: Metadata = {
  title: 'Promo Abuse Prevention: How to Stop Coupon & Discount Abuse (2026)',
  description:
    'How promo abuse and coupon abuse work, why email and IP checks miss repeat redemptions, and how device-level signals stop one machine redeeming twice.',
  keywords: [
    'promo abuse',
    'promo abuse prevention',
    'coupon abuse',
    'coupon abuse prevention',
    'promotion abuse',
    'promo code abuse',
    'promo abuse detection',
    'discount abuse',
    'coupon fraud',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title:
      'Promo Abuse Prevention: How to Stop Coupon & Discount Abuse (2026)',
    description:
      'How promo abuse and coupon abuse work, why email and IP checks miss repeat redemptions, and how device-level signals stop one machine redeeming twice.',
    url: canonicalUrl,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Promo Abuse Prevention: How to Stop Coupon & Discount Abuse (2026)',
    description:
      'How promo abuse and coupon abuse work, why email and IP checks miss repeat redemptions, and how device-level signals stop one machine redeeming twice.',
  },
};

const FAQ_ITEMS = [
  {
    question: 'What is promo abuse?',
    answer:
      'Promo abuse is the use of a discount, code, referral bonus, or signup credit outside the rules it was offered under. It includes the same person redeeming a welcome offer on several accounts, reselling single-use codes, and scripts testing codes in bulk. The loss lands on the promotion budget, usually a line item nobody reviews per device.',
  },
  {
    question: 'Is coupon abuse illegal?',
    answer:
      'It depends on the conduct and the jurisdiction. Redeeming a promo in breach of its published terms is usually a contract issue. Creating fake accounts or using stolen payment details to claim offers can cross into fraud. The practical goal is to prevent the loss at the redemption step. Talk to counsel about enforcement and recovery.',
  },
  {
    question: 'How do I stop promo code abuse?',
    answer:
      'Limit each offer per device, not only per account. Rate-limit code validation so guessing fails cheaply, use single-use expiring codes, and hold burst redemptions for review. Start in monitor mode and measure the false-positive rate on shared devices before you enforce anything.',
  },
  {
    question: 'What is the difference between promo abuse and coupon fraud?',
    answer:
      'Promo abuse is the wider term. It covers any misuse of offers, including ineligible customers and repeat redemptions. Coupon fraud usually refers to fraudulent code use, such as guessed or stolen codes, or codes obtained for a purchase the offer was never meant to cover. Most programs see both.',
  },
  {
    question: 'Can the same device redeem a promo twice?',
    answer:
      'Legitimate customers share devices: a couple, a family, an office. Most teams do not hard-block a second account on a known device. They hold the redemption, require verification, or limit the welcome offer to one per DeviceID while letting ordinary orders continue.',
  },
  {
    question: 'Does promo abuse overlap with free trial abuse?',
    answer:
      'Yes. Both rely on the same reset loop: a new account, email, and browser profile on a machine the site has already seen. If you cap trials per device, promo eligibility usually follows from the same DeviceID. The free trial abuse playbook covers that version of the loop.',
  },
  {
    question: 'Which signals catch promo abuse?',
    answer:
      'Device-level signals that survive a new account: hardware and graphics fingerprints, compute timing, network and edge telemetry, behavior on the redemption form, and the identity graph that links sessions across accounts and browsers.',
  },
  {
    question: 'How do I test device checks on a promo flow?',
    answer:
      'Use the free Sandbox plan: 1,000 identifications per month and the playground for checking a payload. Paid plans start at $29 per month for 50,000 checks and include a 14-day free trial.',
  },
];

const SOURCES = [
  {
    label: 'Evenstamp: free trial abuse playbook',
    href: `${siteUrl}/free-trial-abuse`,
    note: 'The same reset loop applied to SaaS trials and metered credits',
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

  await fetch('/api/promo-eligibility', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ code, deviceId, isNewDevice, riskScore }),
  });
});`;

export default function PromoAbusePage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Promo Abuse', path: '/promo-abuse' },
  ]);
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Promo Abuse Prevention: How to Stop Coupon & Discount Abuse',
    description:
      'A practical guide to promo abuse prevention: the common forms, why account-level controls miss them, and how device-level signals limit repeat redemptions.',
    url: canonicalUrl,
    datePublished: LAST_UPDATED,
    dateModified: LAST_UPDATED,
    author: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    about: [
      'Promo abuse',
      'Coupon abuse',
      'Promotion abuse',
      'Discount abuse',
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
              <span className="text-ink">Promo Abuse</span>
            </nav>
            <div className="eyebrow">// Abuse playbook</div>
            <h1 className="text-3xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              Promo abuse: stop the same machine redeeming the offer twice.
            </h1>
            <p className="text-base leading-relaxed text-ink-body">
              A welcome code, a referral bonus, or a first-order discount is
              meant to bring in a new customer. Promo abuse is when the same
              customer, or a small ring, collects the offer again and again
              while the account, email, and browser profile change each time.
            </p>
            <p className="text-base leading-relaxed text-ink-body">
              Most promo limits are written per account, so the abuse looks like
              several normal customers. The machine does not change, and it is
              the part the abuser cannot cheaply replace.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#forms" className="button-primary !text-xs !py-2">
                See the abuse patterns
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
                  label: 'Script tag to install on signup and redeem pages',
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
          title="Promo abuse takes a few predictable shapes."
          intro="The offers change, but the loop is the same: find a way to look like a new customer, then collect the value again."
        >
          <CardGrid
            columns={3}
            items={[
              {
                title: 'Welcome and first-order codes',
                accent: 'green',
                body: (
                  <>
                    The new-customer discount is the most-targeted offer. One
                    person opens another account and claims it again, so the
                    offer pays for the same customer twice.
                  </>
                ),
              },
              {
                title: 'Referral and invite bonuses',
                accent: 'blue',
                body: (
                  <>
                    Self-referrals across a person&apos;s own accounts and
                    devices, and farms that invent invites for the signup
                    bonus. Both sides of the bonus can belong to one operator.
                  </>
                ),
              },
              {
                title: 'Single-use code reuse',
                accent: 'yellow',
                body: (
                  <>
                    Codes meant for one redemption get shared in coupon groups
                    or resubmitted from new accounts when uniqueness is keyed to
                    the account instead of the device.
                  </>
                ),
              },
              {
                title: 'Bulk code guessing',
                accent: 'red',
                body: (
                  <>
                    Short or patterned promo codes can be enumerated by scripts
                    testing thousands of combinations at the redeem endpoint.
                    One hit pays for the attempt.
                  </>
                ),
              },
              {
                title: 'Promo stacking and leakage',
                accent: 'purple',
                body: (
                  <>
                    Public coupon sites and extensions surface codes meant for
                    a segment. Checkout logic that allows stacking turns small
                    discounts into deep ones.
                  </>
                ),
              },
              {
                title: 'Credit and trial promos',
                accent: 'green',
                body: (
                  <>
                    Signup credits and metered promos reset with the account.
                    Every reset is compute or cash you already committed to pay
                    for.
                  </>
                ),
              },
            ]}
          />
          <div className="mt-6">
            <Callout tone="yellow" title="One mechanic underneath">
              Almost every form on this list needs a fresh account and a fresh
              browser profile on the same machine. That requirement is the weak
              point.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="why-controls-fail"
          eyebrow="// Why controls miss it"
          title="Your offer is gated on the account. The abuser changes accounts."
          intro="Per-account limits, email verification, and IP checks all measure the wrapper. Each is cheap to reset."
        >
          <CompareTable
            headers={['Control', 'What it proves', 'How the loop gets past it']}
            rows={[
              [
                'Email verification',
                'Someone controls an inbox',
                'Aliases, plus-addressing, catch-all domains, disposable mail',
              ],
              [
                'One redemption per account',
                'This account has not claimed it',
                'A second account on the same laptop',
              ],
              [
                'IP rate limits and geo rules',
                'One address or region is hitting you',
                'Mobile networks, CGNAT, VPNs, residential proxy pools',
              ],
              [
                'Cookie or local storage flag',
                'This browser profile redeemed already',
                'Incognito, cleared storage, a new profile, another browser',
              ],
              [
                'Card verification',
                'A payment instrument is valid',
                'Virtual and prepaid cards per account',
              ],
              [
                'Terms and conditions',
                'You may have recourse after the loss',
                'Does not stop the redemption button from paying out',
              ],
            ]}
            caption="Keep these controls. They raise the cost of casual abuse. None of them answers whether the same device is behind a new account."
          />
        </SeoSection>

        <SeoSection
          id="signals"
          eyebrow="// Signals"
          title="Signals that survive a new account and browser profile."
          intro="The evidence that holds between redemptions comes from the device, the wire, and the way the form is used."
        >
          <CompareTable
            headers={[
              'Signal',
              'What it catches in a promo flow',
              'Why it holds up',
            ]}
            rows={[
              [
                'Hardware and graphics',
                'One machine redeeming under several accounts',
                'Canvas, WebGL, and audio rendering reflect the GPU and driver. Spoofing them consistently across every path is expensive',
              ],
              [
                'Compute and timing',
                'Emulator and VM farms collecting signup credits',
                'WebAssembly math results and operation timing differ from the hardware a virtual machine claims',
              ],
              [
                'Network and edge',
                'Proxy pools cycling around per-IP limits',
                'ASN, TCP TTL and MSS, and TCP versus TLS timing describe the connection, not the browser',
              ],
              [
                'Behavior',
                'Scripts testing codes or submitting redemption forms in bulk',
                'Pointer paths, keystroke cadence, and burst timing differ from a person typing a code',
              ],
              [
                'Identity graph',
                'Repeat redemptions across browsers, cookie clears, and accounts',
                'A DeviceID is matched over time and across browsers, with a confidence score',
              ],
            ]}
            caption="Evenstamp combines these layers and reports per-rule findings. No single signal is treated as proof."
          />
          <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              Each layer has a deeper guide. Start with{' '}
              <a
                href="/device-fingerprinting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device fingerprinting
              </a>{' '}
              for how the signals are collected and matched, then{' '}
              <a
                href="/canvas-fingerprinting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                canvas fingerprinting
              </a>{' '}
              and{' '}
              <a
                href="/tls-fingerprinting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                TLS fingerprinting
              </a>{' '}
              for two of the layers in detail.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="prevention"
          eyebrow="// Prevention"
          title="How to prevent promo abuse without blocking real customers."
          intro="Prevention works better as a set of controls than as a single gate. Tighten the offer and key eligibility to the device, and keep the account checks you already have."
        >
          <CompareTable
            headers={['Layer', 'What to do', 'Why it works']}
            rows={[
              [
                'Offer design',
                'Single-use, expiring codes. Tie welcome offers to a first purchase. Cap the total budget and the value per device',
                'Removes the payoff for a second redemption before any detection runs',
              ],
              [
                'Code hygiene',
                'Use high-entropy random codes. Rate-limit the validation endpoint. Flag a session that tries many invalid codes in a row',
                'Makes guessing and enumeration unprofitable',
              ],
              [
                'Account and payment checks',
                'Keep email and card checks, but treat them as wrapper checks',
                'They stop casual abuse and embarrass the lazy end of the problem',
              ],
              [
                'Device-level eligibility',
                'Allow one welcome offer or signup credit per DeviceID. When a new account appears on a known device, inherit the used state',
                'The machine is the part the abuser does not reset',
              ],
              [
                'Velocity and review',
                'Score redemption velocity per device and subnet. Hold bursts for review or step-up verification',
                'A burst of redemptions from one device is reviewable before the value leaves',
              ],
              [
                'Monitor first',
                'Log the device verdict alongside account rules for two weeks, then compare against known customers',
                'Shows your collision rate on shared devices before you add friction',
              ],
            ]}
            caption="Most teams start by allowing the redemption and flagging the repeat device. Blocking is the last rung of the ladder."
          />
          <div className="mt-6">
            <Callout tone="green" title="Direct answer">
              To stop promo abuse, limit the offer per device rather than per
              account, rate-limit code validation, and hold burst redemptions
              for review before the discount is applied.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="enforcement"
          eyebrow="// Enforcement"
          title="Match the response to the evidence."
          intro="A repeat device is a reason to look closer. Move down the ladder only when the evidence supports it."
        >
          <CompareTable
            headers={['Stage', 'What happens', 'When it fits']}
            rows={[
              [
                '1. Allow and log',
                'Apply the discount. Record DeviceID, riskScore, and the offer code',
                'Every redemption while you build history',
              ],
              [
                '2. Step up',
                'Ask for email or phone verification when the device has redeemed the offer before',
                'Repeat device with otherwise low risk',
              ],
              [
                '3. Hold for review',
                'Queue high-value or burst redemptions before issuing the credit',
                'Repeat device with an abuse pattern',
              ],
              [
                '4. Limit',
                'One welcome offer per DeviceID. Later accounts on the device get the standard price',
                'Welcome codes, referrals, and signup credits',
              ],
              [
                '5. Deny',
                'Reject the redemption and flag the account',
                'Repeated high-risk attempts after evidence',
              ],
            ]}
            caption="Start at stage 1 for at least two weeks. Shared family computers, offices, and resold devices are the common false-positive sources, so keep an appeal path."
          />
        </SeoSection>

        <SeoSection
          id="implementation"
          eyebrow="// Implementation"
          title="Gate the offer at the redemption endpoint."
          intro="The check belongs where the code is validated or the credit is granted, before the discount is applied."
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
                the promo flow before you pay for anything.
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
                Store the DeviceID with the redemption record. A returning
                device can then be verified, held, limited, or denied using the
                ladder above.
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
              title="redeem page · capture the verdict"
              language="javascript"
              code={VERDICT_SNIPPET}
            />
          </div>
          <div className="mt-6 max-w-3xl space-y-3 text-sm leading-relaxed text-ink-body">
            <p>
              On the server, check whether that DeviceID has already redeemed
              the offer. If it has, return the next rung of your policy instead
              of applying the discount. The engine returns a stable DeviceID
              for linked sessions and flags whether the current session is a
              new device, so the first rule can be as simple as one welcome
              offer per DeviceID.
            </p>
            <p>
              Run it in monitor mode first. Compare device-linked redemptions
              against your support tickets and known customers before you put
              friction in front of anyone.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="pricing"
          eyebrow="// Pricing"
          title="What promo-abuse protection costs."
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
                'High-volume signup and promo flows',
              ],
              [
                'Scale / Sovereign',
                '$199',
                '1,000,000 checks or unlimited self-hosted',
                'Regulated and high-volume teams',
              ],
            ]}
            caption="Source: Evenstamp pricing page, checked 2026-12-20. Overage is $0.80 per 10,000 checks on Starter, $0.50 on Growth, and $0.30 on Scale Cloud. Paid plans include a 14-day free trial."
          />
          <div className="mt-6">
            <p className="max-w-3xl text-sm leading-relaxed text-ink-body">
              For a team comparing this against a per-call device intelligence
              contract, the relevant number is the equal-volume cost at your
              monthly redemption count, not the list price of the first tier.
              The{' '}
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
          title="Promo abuse questions"
          intro="Short answers for teams deciding whether device checks belong in the redemption path."
        >
          <FaqList items={FAQ_ITEMS} />
        </SeoSection>

        <SeoSection
          id="sources"
          eyebrow="// Sources"
          title="Where these claims come from"
          intro="Product limits and prices were checked against Evenstamp pages on December 20, 2026. The playbooks linked here cover the related abuse loops."
        >
          <SourceList items={SOURCES} />
        </SeoSection>

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
