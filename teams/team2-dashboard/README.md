# Team 2 — Dashboard

**Branch name:** `feature/dashboard`
**Owns:** everything inside `teams/team2-dashboard/`

## Your task
Build a small dashboard summary (a few stat boxes or a mini chart, even
static/fake numbers are fine). Render it into the `#slot-dashboard`
element using `mountCard(...)` from `shared/app.js` — see
`dashboard.js` for the starting pattern.

## Rules
- Only edit files inside this folder (`teams/team2-dashboard/`).
- Don't edit `index.html`, `shared/base.css`, or `shared/app.js`.
- Add any extra files you need (CSS, images, more JS) inside this folder.
- If you add a CSS file, link it from `index.html`'s `<head>` — flag
  this in your Pull Request description since it's the one shared file
  you'll be touching, so the group can review it together before merging.

## To run locally
Open `index.html` at the project root in your browser, or serve the
whole project folder with:
```
python3 -m http.server 8000
```
then visit `http://localhost:8000`.
