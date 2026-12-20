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
const canonicalUrl = `${siteUrl}/canvas-fingerprinting`;

export const metadata: Metadata = {
  title: 'Canvas Fingerprinting: How It Works and Why It Breaks',
  description:
    'Canvas fingerprinting explained: how a canvas hash is built, why farbling and anti-detect browsers corrupt it, and how to use canvas as one signal.',
  keywords: [
    'canvas fingerprinting',
    'canvas fingerprint test',
    'canvas farbling',
    'canvas fingerprint',
    'how does canvas fingerprinting work',
    'browser fingerprinting',
  ],
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: 'Canvas Fingerprinting: How It Works and Why It Breaks',
    description:
      'Canvas fingerprinting explained: how a canvas hash is built, why farbling and anti-detect browsers corrupt it, and how to use canvas as one signal.',
    url: canonicalUrl,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Canvas Fingerprinting: How It Works and Why It Breaks',
    description:
      'Canvas fingerprinting explained: how a canvas hash is built, why farbling and anti-detect browsers corrupt it, and how to use canvas as one signal.',
  },
};

const FAQ_ITEMS = [
  {
    question: 'Is canvas fingerprinting accurate enough to identify a person?',
    answer:
      'No. A canvas hash describes how one browser and GPU rendered a specific drawing. Millions of devices share the same hash. It is useful as evidence when combined with other signals, not as an identity on its own.',
  },
  {
    question: 'Does incognito mode stop canvas fingerprinting?',
    answer:
      'No. Incognito clears cookies and history. The GPU, driver, fonts, and rendering pipeline are the same, so the canvas output usually stays the same.',
  },
  {
    question: 'What is canvas farbling?',
    answer:
      'Farbling is a privacy feature that adds small, controlled noise to canvas reads. Brave does this by default. Firefox can block or prompt for canvas access in stricter modes. The result changes the hash without removing the signal.',
  },
  {
    question: 'Can anti-detect browsers defeat canvas fingerprinting?',
    answer:
      'They can patch the APIs that produce a canvas hash and return a consistent fake value. That is why comparing one canvas read is weak. Comparing the 2D readback against a WebGL upload of the same canvas is harder to fake, because a JavaScript hook on getImageData does not touch the graphics upload path.',
  },
  {
    question: 'Is canvas fingerprinting legal?',
    answer:
      'It depends on where your users are and what you do with the data. Canvas fingerprinting is treated as fingerprinting under privacy rules in several jurisdictions. Fraud prevention can be a legitimate interest, but the analysis is yours. Minimize what you store and document the purpose.',
  },
  {
    question: 'Does Evenstamp rely on canvas alone?',
    answer:
      'No. Canvas is one input in the hardware layer. Evenstamp also compares WebGL and WebGPU capabilities, shader timing, WebAssembly math, runtime integrity, behavior, and network signals before it returns a risk score.',
  },
];

const BUILD_STEPS: Array<{
  title: string;
  body: ReactNode;
  accent: 'green' | 'blue' | 'yellow' | 'red' | 'purple';
}> = [
  {
    title: 'Draw offscreen',
    accent: 'green',
    body: (
      <>
        The script creates a canvas it never shows, then draws text, shapes,
        gradients, and emoji. The exact drawing does not matter. It needs enough
        detail to expose rendering differences.
      </>
    ),
  },
  {
    title: 'Read the pixels',
    accent: 'blue',
    body: (
      <>
        It calls <code className="font-mono text-[12px]">getImageData</code> or{' '}
        <code className="font-mono text-[12px]">toDataURL</code> to pull the
        rendered bytes back out of the canvas.
      </>
    ),
  },
  {
    title: 'Reduce to a hash',
    accent: 'yellow',
    body: (
      <>
        The pixel data is hashed. The hash is small enough to store and compare,
        and it changes when the rendering changes.
      </>
    ),
  },
  {
    title: 'Compare over time',
    accent: 'purple',
    body: (
      <>
        The site stores the hash and looks for repeats. A stable hash suggests a
        stable rendering stack. A changing hash suggests a different device,
        a browser update, or deliberate noise.
      </>
    ),
  },
];

export default function CanvasFingerprintingPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Canvas Fingerprinting', path: '/canvas-fingerprinting' },
  ]);
  const faqSchema = getFaqSchema(FAQ_ITEMS);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Canvas Fingerprinting: How It Works and Why It Breaks',
    description:
      'A technical guide to canvas fingerprinting, canvas farbling, anti-detect spoofing, and why readback consistency matters more than a single hash.',
    url: canonicalUrl,
    datePublished: '2026-11-29',
    dateModified: '2026-12-20',
    author: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    publisher: { '@type': 'Organization', name: 'Evenstamp', url: siteUrl },
    about: [
      'Canvas fingerprinting',
      'Browser fingerprinting',
      'Canvas farbling',
      'Anti-detect browsers',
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
              <span className="text-ink">Canvas Fingerprinting</span>
            </nav>
            <div className="eyebrow">// Canvas fingerprinting</div>
            <h1 className="text-3xl font-semibold leading-[1.05] text-ink sm:text-5xl lg:text-[56px]">
              A canvas hash describes how a browser draws. It says nothing about
              who is using it.
            </h1>
            <p className="text-base leading-relaxed text-ink-body">
              Canvas fingerprinting draws a hidden image, reads the pixels back,
              and hashes them. The output varies with the GPU, driver, fonts,
              antialiasing, and browser version. That variation is useful
              evidence.
            </p>
            <p className="text-base leading-relaxed text-ink-body">
              It is also fragile. A browser update changes it. A privacy feature
              adds noise. An anti-detect browser patches the API and returns
              whatever it wants. Treat a canvas hash as one signal, never as an
              identity.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#how-it-works" className="button-primary !text-xs !py-2">
                How it works
              </a>
              <a href="#consistency" className="button-secondary !text-xs !py-2">
                The better pattern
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
                  value: '2',
                  label: 'Readback paths compared: 2D canvas and WebGL',
                },
                {
                  value: '1',
                  label: 'Input among many in the hardware layer',
                },
                {
                  value: '0-100',
                  label: 'Risk score returned with every session',
                },
                {
                  value: '<50ms',
                  label: 'Added latency per identification',
                },
              ]}
            />
          </div>
        </SectionFrame>

        <SeoSection
          id="how-it-works"
          eyebrow="// How it works"
          title="Four steps, none of them secret."
          intro="Canvas fingerprinting is not a hack. It uses a normal browser API and the normal variation between rendering stacks."
        >
          <CardGrid items={BUILD_STEPS} />
          <div className="mt-6">
            <Callout tone="blue" title="The drawing is a probe">
              The image itself means nothing. The site is testing whether your
              device renders it the same way it rendered it last week, and the
              way another device renders it now.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="what-it-can-do"
          eyebrow="// What it tells you"
          title="Where a canvas hash helps, and where it misleads."
          intro="A canvas hash is a description of a rendering path. It is not a name, an account, or a person."
        >
          <CompareTable
            headers={['What canvas can do', 'What it cannot do']}
            rows={[
              [
                'Distinguish some GPU, driver, and font combinations',
                'Identify a person or a household',
              ],
              [
                'Flag a browser whose output contradicts its claimed platform',
                'Survive a driver, OS, or browser update without changing',
              ],
              [
                'Contribute to a stable device signature when paired with other signals',
                'Stand alone as a durable identifier',
              ],
              [
                'Catch naive spoofing that patches one canvas API',
                'Catch a careful anti-detect browser that patches every path consistently',
              ],
            ]}
            caption="A hash with a million collisions can still be a useful signal, but it cannot anchor an identity graph."
          />
        </SeoSection>

        <SeoSection
          id="why-hashes-move"
          eyebrow="// Instability"
          title="Why the same device produces different hashes."
          intro="Fingerprint stability is a maintenance problem. Every layer below can change the output without the user doing anything suspicious."
        >
          <CardGrid
            items={[
              {
                title: 'Privacy farbling',
                accent: 'green',
                body: (
                  <>
                    Brave adds small noise to canvas reads by default. Firefox
                    can block or prompt for canvas access in strict modes. Both
                    change the hash without changing the device.
                  </>
                ),
              },
              {
                title: 'Anti-detect spoofing',
                accent: 'red',
                body: (
                  <>
                    Anti-detect browsers patch{' '}
                    <code className="font-mono text-[12px]">getImageData</code>,
                    canvas methods, and related APIs to return a chosen value.
                    One machine can present many hashes.
                  </>
                ),
              },
              {
                title: 'Driver and OS updates',
                accent: 'blue',
                body: (
                  <>
                    A GPU driver update can change antialiasing and rasterization.
                    So can an OS font change or a browser rendering change.
                  </>
                ),
              },
              {
                title: 'Display and zoom',
                accent: 'yellow',
                body: (
                  <>
                    Device pixel ratio, page zoom, and which GPU is active on a
                    laptop with switchable graphics all affect the output.
                  </>
                ),
              },
            ]}
          />
        </SeoSection>

        <SeoSection
          id="consistency"
          eyebrow="// The better pattern"
          title="Compare readback paths, not hashes."
          intro="A hook on getImageData can fake what JavaScript sees. It does not touch the path that uploads the same canvas into a WebGL texture."
        >
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              The first trap is an exact invariant. Draw an 8x8 integer fill and
              read it back. Every real rasterizer returns the same 64 pixels. A
              privacy tool that adds low-amplitude noise to canvas reads returns
              something else. The mismatch is evidence of farbling, not a broken
              device.
            </p>
            <p>
              The second trap compares two paths. Read the canvas through the 2D
              API, then upload the same canvas as a WebGL texture and read it
              back with readPixels. A script that patches getImageData or
              toDataURL changes the first result and leaves the second alone. A
              large divergence between the two paths means the browser is
              altering one of them.
            </p>
            <p>
              That is harder to fake than a single hash because the attacker has
              to alter the 2D path without disturbing the graphics upload. Pair
              the trap with WebGL and WebGPU limits, shader timing, and
              WebAssembly math. Together they describe the rendering and compute
              stack.
            </p>
          </div>
          <div className="mt-6">
            <Callout tone="green" title="A consistent story is harder to fake">
              A unique hash is easy to manufacture. A consistent story across
              hardware, runtime, and behavior is not.
            </Callout>
          </div>
        </SeoSection>

        <SeoSection
          id="evenstamp"
          eyebrow="// Where Evenstamp uses it"
          title="Canvas is one collector, not the verdict."
          intro="The SDK includes a canvas trap. It feeds the hardware layer alongside WebGL, WebGPU, WebAssembly math, and runtime integrity checks."
        >
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-ink-body">
            <p>
              The trap checks an exact integer fill for injected noise and
              compares a 2D readback against a WebGL upload of the same canvas.
              The result contributes to the device signature and to anomaly
              findings. It does not decide the risk score by itself.
            </p>
            <p>
              The{' '}
              <a
                href="/device-identity"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device identity guide
              </a>{' '}
              explains how the layers are weighted and why canvas is deliberately
              capped. The{' '}
              <a
                href="/bot-detection"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                bot detection guide
              </a>{' '}
              shows how the same signals feed automation decisions. The{' '}
              <a
                href="/device-fingerprinting"
                className="text-ink underline decoration-hairline underline-offset-2 transition hover:decoration-accent-green"
              >
                device fingerprinting guide
              </a>{' '}
              covers how canvas fits with the other signal layers.
            </p>
          </div>
        </SeoSection>

        <SeoSection
          id="test"
          eyebrow="// Test it"
          title="See what your browser exposes."
          intro="The live HUD on the home page runs real probes in your browser. It shows the signals Evenstamp collects and how they combine into a demo verdict."
        >
          <div className="flex flex-wrap gap-3">
            <a href="/#detection" className="button-primary !text-xs !py-2">
              Run the live probe
            </a>
            <a href="/pricing" className="button-secondary !text-xs !py-2">
              View plans
            </a>
          </div>
        </SeoSection>

        <SeoSection
          id="faq"
          eyebrow="// FAQ"
          title="Canvas fingerprinting questions"
          intro="Short answers for developers and fraud teams."
        >
          <FaqList items={FAQ_ITEMS} />
        </SeoSection>

        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
