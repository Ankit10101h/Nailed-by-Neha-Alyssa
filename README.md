# Nailed by Neha Alyssa

Responsive nail and makeup showcase website built with plain HTML, CSS, and JavaScript. No build step or package installation is needed.

## Project files

- `index.html` — page content and category cards
- `styles.css` — layout, colors, responsive design, and animations
- `script.js` — category galleries, price sections, mobile navigation, and WhatsApp order links
- `images/` — photos used by the website
- `videos/customer-review.mp4` — review video shown at the end of the review section

The page includes a featured 10/10 photo review and a form for visitor reviews with optional photo uploads. Uploaded review photos are compressed in the browser before saving. Submitted reviews save in that visitor's browser using local storage; reviews are not shared between visitors. A shared public review list needs a database or backend service.

## Preview in VS Code

1. Open this folder in VS Code.
2. Open `index.html` in a browser, or install/use **Live Server** and click **Go Live**.

The Google Fonts link needs an internet connection. The site otherwise runs locally with no dependencies.

## Publish to GitHub

Create an empty repository on GitHub, then open a terminal in this project folder and run:

```bash
git init
git add .
git commit -m "Add Nailed by Neha Alyssa website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the example remote URL with the URL of your GitHub repository. The WhatsApp number, Instagram link, categories, and design prices are in `index.html` and `script.js` if you need to update them later.



