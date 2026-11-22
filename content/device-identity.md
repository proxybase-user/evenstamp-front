---
title: "Device Identity: A Guide for Fraud Teams"
description: "Device identity explained: how sites recognize the same device across browsers, cookie clears, and VPNs, and where identity stops fraud."
slug: /device-identity
primary_keyword: device identity
secondary_keywords:
  - device intelligence
  - device ID vs device fingerprint
  - cross-browser device identity
canonical: https://evenstamp.com/device-identity
---

> **Status:** Implemented at `src/app/device-identity/page.tsx`. This markdown file is a content draft; edit the TSX for the live page. Links to pages that are not built yet are placeholders.

# Device Identity: What It Is and How Fraud Teams Use It

Cookies get cleared. Email addresses get aliased. IP addresses move behind VPNs and proxies. Each of those signals can identify a visitor for a while. None of them survives a determined repeat abuser.

Device identity is the layer underneath those signals. It asks a narrower question: is this the same physical device, even when the browser, network, and account have changed?

## What device identity means

Device identity is a persistent, confidence-scored identifier for a device that visits your site. It is built from signals the device exposes: hardware, operating system, display, fonts, graphics rendering, timing, behavior, and network characteristics. The system combines those signals into a stable ID and updates its confidence as new evidence arrives.

The term covers three different things. Mobile platforms issue device identifiers such as Apple's IDFA or Android's GAID. Enterprises manage device identities in directories such as Azure AD. Web fraud teams build device identity from browser and network signals because they do not control the operating system. This guide is about the third case.

## Device ID, device fingerprint, and device identity

The words get used interchangeably. They describe different objects.

| Term | What it is | What it is good for |
|---|---|---|
| Device ID | An identifier assigned by a platform or app, such as IDFA, GAID, a hardware serial, or a cookie value | Recognizing a device inside the platform that issued the ID |
| Device fingerprint | The set of signals collected at a moment, such as a canvas hash, GPU string, font list, timezone, and audio rendering | Supplying evidence about the device |
| Device identity | The resolved identifier produced by matching fingerprints over time and across browsers, with a confidence score | Making fraud decisions when cookies and accounts change |

A fingerprint supplies evidence. Device identity is the resolved identifier that comes from reconciling that evidence. The difference matters when you evaluate vendors. A library that hashes browser attributes gives you a fingerprint. A system that matches fingerprints, handles collisions, and reports confidence gives you device identity. The second is harder to build and more useful for fraud decisions.

## Why cookies, email, and IP addresses fail

Cookies are easy to clear, and incognito windows start without them. Email addresses are cheap: aliases, plus-addressing, and disposable domains let one person create many accounts. IP addresses are shared by households, offices, and carrier networks, then changed by VPNs and residential proxies. Anti-detect browsers go further, spoofing canvas, WebGL, fonts, and other signals to make one machine look like many.

Each signal still has value. The problem is treating any single one as identity.

## The signals behind durable device identity

Fraud teams rarely rely on one signal. They look for agreement across layers.

- Hardware and graphics: GPU model and driver strings, WebGL capabilities, canvas rendering, audio rendering.
- Operating system and display: platform, version, screen geometry, pixel ratio, installed fonts, language, and timezone.
- Compute and timing: WebAssembly math results, floating-point behavior, and operation timing.
- Behavior: pointer movement, keystroke timing, form interaction, and navigation patterns.
- Network: ASN, TCP characteristics, round-trip timing, TLS fingerprint, and proxy or VPN signals.
- Consistency: whether the browser's claims match what the hardware actually does.

A spoofed browser can fake one layer. Faking all of them at once, consistently, is harder. That inconsistency is often the signal.

## What fraud teams use device identity for

- Fake accounts and multi-accounting: one person creating many accounts across browsers and networks.
- Promo and trial abuse: repeat signups for welcome codes, referral bonuses, or free trials.
- Bot and scraping traffic: automated sessions that present as ordinary browsers.
- Account takeover: a login from a device that does not match the account's history.
- AI agent traffic: autonomous browsers that look like desktop Chrome.

For a closer look at two of those workflows, see [promo abuse prevention](/promo-abuse) and [multi-account abuse](/multi-account-abuse).

## How Evenstamp builds a cross-browser DeviceID

Evenstamp collects device and browser signals with a JavaScript SDK, encrypts the payload in the browser, and sends it to your backend or ours. The server decrypts the payload, evaluates it against the device's history, and returns a DeviceID plus a risk score from 0 to 100.

The matching step is conservative. Signals are weighted across GPU, operating system and display, WebAssembly math, behavior, and network. A candidate must clear a similarity threshold before it can link to an existing device. High-risk sessions cannot overwrite the stable attributes that anchor an identity. When the evidence is weak, Evenstamp reports a new or uncertain device instead of forcing a match.

You can run Evenstamp as a hosted API or self-host the engine inside your own infrastructure. The self-hosted option keeps device data in your environment, which matters for teams with data residency requirements.

## Accuracy, false positives, and privacy

Shared devices, new hardware, and sophisticated spoofing all produce uncertainty. What matters is whether the system reports its confidence and lets you set the threshold.

Evenstamp reports a risk score alongside the DeviceID, so you can treat a likely match differently from a certain one. The SDK can run behind a first-party proxy, and the self-hosted option keeps data on your infrastructure. The [privacy page](/privacy) describes what is collected and how long sessions are retained.

## FAQ

### Is device identity the same as device fingerprinting?

No. A fingerprint is the evidence collected at one moment. Device identity is the resolved identifier that comes from matching fingerprints over time and across browsers.

### Does incognito mode stop device identity?

Incognito clears cookies and local storage. It does not change the hardware, operating system, graphics stack, or network path. Those signals can still support a match, though confidence depends on the evidence available.

### Is device identity legal under GDPR?

Device identity can be built in a privacy-preserving way, but the legal analysis depends on what you collect, why, and where you operate. Evenstamp offers first-party proxying and self-hosting to limit data leaving your environment. Talk to your counsel about your specific obligations.

### Can device identity link a Chrome session to a Firefox session?

It can when the two browsers run on the same hardware and expose enough consistent signals. Cross-browser matching is a probability, not a guarantee, which is why a confidence score matters.

### What happens on a shared device?

Multiple people using one device can look like one identity. Behavior and account history help separate them, and the risk score lets you apply additional checks instead of a hard block.

### How is Evenstamp different from FingerprintJS?

Both collect browser signals. Evenstamp focuses on cross-browser identity for abuse prevention, adds network and behavior signals, and offers a self-hosted deployment. The [FingerprintJS comparison](/alternatives/fingerprintjs) covers pricing and deployment differences in detail.

### Can I self-host Evenstamp?

Yes. The engine ships as a Docker binary that runs in your infrastructure. See the [self-hosting page](/self-hosted-device-fingerprinting) for deployment details.

## Where to start

Pick one workflow before you shop for a vendor. Blocking a duplicate trial, flagging a promo abuser, and challenging a suspicious login need different confidence thresholds. Run that workflow in shadow mode first, then compare the DeviceID matches against what your team already knows.

Start a 14-day free trial on the [pricing page](/pricing) to see which plan fits your volume.
