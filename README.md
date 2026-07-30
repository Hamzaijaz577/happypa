# Happy Petals — React + Tailwind + Node.js

A professional flower & plant business website: React (Vite) + Tailwind CSS frontend,
Node.js (Express) backend for the contact form.

## Structure

```
happy-petals/
├── client/     # React + Vite + Tailwind frontend
└── server/     # Node.js + Express backend (contact form API)
```

## Run the backend

```bash
cd server
npm install
npm run dev        # starts on http://localhost:4000
```

Messages submitted through the contact form are saved to `server/data/messages.json`.
To send real emails instead of just saving to disk, add `nodemailer` and call it inside
`server/routes/contact.js` where the `TODO` comment is.

## Run the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev         # starts on http://localhost:5173
```

The Vite dev server proxies `/api/*` requests to `http://localhost:4000`, so the contact
form works immediately in development.

## Build for production

```bash
cd client
npm run build       # outputs static files to client/dist
```

Deploy `client/dist` to any static host (Netlify, Vercel, S3, etc.) and deploy `server/`
to any Node host (Render, Railway, a VPS, etc.). Update the frontend's API URL if the
backend is on a different domain than the one handling `/api` in production.

## Pages

This is now a full multi-page site (React Router), matching happypetals.co.uk:

- `/` — Home
- `/flower-designs` — Baskets, Bouquets, Buttonholes, Garlands, Table Arrangements,
  Ornamental Designs, Wreaths
- `/events` — Wedding Flowers, Corporate Events, Celebration Events
- `/workshops` — Flowers with Friends, Prebook Workshops, Flower Arranging Workshops,
  Wreath Making Workshops
- `/about` — Deepa Nagar's story

The "Get In Touch" form + address/contact details appear on every page (in
`src/components/ContactCTA.jsx`), just like the original site.

## What to customize

- **Add real photos**: every category card, hero, and the About photo currently uses a
  soft gradient placeholder `div` with a small label like `photo: bridal bouquet` in the
  corner — that label tells you what image to drop in. Put photos in `client/public/images/`
  and swap the placeholder `div` for an `<img src="/images/your-photo.jpg" className="w-full h-full object-cover" />`.
- **Content & copy**: each page lives in `client/src/pages/*.jsx` — edit text directly there.
- **Colors/fonts**: `client/tailwind.config.js` — the palette (deep plum/violet, blush pink,
  rose gold, ivory) is inspired by the Happy Petals logo, and fonts (Fraunces, Work Sans,
  Caveat) are defined there.
- **Contact form destination**: `server/routes/contact.js` — currently saves to a JSON
  file; wire up email (e.g. nodemailer) or a database as needed.
- **Logo**: if you have a logo file, add it to `client/public/` and swap the text logo in
  `client/src/components/Navbar.jsx` for an `<img>`.
