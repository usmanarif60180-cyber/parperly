# Parperly privacy and security review — 2026-11-28

## Implemented

- Optional tool activity history requires an explicit, versioned browser opt-in. Missing, malformed or inaccessible settings fail closed. Revoking history removes existing history across local accounts.
- Cookie settings provide scoped removal of history, workflow presets, reusable signature and language preference. Firebase credentials, accounts and downloaded files are not removed by this control. The UI requires confirmation for deleting saved local data.
- New email/Google sign-ins select Firebase session persistence unless the user explicitly selects Keep me signed in. Existing sessions are not forcibly signed out or migrated. Real authentication needs an authenticated-device test; browser QA checked controls without using customer credentials.
- Language storage failures no longer prevent auth initialization. Invalid or blocked account history is handled without rendering crashes.
- A limited CSP meta policy blocks object/embed content and external base URLs. Referrer policy is strict-origin-when-cross-origin. This is NOT a complete script-src/XSS or frame-ancestors policy.
- Privacy/help text now acknowledges Apryse trial editing and potential vendor licensing/telemetry requests rather than claiming no third-party SDK telemetry.

## Verification

50 automated tests passed, including explicit opt-in, malformed/blocked storage, revocation scope and preservation of auth data. TypeScript checks passed. Production dependency audit found zero known vulnerabilities at review time. Browser QA verified off-by-default, save, persistence across reload, revocation and the rendered CSP meta policy.

58 sitemap/account URLs returned HTTP 200. This is a route-availability check, not proof that every tool works. Twelve tools remain explicitly unavailable: compression, OCR, deskew, repair, PDF-to-Word, PDF-to-Excel/CSV, PDF-to-PowerPoint, embedded-image extraction, Word-to-PDF, HTML-to-PDF, protect and unlock.

## Remaining boundaries

- HTTPS currently advertises HSTS. The checked GitHub Pages response had no CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy or Permissions-Policy HTTP headers. A configurable edge/proxy or hosting change is required for a complete header policy. Meta CSP cannot implement frame-ancestors; no fake meta anti-framing protection was added.
- Repository Firestore and Storage rules deny client access, but this review did not verify the currently deployed Firebase rule set, account MFA, email-enumeration protection, billing or project IAM.
- No penetration test, compliance certification, vendor telemetry suppression, processing-server deployment or private custom original-text engine was completed by this review. Apryse is still a temporary public trial, not a permanent licensed engine.

References: https://firebase.google.com/docs/auth/web/auth-state-persistence and https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors
