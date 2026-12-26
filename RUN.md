> Historical snapshot. Use README.md for the current Git-based Vercel workflow and résumé.

# Yashwanth A Kosuru • private refinement preview

Use HTTP for consistent theme and session persistence. Browsers may isolate storage on file URLs. R3 is pending and the contact form is disabled. No email will be sent.

## Mac

Extract the ZIP in Finder. Open dist/index.html in Safari or Chrome. Leave the folder intact. The larger source ZIP has one enclosing portfolio-professional directory. No installation or login is needed to view the build.

For a local web preview, open Terminal, type cd followed by a space, drag the folder containing dist into Terminal and press Return. Run

    python3 -m http.server 4173 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:4173/ and stop with Control-C. If python3 is unavailable, the direct file preview still works. Install Python 3 from python.org before using the server commands. The simple server uses its own error page. Vercel will use the staged 404.html.

## iPhone on the same trusted Wi-Fi

Stop the first server. Find the Mac's Wi-Fi IP under System Settings → Wi-Fi → Details → TCP/IP, or try ipconfig getifaddr en0 if en0 is Wi-Fi. In the same directory run

    python3 -m http.server 4173 --bind 0.0.0.0 --directory dist

Allow incoming connections for Python if macOS prompts. In iPhone Safari type http://<Mac-IP>:4173/ with the actual address, for example http://192.168.1.23:4173/. Keep the Mac awake. Anyone with network access to this port can read the public-facing files. Avoid guest Wi-Fi and port forwarding. If blocked, check client isolation, VPN and firewall settings. Stop with Control-C when finished. Only serve dist. Clipboard permissions vary over plain HTTP, so verify manual selection too.

## Check in Mac Safari, Mac Chrome and iPhone Safari

- Check the moon icon, title, readable type, smooth vertical scroll and no clipped sections. Test 200% zoom on Mac and both orientations on iPhone.
- Tab from the skip link, enable full keyboard navigation if needed, check focus and activate the monitor link. Toggle Daybreak, reload and visit a case study. Check the welcome and farewell bubbles.
- Change YBuy’s category, priority and bonus, open the SQL explanation and follow each case link and return. Switch all service buildings and milestones.
- Check the shelf photo and both certificate excerpts. Try TV twice, music, game and the sunset round trip. Pause motion and repeat with OS Reduce Motion.
- Open both CV buttons and inspect the single page and three links. Test copying the email, LinkedIn, GitHub and Back to top. No email needs sending.

## Vercel handoff • only after explicit approval

Use the compact archive as the staging folder. Keep the full repository private. If starting from source, create a fresh folder containing only dist, vercel.json and release.mjs. Run the CLI from that clean folder. Never upload the repository root, .git, qa, private, documents or secrets. Do not link the separate portfolio project.

1. Wait for R3 approval, replace the preview CV consistently, check phone exclusion, project confidentiality and award image permissions. Keep the contact preview disabled until service and abuse controls are verified. Use only the local YBuy demo until a live destination is confirmed. Review the configured files. Use a fresh Vercel project with framework Other and Node 24. Confirm available plan limits and protection before uploading anything. Avoid paid upgrades.
2. With separate permission for a remote preview, run npx vercel login then npx vercel link from the staging folder and link only the intended new project. Enable Standard Protection with Vercel Authentication for previews before running npx vercel deploy. Verify signed-out access is blocked. Standard Protection excludes production domains. Robots directives alone provide no privacy.
3. The checked-in vercel.json skips install and runs node release.mjs to stage the prebuilt dist files into public. No cloud browser, npm dependencies or remote Git required. Keep cleanUrls false, no extension stripping, redirects or SPA rewrites. Retain direct .html links. Root 404.html in public handles misses with root-relative assets. Local file paths in dist stay relative.
4. Set SITE_ORIGIN in Vercel ONLY for Production to the approved HTTPS origin, including https:// and no path. Use the assigned stable production domain if approved. Never use an expired domain or transient preview URL. Keep Vercel system variables enabled. A preview or unset origin suppresses indexing and omits sitemap and absolute sharing tags. Changing the variable requires a new build.
5. Only after explicit public launch approval run npx vercel deploy --prod from the staging folder. Build anew with production variables. Do not promote an unconfigured preview. Verify /, all five .html cases, /Yashwanth_AK_Resume.pdf, /mark.svg and /share.jpg return 200. Check headers and a real HTTP 404 for /missing/deep/path with working Home. Verify canonical links, robots.txt, sitemap.xml, crawler access and actual social card rendering. Run the device checklist again. Keep the prior working production deployment available for rollback, or remove the domain association if this first launch must be withdrawn.

Official references consulted
- https://vercel.com/docs/project-configuration/vercel-json
- https://vercel.com/docs/builds/configure-a-build
- https://vercel.com/kb/guide/custom-404-page
- https://vercel.com/docs/deployment-protection
