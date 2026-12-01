# dhyey2901.github.io

Portfolio site for Dhyey Vyas, graduate data and AI engineer in Melbourne.

Live at **https://dhyey2901.github.io**

## What's here

| File | Purpose |
|---|---|
| `index.html` | The page itself: markup, styles and render logic (no content) |
| `content.js` | All page content — projects, results, experience, education, skills. Edit this to update what the site shows |
| `Dhyey_Vyas_Resume.pdf` | Public two-page resume, linked from the site header |
| `favicon.svg` | Browser tab icon |
| `og-image.png` | Link-preview image (LinkedIn, Slack, X) — 1200×630 |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |

## Sections

- **Results board**: one measured result per project (eval scores, test results, latency)
- **Selected work**: AusEcon, ShopPulse, Prism, Diabetes Clinical Q&A and JD Lens, each with an interactive figure
  (replayed AusEcon eval transcripts, the ShopPulse DAG, Prism's data boundary, an abstention-gate slider and a live JD Lens scorer)
- **Experience, Education, Skills, Contact**

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Updating

Edit `content.js` to change projects, results, experience, education or skills — `index.html` only renders whatever is in there.
Each section on the page renders inside its own try/catch, so a typo in one entry only blanks that section (logged to the console) rather than the whole page. Open the page locally and check it before every push.
Commit and push; GitHub Pages redeploys in about a minute.
To swap the resume, replace `Dhyey_Vyas_Resume.pdf` with a file of the same name.
