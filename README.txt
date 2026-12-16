# Jasiri Dada Initiatives — Website

This responsive site includes the homepage and twelve inner pages. Its Node.js server serves the project files and supports the existing `/pages/` and `/assets/` links without requiring folder moves or third-party packages.
Original illustrative SVG artwork is in `illustrations/`; selected approved community photographs are in `images/` and included in Vercel's static build. Add or publish photos only with informed consent, following the safeguarding guidance below.

## Run locally
1. Install Node.js if it is not already installed.
2. From this folder, run `npm start`.
3. Open `http://localhost:3000` in a browser.

To use a different local port, set the `PORT` environment variable before running `npm start`.

## Deploy to Vercel
Import this repository into Vercel with the project root as the Root Directory. `vercel.json` runs `node build.js` and publishes its `public/` output, including the stylesheet, script, logo, illustrations and all HTML pages. It maps clean page routes (such as `/contact`) and existing `/pages/` URLs to those published pages. Stylesheets and scripts use root-relative URLs.

## Visual identity
- Deep Burgundy: #70283E
- Dusty Rose: #933F59
- Warm Cream: #F5EDE5
- Charcoal: #343039
- Typography: DM Sans body text and Manrope headings, with system font fallbacks.

## Important institutional positioning
Jasiri Dada Initiatives is presented as a dedicated Program housed within Open Gate Foundation Kenya. It is not presented as a separately registered organisation.

## Before publishing
1. Insert OGF's verified contact details and approved safeguarding reporting channel.
2. Confirm the safeguarding policy, designated safeguarding lead and referral procedures.
3. Confirm current geographic coverage and which services are actually available.
4. Verify all factual claims, dates, names, statistics and institutional descriptions.
5. Add only approved photographs. Obtain freely given, informed and specific consent; do not identify children or expose participants.
6. Do not publish personal case histories or sensitive locations.
7. Review the site with OGF leadership and the designated safeguarding lead.

This is a static HTML site served locally by Node.js; no framework or dependency installation is required.
