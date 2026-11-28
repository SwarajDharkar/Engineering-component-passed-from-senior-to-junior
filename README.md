# Relay — Engineering Component Exchange

A responsive, single-page campus marketplace concept for seniors to pass engineering components, tools, books, devices and project parts to juniors.

## Files
- `index.html` — complete website (HTML, CSS and JavaScript in one file).

## Run locally
Open `index.html` in a browser.

## Deploy permanently with GitHub + Vercel
1. Extract the ZIP file on your computer.
2. Create a new GitHub repository, for example `relay-engineering-marketplace`.
3. Upload **index.html** to the repository root (not inside another nested folder). You can also upload this `README.md`.
4. Open Vercel and sign in with GitHub.
5. Choose **Add New → Project**, import the repository.
6. Framework Preset: **Other**. Build Command: leave blank. Output Directory: leave blank (or `.` if Vercel asks).
7. Click **Deploy**. Vercel will provide a public URL.
8. Whenever you update `index.html` and push it to GitHub, Vercel automatically redeploys the site.

## Important demo limitation
This version is a front-end prototype. New listings are stored in the visitor's own browser using `localStorage`; they are not shared between different users or devices. The sample listings are demonstration content. For a real campus-wide marketplace, add a backend/database (for example Supabase or Firebase), authentication, moderation, and a proper contact/transaction flow. Do not collect sensitive personal information in this demo.
