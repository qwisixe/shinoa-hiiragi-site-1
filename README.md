# Shinoa Hiiragi — Fan Site

This repository contains a small bilingual (EN/RU) static fan-site for the character Shinoa Hiiragi. The site is intentionally free of copyrighted manga text or non-licensed images; placeholders are used for artwork.

Structure
- index.html — main page (EN/RU)
- styles.css — theme and layout
- scripts.js — language switch, navigation, lightbox
- assets/ — image placeholders
- .github/workflows/deploy.yml — GitHub Actions workflow to deploy to gh-pages (placed in feature/shinoa-site)

How to replace placeholders
- Put your images into `assets/` with the same filenames, or update `index.html` to point to your files.
- Make sure you have rights to any images you add.

Publishing
- This repository includes a workflow that deploys from branch `feature/shinoa-site` to `gh-pages` branch automatically when you push.

License
- Code and site template: MIT. Replace content with your own when needed.
