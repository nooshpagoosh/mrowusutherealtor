# Philip Owusu Realty

Site for Philip Owusu, Realtor (Northern Virginia). React + Vite, hosted on Vercel,
listings and leads in Supabase.

Live: https://philip-owusu-realty.vercel.app
Dashboard: /admin

## Running it locally

```
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and fill in the Supabase keys if you want real data.
Without them the site shows the sample listings in `src/data/listings.js`.

## Database

`supabase/schema.sql` creates the listings + leads tables, the photo bucket and the
access rules. Public signups are off, so dashboard logins get added in Supabase
under Authentication > Users.

## Layout

- `src/pages` - one file per page
- `src/components` - header, footer, cards
- `src/admin` - the dashboard (listings, leads)
- `src/styles/tokens.css` - colors, fonts, spacing
