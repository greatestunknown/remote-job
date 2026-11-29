# ALL DAY

A simple landing page for job seekers interested in remote work in the USA and Canada. The site is static: no packages, build step, server-side environment variables, or database are required.

## Run locally

Open `remote job.code-workspace` in VS Code to work in this project separately.

Open `index.html` in a browser, or serve this folder with Python:

```powershell
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Configure WhatsApp

In `script.js`, set `whatsappNumber` to the complete international number as digits only (for example, `15551234567`). Use the actual number registered with WhatsApp, without `+`, spaces, or punctuation. The number is public in the browser, so do not put credentials or other secrets in this file. Until a valid-looking number is configured, the contact panel displays a coming-soon message instead of a link. Confirm that the number is correct and can receive messages before publishing.

## GitHub and hosting

The GitHub Actions workflow checks JavaScript syntax on pushes and pull requests. The static files can be hosted by any static hosting provider; upload the project root or connect this repository. A private GitHub repository is not itself a public website, and GitHub Pages availability depends on the account and plan.
