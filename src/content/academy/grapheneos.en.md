---
title: A secure phone (GrapheneOS)
slug: grapheneos
summary: The phone is often the weak link. GrapheneOS shrinks the attack surface.
topic: Security
sourceTitle: GrapheneOS
sourceUrl: https://github.com/PlanB-Network/bitcoin-educational-content/blob/dev/tutorials/computer-security/grapheneos/en.md
sourceAuthor: Plan ₿ Network
related: proof,dashboard
relatedArticles: verify-downloads
---

You can have the best custody in the world, but if the **phone** is compromised —
malware, spying keyboards, invasive apps — your security collapses. For anyone using a
mobile wallet, the operating system matters as much as the wallet.

**GrapheneOS** is an **open-source, non-profit** mobile operating system based on
Android but **hardened** for privacy and security, while keeping Android app
compatibility. It runs on Pixel devices (chosen for their hardware security guarantees).

## What it improves

- **Less tracking**: no Google services by default; Google Play Services, if you want
  them, run "sandboxed" as normal apps, with no special privileges.
- **Hardening**: reinforced memory protections, more granular permissions (including a
  per-app network permission), isolated user profiles for compartmentalization.
- **Control**: you decide what runs and what can access network, sensors, contacts.

## For holding bitcoin on your phone

- A **dedicated profile** just for the wallet, separate from everything else.
- Apps installed only from trusted and **verified** sources (see the guide on verifying
  downloads).
- Reduced attack surface = less chance a hostile app spies on seed, PIN or addresses.

## Good to know

- It requires a **compatible device** (Pixel) and a guided initial install.
- It's not magic: hygiene still matters (no seed on the phone, minimal apps, updates).
  GrapheneOS **reduces** risk, it doesn't zero it.

It's one of the most concrete ways to apply "don't trust, verify" to the device in your
pocket.
