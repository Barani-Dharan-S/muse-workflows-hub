# Muse Workflows Hub

One URL for everything Barani builds with Muse (luffy): GitHub workflows,
repos and live apps. Dark theme, search, category filter, link-type filter,
and add-your-own links.

## Included

| Project | Category | Links |
|---|---|---|
| Java Job Alert — Semi-Auto Apply | Job Search | Repo (private), Actions |
| Resume Tailor | Job Search | Live, Repo, Actions |
| Unified Memory | AI / Memory | Live, Health, Repo (private), Actions |
| Job-Hunt HQ | Job Search | Repo, Actions |
| Expense HQ | Money | Repo, Actions |
| Backend Engineering Lab | Study | Repo, Actions |
| Backend Interview Hub | Study | Repo, Actions |
| Portfolio | Portfolio | Repo, Actions |
| GitHub Profile | Portfolio | Live profile, Repo |

Live URLs for Job-Hunt HQ / Expense HQ / labs are intentionally not guessed —
add them once a deployment URL is verified.

## Run locally

```bash
cd ~/workspace/muse-workflows-hub
python3 -m http.server 8000
# open http://localhost:8000
```

Or just open `index.html` in a browser (no build step, no dependencies).

## Add a future build

Two ways:

1. **Quick, this browser only:** "+ Add link" in the UI. Stored in
   `localStorage` (`muse_workflows_hub_custom_links_v1`); export/import as JSON
   from the same panel.
2. **Permanent for everyone:** add an entry to `DEFAULT_PROJECTS` in `app.js`
   (`name`, `icon`, `category`, `description`, `status`, `links` with any of
   `live` / `health` / `repo` / `actions`), then redeploy.

## Deploy (when approved — not pushed yet)

Same pattern as Resume Tailor: public GitHub repo + GitHub Pages via Actions
(`actions/configure-pages`, `upload-pages-artifact` with path `.`,
`deploy-pages`), giving one stable URL like
`https://barani-dharan-s.github.io/muse-workflows-hub/`.
Workflow files must be created via the GitHub web UI (the Muse GitHub App
lacks workflow permission).

## Safety

- No secrets, API keys or tokens in this page — Unified Memory's key stays in
  Render Environment; private repos still need GitHub sign-in.
- Custom links are HTML-escaped and restricted to `http(s)` URLs.
