# Philip Owusu Realty

A React + Vite website for Philip Owusu, Realtor (Northern Virginia). Built to be
developed in VS Code and connected to GitHub, with hosting on Vercel or Netlify.

## Design system

- **Colors:** deep navy `#0F1B2D`, gold accent `#C9A464`, cream background `#F7F5F1`,
  charcoal text `#1C1C1A`. All defined as CSS variables in `src/styles/tokens.css`.
- **Type:** Playfair Display (headlines) + Inter (body), loaded from Google Fonts in `index.html`.
- **Layout:** Home page is fully designed. Every other page in the sitemap is
  routed and renders a placeholder so the whole site is clickable end to end.

## Getting started (VS Code)

1. Open this folder in VS Code.
2. Install dependencies:
   ```
   npm install
   ```
3. Run the dev server:
   ```
   npm run dev
   ```
   This opens the site locally at `http://localhost:5173` with hot reload — save any
   file and the browser updates instantly.
4. Build for production when you're ready to deploy:
   ```
   npm run build
   ```

## Connecting to GitHub

From this folder:
```
git init
git add .
git commit -m "Initial site scaffold"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```
Then in VS Code you can use the built-in Source Control panel (left sidebar) for
future commits instead of the command line, if you prefer.

## Deploying

Once it's on GitHub, both **Vercel** and **Netlify** can deploy it for free by
connecting the repo directly — no config needed, they auto-detect Vite. Every
push to `main` will auto-deploy. That's how you'd get your real URL.

## Project structure

```
src/
  components/     Header, Footer, ListingCard, PagePlaceholder
  pages/          One file per site page (Home, Buy, Sell, Properties, etc.)
  styles/         tokens.css — all colors, type, spacing, shared classes
```

## Roadmap

- **Phase 1 (done):** project foundation, design system, Home page
- **Phase 2 (next):** Buy, Properties/Search, Property Detail, Sell, Contact, Book a Consultation
- **Phase 3:** Luxury, Home Valuation, Marketing, Neighborhoods, Community Page, New Construction, About, Client Stories

## Notes on placeholder images

All photos currently pull from `picsum.photos` (a free placeholder image service)
so the site looks complete immediately. Swap these `src` URLs for real listing
photos and Philip's headshot as they're ready — search for `picsum.photos` across
`src/pages` to find every instance.
