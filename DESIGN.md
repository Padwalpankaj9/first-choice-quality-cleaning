---
version: alpha
name: First Choice Quality Cleaning
description: A clean, trustworthy, local-service design system for a residential and commercial cleaning business serving Downriver and the Detroit suburbs.
colors:
  background: "#F7FAF8"
  surface: "#FFFFFF"
  surfaceMuted: "#EEF3F0"
  text: "#18211D"
  textMuted: "#5C6862"
  primary: "#176B5B"
  primaryDark: "#0F4D42"
  accent: "#D7B46A"
  border: "#D9E2DD"
  success: "#2E7D55"
typography:
  h1:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "0"
  h2:
    fontFamily: Inter
    fontSize: 34px
    fontWeight: 700
    lineHeight: 1.16
    letterSpacing: "0"
  h3:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: "0"
  body:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0"
  small:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "0"
rounded:
  sm: 4px
  md: 8px
  lg: 12px
spacing:
  xs: 6px
  sm: 12px
  md: 20px
  lg: 32px
  xl: 56px
  xxl: 88px
components:
  primaryButton:
    background: "{colors.primary}"
    text: "{colors.surface}"
    hoverBackground: "{colors.primaryDark}"
    radius: "{rounded.md}"
  accentButton:
    background: "{colors.accent}"
    text: "{colors.text}"
    hoverBackground: "#C99F42"
    radius: "{rounded.md}"
  secondaryButton:
    background: "{colors.surface}"
    text: "{colors.primaryDark}"
    border: "{colors.border}"
    radius: "{rounded.md}"
  card:
    background: "{colors.surface}"
    border: "{colors.border}"
    radius: "{rounded.md}"
---

# Overview

First Choice Quality Cleaning should feel dependable, local, thorough, and easy to contact. The visual direction should support trust first. This is a cleaning-service website, not a SaaS landing page.

The design should make a visitor think: this business is real, nearby, insured, practical, and worth calling for an estimate.

Assume there are no existing brand assets yet. This design system is the starting point for the logo, website, business card, flyer, and future local marketing materials.

The site should be clean and elegant with no unnecessary clutter. Every visual element must support trust, clarity, service understanding, or estimate contact.

# Colors

Use fresh whites and soft green-tinted neutrals as the base. Use deep green as the primary action color. Use warm gold only as a small accent for trust or quality cues.

Avoid purple gradients, glossy tech styling, dark futuristic backgrounds, and color palettes that feel like a generic AI startup.

# Typography

Use a sturdy, highly readable sans-serif. Headings should be clear and confident, not oversized or decorative. Body copy should be comfortable for homeowners and business owners scanning on mobile.

# Layout

Use a mobile-first layout with generous but not wasteful spacing. Keep each section easy to scan. The phone CTA should be visible early and repeated at decision points.

The homepage should prioritize:

1. What the business does
2. Where it serves
3. Why it can be trusted
4. How to request an estimate

Avoid visual clutter. Do not use extra cards, icons, dividers, badges, decorative backgrounds, or animation unless they clarify the message or improve conversion.

# Components

Buttons should be direct and action-focused. Use labels like "Call for an Estimate" and "Request a Cleaning Quote." Avoid vague labels like "Get Started" unless paired with clear context.

Service cards should be simple and practical. Each card should explain what the service is for, not just name it.

Trust badges should be compact. Licensed and insured should appear near the hero CTA and again near the contact section.

Forms should be short. Ask only for the information Sean needs to respond.

The header is a conversion tool. It should keep the phone number and primary estimate CTA visible, especially on mobile.

A trust strip is required near the hero. It should include licensed and insured, residential and commercial cleaning, local service area, and estimate contact.

# Imagery

Prefer real photos from Sean once available: cleaned rooms, work details, supplies, equipment, and team photos. Until then, use simple layout, typography, local trust signals, and restrained cleaning visuals instead of pretending the business has a polished photo library.

The first photo plan should be achievable with a phone: Sean/team, supplies, clean kitchen or bathroom, before/after detail, and a simple local exterior or vehicle shot if relevant.

# Motion

Use subtle motion only: gentle section reveals, hover states, and form focus states. Avoid flashy effects unless they directly support clarity.

# Do's And Don'ts

Do:

- Make the phone CTA obvious.
- Show the service area clearly.
- Use local and trustworthy language.
- Keep the design calm, clean, and practical.
- Use real proof as soon as Sean provides it.
- Remove anything that does not help trust, clarity, or contact.

Don't:

- Make the site look like a generic tech startup.
- Hide the phone number.
- Use vague claims without proof.
- Overload the first screen.
- Add decorative sections that do not help someone request an estimate.
- Add clutter to make the page feel more "designed."
