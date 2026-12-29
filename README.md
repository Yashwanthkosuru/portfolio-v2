# After Hours · Yashwanth A Kosuru’s portfolio

[Live portfolio](https://yashwanth-a-kosuru.com/) · [2D source](https://github.com/Yashwanthkosuru/portfolio-v2/tree/portfolio-2d-test-release) · [Explore YBuy](https://yashwanth-a-kosuru.com/ybuy.html) · [LinkedIn](https://www.linkedin.com/in/yashwanth-a-kosuru/)

I’m a backend and full-stack engineer based in Manama, Bahrain. I built the second version of my portfolio as a 2D city where visitors can explore the engineering decisions behind my projects. The skyline is fictional.

**Repository guide** — `main` contains this overview and its screenshots. The deployed application and its build scripts live on [`portfolio-2d-test-release`](https://github.com/Yashwanthkosuru/portfolio-v2/tree/portfolio-2d-test-release).

![After Hours at desktop width](docs/images/desktop.jpg)

The night workspace sets the scene. Each case study also has a direct link so a visitor can skip the animations and go straight to the technical details.

## Two ways through the city

- **Explore the engineering.** Trace a request through the service district, compare listing API timings and see how YBuy separates discovery from ranking.
- **Meet the engineer.** Follow the career journey, explore the trophy shelf or talk to Mini Yash. The companion walks with your scroll progress and stays put while you use the chat.

<details>
<summary>See the mobile layout</summary>

<img src="docs/images/mobile.jpg" width="300" alt="The compact navigation and Mini Yash on a phone-sized screen">
</details>

### How Mini Yash answers

The live portfolio uses local retrieval in the browser to answer questions from a curated collection of my projects and experience, with links to the supporting material. Optional AI-generated responses are supported but not enabled.

## Under the hood

Node.js build scripts generate static pages and TypeScript compiles to browser JavaScript. CSS, layered WebP illustrations and SVGs create the scenes in 2D. Local fonts and static pages keep the main experience independent of external rendering services. Daybreak changes the lighting and palette.

Direct links, keyboard controls, reduced motion and an ambience toggle provide alternatives to animation. When testing a change, check focus order, narrow layouts and image loading in both themes. The companion should stay reachable at both ends of the page.

## Run locally

Use Node.js 24, npm and Python 3. For a fresh checkout, clone the application branch directly.

```sh
git clone --single-branch --branch portfolio-2d-test-release https://github.com/Yashwanthkosuru/portfolio-v2.git
cd portfolio-v2
npm ci --include=dev
npm run build
npm run preview
```

If you already have a clean, full clone, run `git fetch origin` and `git switch portfolio-2d-test-release` from the repository root, then run the three npm commands above. Save any local work before switching branches.

Open [localhost on port 4173](http://127.0.0.1:4173/) and stop the server with Ctrl+C. Preview serves the generated `dist` directory. The static preview does not emulate Vercel functions or hosted headers. No live email or AI configuration is needed to explore the site.

## Validate changes

```sh
npm run typecheck
npm run lint
npx playwright install chromium firefox webkit
python3 -m http.server 48173 --bind 127.0.0.1 --directory dist
```

With that server running, run `npm test` in a second terminal from the repository root. The browser harness uses Playwright and axe. Check theme persistence, case links, keyboard navigation, reduced motion and the résumé download manually as well. Use mocked responses for contact tests.

The artwork and personal materials are specific to this portfolio. Please ask before reusing them.
