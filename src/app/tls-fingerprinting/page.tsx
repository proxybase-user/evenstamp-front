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
const canonicalUrl = `${siteUrl}/tls-fingerprinting`;

export const metadata: Metadata = {
  title: 'TLS Fingerprinting: JA3, JA4, and the Limits at the Edge',
  description:
    'TLS fingerprinting explained: how JA3 and JA4 are built, what the handshake reveals about a client, and why CDNs and proxies weaken the signal.',
  keywords: [
    'tls fingerprinting',
    'ja3 fingerprint',
    'ja4 fingerprint',
    'ja3 vs ja4',
    'tls fingerprint',
    'ssl fingerprinting',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'TLS Fingerprinting: JA3, JA4, and the Limits at the Edge',
    description:
      'TLS fingerprinting explained: how JA3 and JA4 are built, what the handshake reveals about a client, and why CDNs and proxies weaken the signal.',
    url: canonicalUrl,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TLS Fingerprinting: JA3, JA4, and the Limits at the Edge',
    description:
      'TLS fingerprinting explained: how JA3 and JA4 are built, what the handshake reveals about a client, and why CDNs and proxies weaken the signal.',
  },
};

const FAQ_ITEMS = [
  {
    question: 'What is TLS fingerprinting?',
    answer:
      'TLS fingerprinting turns the fields and ordering of a TLS ClientHello into a signature. Clients built on the same library and version usually produce the same signature, which helps identify the software that opened the connection.',
  },
  {
    question: 'What is the difference between JA3 and JA4?',
    answer:
      'JA3 hashes the TLS version, cipher suites, extensions, curves, and point formats with MD5, preserving order and excluding GREASE. JA4 sorts the cipher and extension lists, includes the ALPN value, handles GREASE, and uses truncated SHA-256 hashes in a readable format.',
  },
  {
    question: 'Can I use TLS fingerprinting behind a CDN?',
    answer:
      'Only if the CDN terminates TLS and exposes the client fingerprint to your origin. If the CDN re-originates the connection, your server sees the CDN handshake, not the visitor one. Cloudflare, Fastly, and Akamai each expose different fields at different plans.',
  },
  {
    question: 'Does Evenstamp capture JA4 itself?',
    answer:
      'No. Evenstamp consumes a JA4 header from a trusted edge and correlates it with device and wire signals. It also runs optional same-host probes for TCP TTL, MSS, and TCP versus TLS round-trip timing. The engine does not intercept or decrypt TLS.',
  },
  {
    question: 'Is a TLS fingerprint stable?',
    answer:
      'It is stable for a given client build, which is why it identifies software rather than people. Browser updates, proxy layers, and library changes alter it. Millions of users can share one fingerprint.',
  },
  {
    question: 'Is TLS fingerprinting a privacy problem?',
    answer:
      'It uses handshake metadata, not message contents. That still counts as personal data in some jurisdictions when it is used to single out a visitor. Document the purpose, keep retention short, and review the analysis with counsel.',
  },
];

const CLIENT_HELLO_FIELDS: Array<{
  title: string;
  body: ReactNode;
  accent: 'green' | 'blue' | 'yellow' | 'red' | 'purple';
}> = [
  {
    title: 'TLS version',
    accent: 'green',
    body: (
      <>
        Legacy versions, TLS 1.2, and TLS 1.3 produce different signatures. A
        client that claims to be a modern browser but opens TLS 1.0 is telling
        you something.
      </>
    ),
  },
  {
    title: 'Cipher suites',
    accent: 'blue',
    body: (
      <>
        The list and order of accepted ciphers vary by library and
        configuration. Java, Go, curl, Chrome, and Firefox each ship different
        defaults.
      </>
    ),
  },
  {
    title: 'Extensions',
    accent: 'yellow',
    body: (
      <>
        Extensions cover SNI, ALPN, supported groups, signature algorithms, and
        more. Their presence, absence, and order form much of the signature.
      </>
    ),
  },
  {
    title: 'Curves and point formats',
    accent: 'purple',
    body: (
      <>
        Supported elliptic curves and point formats narrow the client stack
        further. Older tooling and modern browsers do not offer the same set.
      </>
    ),
  },
];

export default function TlsFingerprintingPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'TLS Fingerprinting', path: '/tls-fingerprinting' },
  ]);
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'TLS Fingerprinting: JA3, JA4, and the Limits at the Edge',
    description:
      'A technical guide to TLS fingerprinting, JA3 versus JA4, edge termination, and how handshake signals combine with device identity.',
    url: canonicalUrl,
    datePublished: '2026-11-29',
    dateModified: '2026-12-20',
    author: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    about: [
      'TLS fingerprinting',
      'JA3',
      'JA4',
      'Edge telemetry',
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
              <span className="text-ink">TLS Fingerprinting</span>
            </nav>
            <div className="eyebrow">// TLS fingerprinting</div>
            <h1 className="text-3xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              The TLS handshake describes the client. It does not identify the
              device.
            </h1>
            <p className="text-base leading-relaxed text-ink-body">
              Before a browser sends a request, it sends a ClientHello. The
              fields in that message, and the order it puts them in, form a
              signature. The same library and configuration produce the same
              signature, which is why TLS fingerprinting is good at identifying
              software.
            </p>
            <p className="text-base leading-relaxed text-ink-body">
              A browser fingerprint is shared by millions of users, changes when
              the browser updates, and disappears when TLS terminates at a CDN.
              Use it as one edge signal, next to wire timing and device-level
              evidence.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#ja3-ja4" className="button-primary !text-xs !py-2">
                JA3 vs JA4
              </a>
              <a href="#limits" className="button-secondary !text-xs !py-2">
                Where it fails
              </a>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Last updated 2026-12-20 · Technical guide
            </p>
          </div>
          <div className="mt-8">
            <StatStrip
              stats={[
                {
                  value: '1',
                  label: 'Trusted edge header consumed per request',
                },
                {
                  value: '2',
                  label: 'Round-trip timings measured: TCP and TLS',
                },
                {
                  value: '0-100',
                  label: 'Risk score returned with every session',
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
          id="client-hello"
          eyebrow="// The handshake"
          title="What is actually in a ClientHello."
          intro="The client announces what it supports before either side exchanges a certificate. Those announcements are the fingerprint."
        >
          <CardGrid items={CLIENT_HELLO_FIELDS} />
          <div className="mt-6">
            <Callout tone="blue" title="Order matters to JA3">
              Two clients can offer the same ciphers and extensions in a
              different order. JA3 treats that as a different fingerprint. JA4
              normalizes the order, which makes it more resilient to cosmetic
              changes.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="ja3-ja4"
          eyebrow="// JA3 vs JA4"
          title="Two ways to summarize the same handshake."
          intro="JA3 made TLS fingerprints practical. JA4 fixes several problems with JA3, including ordering noise and missing ALPN data."
        >
          <CompareTable
            headers={['Property', 'JA3', 'JA4']}
            rows={[
              [
                'Introduced',
                '2017, Salesforce research',
                '2023, FoxIO',
              ],
              [
                'Hash',
                'MD5 of the joined fields',
                'Truncated SHA-256 for the cipher and extension sections',
              ],
              [
                'Field order',
                'Preserved, so a reorder changes the hash',
                'Cipher and extension lists are sorted before hashing',
              ],
              [
                'GREASE values',
                'Excluded',
                'Handled, so randomized GREASE values do not break the signature',
              ],
              [
                'ALPN',
                'Not included',
                'Included in the readable prefix',
              ],
              [
                'Output shape',
                '32 hexadecimal characters',
                'A readable prefix plus two short hashes, for example t13d1516h2_...',
              ],
            ]}
            caption="Both are client signatures. Neither is unique to a person or a device."
          />
        </SeoSection>

        <SeoSection
          id="what-it-catches"
          eyebrow="// What it catches"
          title="Contradictions carry the signal."
          intro="A fingerprint on its own says little. A fingerprint that contradicts the rest of the request says a lot."
        >
          <CardGrid
            items={[
              {
                title: 'Automation stacks',
                accent: 'red',
                body: (
                  <>
                    curl, Python requests, Go clients, and headless browsers
                    each have recognizable handshakes. A scraper that forgets to
                    match its TLS stack to its user agent is easy to spot.
                  </>
                ),
              },
              {
                title: 'Proxy and relay layers',
                accent: 'yellow',
                body: (
                  <>
                    A residential proxy or a TLS-terminating relay can change
                    the handshake between the client and your edge. The mismatch
                    is evidence about the path, not the person.
                  </>
                ),
              },
              {
                title: 'Library changes',
                accent: 'blue',
                body: (
                  <>
                    A client that suddenly switches TLS libraries looks like a
                    new software stack. That is useful for inventory and anomaly
                    detection, not for naming a user.
                  </>
                ),
              },
              {
                title: 'Spoofed claims',
                accent: 'purple',
                body: (
                  <>
                    A request that claims Chrome but offers a Go handshake is
                    inconsistent. The contradiction is stronger than either
                    signal alone.
                  </>
                ),
              },
            ]}
          />
        </SeoSection>

        <SeoSection
          id="where-it-breaks"
          eyebrow="// Where it fails"
          title="The edge often sees a different handshake."
          intro="TLS fingerprinting only works where TLS terminates. If that is a CDN, your origin never sees the visitor handshake."
        >
          <CompareTable
            headers={['Deployment', 'What your origin sees', 'What to do']}
            rows={[
              [
                'TLS terminates at a CDN',
                'The CDN handshake, unless the CDN forwards the client fingerprint',
                'Use the CDN field or capture at the edge worker',
              ],
              [
                'Reverse proxy or load balancer',
                'The proxy handshake unless it preserves client metadata',
                'Configure the proxy to pass JA4 and the client IP',
              ],
              [
                'Encrypted Client Hello',
                'Less of the inner ClientHello, including SNI',
                'Treat the remaining fields as weaker evidence',
              ],
              [
                'TLS-terminating proxy in front of the user',
                'The proxy handshake, not the browser',
                'Combine with device and behavior signals',
              ],
              [
                'Self-hosted origin with direct TLS',
                'The real client handshake',
                'Capture JA4 at the terminator and pass it internally',
              ],
            ]}
            caption="A fingerprint captured after a proxy describes the proxy. Label it correctly before you score it."
          />
        </SeoSection>

        <SeoSection
          id="with-device-identity"
          eyebrow="// Pairing signals"
          title="Handshake, wire, and device are three different views."
          intro="Each layer answers a different question. The correlation is more useful than any one answer."
        >
          <CompareTable
            headers={['Layer', 'Question it answers', 'What Evenstamp does']}
            rows={[
              [
                'TLS fingerprint',
                'What software opened the connection?',
                'Consumes JA4 from a trusted edge and flags contradictions',
              ],
              [
                'Wire timing',
                'What does the network path look like?',
                'Measures TCP SYN to ACK and ClientHello to the next record on same-host probes',
              ],
              [
                'Device identity',
                'Is this the same machine we saw before?',
                'Links sessions across browsers, cookie clears, and VPNs with a confidence score',
              ],
              [
                'Behavior',
                'Does the interaction look human for this workflow?',
                'Scores pointer, keyboard, scroll, and touch patterns against the session',
              ],
            ]}
            caption="Evenstamp accepts edge headers only from a trusted proxy allow-list. A browser cannot supply its own JA4 or client IP."
          />
        </SeoSection>

        <SeoSection
          id="deployment"
          eyebrow="// Deployment"
          title="Capture at the terminator, then pass it inward."
          intro="The practical rule is simple: the component that terminates TLS owns the fingerprint."
        >
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              On Nginx, capture JA4 at the TLS terminator and forward it as a
              header. On a CDN, use the provider field that exposes the client
              fingerprint, and do not trust a header the visitor can set. If you
              run the Evenstamp binary directly behind the terminator, the
              optional same-host probes can measure TCP and TLS round-trip timing
              without seeing packet contents.
            </p>
            <p>
              The trusted proxy allow-list is not optional. A client that can
              choose its own JA4 header can lie about its handshake. Evenstamp
              honors edge headers only from configured proxies, and it ignores
              them from anyone else.
            </p>
            <p>
              The{' '}
              <a
                href="/device-identity"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device identity guide
              </a>{' '}
              covers how edge telemetry combines with hardware and behavior. The{' '}
              <a
                href="/bot-detection"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                bot detection guide
              </a>{' '}
              shows how the combined score drives access decisions. The{' '}
              <a
                href="/device-fingerprinting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device fingerprinting guide
              </a>{' '}
              covers how the handshake sits alongside browser and behavior
              signals.
            </p>
          </div>
          <div className="mt-6">
            <Callout tone="yellow" title="Never trust a browser-supplied header">
              JA4, client IP, TTL, and RTT headers are only as trustworthy as the
              proxy that sets them. If the visitor can reach your origin
              directly, treat those headers as attacker-controlled.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="limits"
          eyebrow="// Limits"
          title="What TLS fingerprinting will not tell you."
          intro="It identifies software. Treat every stronger claim as a marketing problem waiting to happen."
        >
          <CompareTable
            headers={['Claim', 'Reality']}
            rows={[
              [
                'It identifies a device',
                'It identifies a client stack. Millions of devices share the same fingerprint',
              ],
              [
                'It proves automation',
                'Automation tools have distinctive handshakes, but legitimate clients use those tools too. The fingerprint is evidence, not a verdict',
              ],
              [
                'It works everywhere',
                'It requires visibility at TLS termination. A CDN that re-originates hides the visitor handshake',
              ],
              [
                'It is permanent',
                'Browser and library updates change it. Plan for drift and do not hard-code a single expected value',
              ],
            ]}
            caption="Use TLS as one edge signal. Device identity and behavior carry the session-level decision."
          />
        </SeoSection>

        <SeoSection
          id="faq"
          eyebrow="// FAQ"
          title="TLS fingerprinting questions"
          intro="Short answers for engineers wiring this into an edge."
        >
          <FaqList items={FAQ_ITEMS} />
        </SeoSection>

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
