# Deployment

Target: **https://github.com/mbuyiselon39/OWNWISE**

The project is a static site. Deployment means publishing the contents of
`dist/` to a host. No server, database or environment variables are required.

---

## Option A: GitHub Actions (recommended)

This repository already contains `.github/workflows/deploy.yml`, which type
checks, builds and publishes to GitHub Pages on every push to `main`.

### Step 1. Create the repository, if it does not exist

The repository must exist before anything can be pushed. If you see a 404 at
`https://github.com/mbuyiselon39/OWNWISE`, either it is private or it has not
been created.

On GitHub: **New repository** > name `OWNWISE` > choose Public or Private >
do **not** initialise with a README (this project already has one).

### Step 2. Push the source

From the project directory:

```bash
git init
git branch -M main
git add -A
git commit -m "OwnWise Academy library"
git remote add origin https://github.com/mbuyiselon39/OWNWISE.git
git push -u origin main
```

Or with a token, non-interactively:

```bash
GITHUB_TOKEN=ghp_your_token bash scripts/deploy.sh
```

A classic token needs the `repo` scope. A fine-grained token needs
**Contents: read and write** on this repository, plus **Pages: read and write**
to configure the Pages source automatically.

### Step 3. Enable Pages

In the repository: **Settings > Pages > Build and deployment > Source**.
Choose **GitHub Actions**. This is a one-time step.

If you approve the optional API call in `scripts/deploy.sh`, it sets this for
you.

### Step 4. Wait for the first deployment

Open **Actions** and watch the `Deploy to GitHub Pages` run. It takes roughly
two to four minutes. The live address is:

```
https://mbuyiselon39.github.io/OWNWISE/
```

### Step 5. Verify

- The homepage loads with the library hero image.
- Navigate to `#/library/`, `#/downloads/` and a lesson such as
  `#/library/foundations/what-is-money/`.
- Download a study pack and confirm the file arrives.
- Confirm images appear. They use relative paths, so they work under the
  `/OWNWISE/` subpath without any Vite base configuration.

---

## Option B: manual deployment without Actions

Build locally and push the output to a `gh-pages` branch:

```bash
npm install
npx tsc --noEmit
npm run build
touch dist/.nojekyll

cd dist
git init
git branch -M gh-pages
git add -A
git commit -m "Deploy"
git remote add origin https://github.com/mbuyiselon39/OWNWISE.git
git push -f origin gh-pages
```

Then set **Settings > Pages > Source** to **Deploy from a branch**, branch
`gh-pages`, folder `/ (root)`.

---

## Why no base path is needed

Most Vite projects fail on a GitHub Pages project site because assets are
referenced as `/assets/...`, which resolves to the domain root rather than the
repository folder. This build avoids that in two ways:

1. `vite-plugin-singlefile` inlines the JavaScript and CSS into `index.html`,
   so there are no root-relative script or style URLs.
2. Every image goes through `asset()` in `src/lib/assets.ts`, which returns a
   relative path. Canonical and Open Graph URLs use `siteRoot()`, which detects
   a `github.io` host and includes the repository segment automatically.

The result works at `https://user.github.io/OWNWISE/` and at a custom domain
without a rebuild.

---

## Option C: custom domain later

1. In **Settings > Pages > Custom domain**, enter the domain.
2. At your DNS provider, add a `CNAME` record for `www` pointing to
   `mbuyiselon39.github.io`, and the four GitHub Pages `A` records for the apex
   domain.
3. Create `public/CNAME` containing the bare domain, for example:

   ```
   ownwise.og365capital.co.za
   ```

4. Rebuild and redeploy. GitHub provisions TLS automatically.
5. Update the `Sitemap:` line in `public/robots.txt` and the `<loc>` entries in
   `public/sitemap.xml` if you want them to use the custom domain, then resubmit
   the sitemap in Google Search Console.

Until a custom domain is attached, canonical URLs resolve to the live GitHub
Pages address. They do not point at a domain that does not yet serve the site.

---

## Option D: other static hosts

The `dist/` directory is portable.

| Host | How |
|---|---|
| Netlify | Build command `npm run build`, publish directory `dist`. `docs/redirects/_redirects` can be copied to `public/` if you use path routing. |
| Vercel | Framework preset Vite, output `dist`. `docs/redirects/vercel.json` documents the redirect table. |
| Cloudflare Pages | Build command `npm run build`, output `dist`. |
| Nginx or Apache | Copy `dist/` to the web root. Redirect templates are in `docs/redirects/`. |

---

## What cannot be done from this environment

This build environment has network access but no GitHub credentials, and the
repository returned **HTTP 404**, which means it is private or not yet created.
For that reason:

- The source has been prepared, type checked and built.
- The deployment workflow, script, `.gitignore`, `.nojekyll` and documentation
  are included.
- Nothing has been pushed to your account.

To complete the deployment, run one of the commands above from your machine, or
provide a token in your own environment. Never paste a token into a chat, a
commit, an issue or a public file.

---

## Post-deployment checklist

- [ ] Homepage loads and the hero image appears
- [ ] A lesson page loads directly from a pasted URL
- [ ] `/downloads/` produces a file
- [ ] Print preview of a lesson hides the header and footer
- [ ] `robots.txt` and `sitemap.xml` are reachable
- [ ] Pages source is set to GitHub Actions
- [ ] Custom domain, if used, shows a valid certificate
- [ ] Google Search Console property created, sitemap submitted
