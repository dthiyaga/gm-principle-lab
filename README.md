# GM Principle Lab

A static chess puzzle web app with 400 grandmaster-pattern prompts, board positions, answer feedback, and a saved mistake replay queue.

## GitHub Pages

This app is ready to deploy with GitHub Pages. The workflow in `.github/workflows/pages.yml` publishes the repository root, so no build step is needed.

After pushing to GitHub:

1. Open the repository on GitHub.
2. Go to `Settings` -> `Pages`.
3. Set `Source` to `GitHub Actions`.
4. Push to `main`; the Pages workflow will publish the site.

## Local Preview

Open `index.html` directly in a browser.

## Assets

Chess pieces are loaded from `assets/pieces-basic-svg`.
