# RRedza — Developer Portfolio

A responsive, single-page developer portfolio with English/Turkish language switching and live public GitHub profile stats.

## Features
- Dark, responsive design
- Turkish / English language toggle (choice saved in local storage)
- About, Projects, Skills, GitHub, Contact and Social sections
- Public GitHub profile stats loaded from the GitHub REST API
- No build tools or framework required

## Run locally
Open `index.html` in a browser, or use a local development server such as VS Code Live Server.

## Publish with GitHub Pages
1. Create a repository named **RRedza.github.io** under your GitHub account.
2. Upload the contents of this folder to the repository root (not the containing folder).
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Your site will be available at `https://rredza.github.io` after GitHub Pages finishes deploying.

## Add a project
Edit the Projects section in `index.html`. Duplicate the existing `.project-card` structure, update the title, description, technologies and repository URL. Add translations for any new text in both language objects in `script.js`.

## Customize skills
Edit the skill rows in `index.html`. The visual bar width is controlled by the `--level` value on each skill's `<i>` element. These are presentation indicators, not objective skill ratings.

## Notes
- GitHub statistics require an internet connection and may be rate-limited by GitHub's public API.
- Replace the CleanCore GitHub link with its exact repository URL once the repository is public.
- The email contact link opens the visitor's default email application.
