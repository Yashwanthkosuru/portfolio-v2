# portfolio-v2
Portfolio Repository V2 for Yashwanth-A-Kosuru


# Yashwanth A Kosuru • After Hours

See REFINEMENT.md for current changes and dependencies. RUN.md covers local viewing and Vercel. The older RELEASE.md and STATUS.md contain historical evidence. The current branch is portfolio-refinement. The approved baseline at 7c2166b is preserved by after-hours-release-candidate and pre-refinement.

## Development

Use Node 24, npm and Python 3 to develop. Run npm ci then npx playwright install chromium firefox webkit. Run npm run build, npm run typecheck and npm run lint. Start npm run preview and run npm test in a second terminal in the same project. Tests replace screenshots and results.json. CHROME can point to an installed Chromium binary. This cloud environment used a temporary @sparticuz/chromium binary for the build and Chromium tests because the bundled system launcher was incomplete. Firefox and WebKit came from Playwright. For Daybreak tests, start a second loopback server on port 4174 serving dist and run node qa/refinement.mjs. Run node qa/validate.mjs to exercise local Vercel staging and response headers. Check the CV after rebuilding because local font metrics vary.

build.mjs assembles shared navigation, five detail pages, home, error document and CV. stories.mjs supplies the longer cases. graphics.mjs contains the flow symbols and examples. sprites.mjs draws original pixel art. world.mjs draws the four-frame character strip and assets/polish.css controls stepping, motion and scene edges. art/NOTES.md explains the atlas, asset provenance and licences. studio.ts compiles to a small classic script so controls work from disk. Without JavaScript, all layer descriptions and award images are available, the headphone example stays on its initial state, and native disclosure elements still work. No telemetry or backend. Author-controlled HTML only. assets holds design tokens, responsive CSS, licensed local fonts and web images. Use release.mjs with the compact staging folder as described in RUN.md. See NIGHT-STUDY.md and RESEARCH.md for design evidence and STATUS.md for content decisions and QA.

