# PixelCalc

Pixel-branded adaptation of [Calculator-2](https://github.com/Katsugachi/Calculator-2), including Pixel AI, the original local maths assistant.

Serve this folder using any static web server. No build step or API key required. External maths libraries need internet access on first use. Use the existing offline download screen to cache dependencies; offline availability depends on completed downloads and browser storage retention.

## Pixel improvements
- Original purple/charcoal identity and icon
- Searchable tool navigation (Ctrl/Cmd+K)
- Labelled mobile tool selector instead of icon-only navigation
- Keyboard-accessible tool navigation and visible focus
- Reduced-motion support and live calculator result announcements
- Service worker cache cleanup restricted to PixelCalc caches

## Local AI
Pixel AI retains the upstream LFM2-350M-Math browser model and loader. It requires an initial model/runtime download and compatible browser hardware. Prompts are processed by the browser model; verify mathematical answers. Model licensing and third-party dependency terms remain their own. No paid provider or billing configured.

## Attribution
Derived from Katsugachi/Calculator-2 under Apache-2.0. See LICENSE and NOTICE. Branding and navigation modified December 2026. The complete upstream mathematical feature set is retained; no claim of exhaustive numerical verification.

