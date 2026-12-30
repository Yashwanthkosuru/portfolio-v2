[V2.4 review, local build, configuration and tests](V24.md)

[V2.2 setup, safety, district architecture and tests](V22.md)

[V2.1 review, import and optional AI configuration](V21.md)

# Yashwanth A Kosuru • portfolio

The Git checkout is the source of truth. No ZIP staging, pre-existing dist, PDF generator or browser installation is needed to build.

## Run locally

Use Node 24.x, npm and Python 3. Run these commands in the repository.

    npm ci --include=dev
    npm run build
    npm run preview

Open http://127.0.0.1:4173/ and stop with Control-C. This serves the portable dist directory. Opening dist/index.html directly works too, though file storage varies by browser. To check the staged output use python3 -m http.server 4173 --bind 127.0.0.1 --directory public. The simple server has its own error page. The hosting test below checks nested errors.

For iPhone testing only on a trusted network, serve dist with python3 -m http.server 4173 --bind 0.0.0.0 --directory dist. Use http://<Mac-Wi-Fi-IP>:4173/ on the same Wi-Fi. Find the IP under System Settings → Wi-Fi → Details → TCP/IP. Stop promptly. Never serve the project root.

## Deploy from Git on Vercel after approval

1. Review the local commits first. Pushing to a connected branch can trigger a deployment. Confirm the intended repository, production branch and access controls before authorizing a push.
2. Import the approved Git repository in Vercel, or check its existing integration. Use the directory containing package.json as Root Directory, framework Other and Node 24.x. Keep system environment variables enabled. The committed vercel.json selects npm ci --include=dev, npm run build and public. No local output needs to be uploaded. Future authorized Git changes rebuild all pages.
3. Set SITE_ORIGIN only for Production to the final approved HTTPS origin without a path. Public production defaults to https://www.yashwanth-a-kosuru.com. For private production builds explicitly set SITE_ORIGIN to an empty string. Nonproduction builds always stay noindex, disallow crawling and omit the sitemap. Noindex is not access control. Vercel Standard Protection excludes production domains. Confirm protection separately before exposing any internal production build.
4. See .env.example for public settings. Use Vercel Environment Variables, not a committed .env file. Local scripts read the process environment. Test email setup separately as described below.
5. Verify /, all five .html cases, /Yashwanth_AK_Resume.pdf, /share.jpg, /mark.svg and a nested missing URL returning the custom page with HTTP 404. Keep cleanUrls false. Verify production headers, robots.txt, sitemap.xml, canonical and social URLs and the YBuy link after domain renewal. Check actual Safari and iPhone Safari. Keep the prior deployment available for rollback.

The build compiles studio.ts and generates the seven HTML files, guide and static assets into dist. release.mjs publishes an explicit allowlist to public, rejects unexpected output files and uses root-relative 404 resources. R3 is tracked as assets/Yashwanth_AK_Resume.pdf and copied without modification. When replacing it with a later approved binary, verify the original and update the SHA-256 pin in release.mjs. The approved share image is tracked as assets/share.jpg.

## Contact

With delivery off, the production form prepares a local email draft. Direct email remains available. Preview builds show only the direct link. The YBuy demo and case remain local until the external destination is verified. No YBuy source is required.

Verify the fixed recipient, no extra recipients, reply-to and abuse controls before activation. The template uses from_name, from_email, to_name and message. Reply To uses email. Subject and optional company are included in message. The client checks the exact origin, a honeypot, duplicate submissions and a cooldown. These checks cannot enforce provider-side restrictions. Domain allowlisting may require a paid plan.

For Production only, verify the fixed recipient, template fields, provider origin allowlist and spam controls before setting EMAILJS_CONTROLS_APPROVED=true. Without approval or on an unmatched host, production offers a local mail draft only. Provider acceptance does not confirm inbox delivery. Set EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_ENABLED=true and EMAILJS_ORIGIN to the exact HTTPS production origin without a trailing slash. Preview builds omit these settings from output. Use an explicit empty SITE_ORIGIN for private production testing. When indexing is approved set SITE_ORIGIN to the same origin. These identifiers are public by design. Never enter a private key. The script requires a matching origin. The CSP permits same-origin requests and the EmailJS API. Only a successful service response triggers the thank-you state, which acknowledges acceptance, not inbox delivery. Automated tests use mocks only.

## Verify

Run npm run typecheck, npm run lint, npm run build and npm audit. Install test browsers locally with npx playwright install chromium firefox webkit. Use a disposable checkout for regression tests because the existing qa folder contains historical screenshots that the tests replace.

- Serve dist on loopback port 48173 and run npm test in another terminal.
- Serve dist on loopback port 48174 in place of 48173 and run npm run test:refinement for Daybreak and mocked contact states.
- Run npm run test:hosting for the local production and preview simulation. It rewrites public in test mode. Rebuild afterwards.
- Run node qa/panel.mjs to exercise both themes, chat, the collaboration link and skyline clearance. Run node qa/collaboration.cjs separately for intercepted contact tests.
- Biome reports descending selector specificity in assets/refine.css around the field controls, Daybreak overrides and responsive rules. These layered selectors are retained to preserve the approved cascade. Check both themes, keyboard focus, the gallery and the contact fallback before changing their order.

Older delivery documents describe previous snapshots. This README supersedes their publishing and R3 instructions. Keep source documents, tests, environment files, private credentials and generated folders out of public.

Official references
- https://vercel.com/docs/functions/runtimes/node-js/node-js-versions
- https://vercel.com/docs/builds/configure-a-build
- https://vercel.com/docs/project-configuration/vercel-json
- https://vercel.com/kb/guide/custom-404-page
- https://www.emailjs.com/docs/rest-api/send/

## Copyright and usage

© Yashwanth A Kosuru. Unless permitted by law, applicable platform terms or a separate licence, obtain permission before copying, redistributing or using AI to recreate my original writing, designs or code. Third-party artwork, fonts and other assets remain subject to their owners’ rights, notices and licences. The crawler preferences in robots.txt depend on voluntary compliance.
