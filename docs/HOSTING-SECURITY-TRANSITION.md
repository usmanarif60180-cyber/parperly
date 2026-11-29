# Prepared hosting security transition — not deployed

Current website: GitHub Pages, parperly.com. Current GitHub repository is PUBLIC (verified via GitHub API). Do not switch repository visibility or DNS before a replacement is deployed and tested.

Prepared destination: Firebase Hosting in existing project parperly. `firebase.json` serves only `apps/web/out`, excludes dotfiles/node_modules/source maps, preserves static routes and attaches nosniff, DENY framing, HSTS, referrer, permissions and a limited CSP header. It does not deploy databases, storage, functions or IAM. CSP is deliberately limited; it does not claim a strict script-src/XSS policy.

Execution after hosting approval and authenticated deployment access:

1. Build the existing Pages artifact with the already approved browser trial settings. Keep SDK trial secrets out of shell arguments and logs. Verify the exported HTML and PDF editor assets.
2. Deploy a Firebase preview channel using `firebase hosting:channel:deploy security-preview --project parperly --expires 1d`. Check all 58 routes, auth, PDF workers, WebViewer editing/export, and HTTP headers on the preview hostname. Preview auth redirects require separate authorized-domain approval if needed.
3. Deploy Hosting live, then use Firebase's custom-domain wizard for parperly.com and www.parperly.com. Record the exact DNS records Firebase provides; never guess them. Obtain approval before routing live traffic if not already granted. Keep GitHub Pages serving until TLS and routing checks pass.
4. Replace the Pages deployment workflow with a least-privilege, approved Firebase deployment identity. Do not create long-lived admin keys. Keep repository contents-read and deployment permissions scoped to their jobs.
5. Only after the Firebase site and ongoing deployments work, make the source repository private if the owner confirms that change. Record GitHub plan limits first. Previously public copies/clones cannot be recalled by changing visibility. Browser-delivered JavaScript remains inspectable regardless of repository visibility.
6. Rollback DNS to the recorded existing GitHub Pages records if live routing fails. Keep costs within the existing plan; do not enable Blaze billing or buy hosting without separate approval.

No Firebase Hosting site, DNS record, billing plan, repository visibility or cloud IAM change was performed by merely preparing this configuration.
