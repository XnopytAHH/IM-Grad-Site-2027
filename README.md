# IM Grad Show 2027

A responsive React recreation of the IM Grad Show 2027 reference design.

## Run locally

```sh
npm install
npm run dev
```

Build for production with `npm run build`. Tidy up the code formatting with `npm run format`.

## Deploy to GitHub Pages

Pushing to `main` builds and deploys the site via `.github/workflows/deploy.yml`. One-time setup: in the repo go to **Settings → Pages** and set **Source** to **GitHub Actions**. The site will be at `https://xnopytahh.github.io/IM-Grad-Site-2027/`.

## Where to change things

| I want to change…                                 | Edit this                          |
| ------------------------------------------------- | ---------------------------------- |
| Show name, date, venue, footer text, social links | `src/content/siteInfo.js`          |
| The Course Chair's message                        | `src/content/chairMessage.js`      |
| Graduates (names, projects, classes/tabs)         | `src/content/nominees.js`          |
| Projects in the home page "Nominees" carousel     | `src/content/featuredProjects.js`  |
| Judges and judging panels                         | `src/content/judges.js`            |
| Colours and fonts                                 | top of `src/styles/base.css`       |
| How a section looks                               | the matching file in `src/styles/` |

Text in `[square brackets]` is placeholder copy from the design, ready to be replaced.

## Project layout

```
src/
  App.jsx              Chooses which page to show
  main.jsx             Starts the app
  content/             All the text and data
  pages/               HomePage (with its sections), GraduatesPage, JudgesPage
  components/          Reusable pieces: header, footer, cards, logo, etc.
  hooks/               useRevealOnScroll (the fade-in as you scroll)
  utils/               Small helpers
  styles/              One stylesheet per section, all pulled in by index.css
```
