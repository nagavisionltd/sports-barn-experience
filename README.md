# Sports Barn Experience

A new visual-first website for Sports Barn, built for static deployment on standard 123-reg cPanel hosting with a separate PHP + MySQL content API.

## Brand
- Navy: `#08124F`
- Orange: `#EC821C`
- White / warm neutral supporting palette
- Primary promise: **SPORT. PLAY. BELONG.**
- Six customer journeys: COMMUNITY / LEARN / PLAY / HIRE / LIVE / PARTY

## Architecture
- React + TypeScript + Vite
- GSAP + ScrollTrigger
- PHP API in `public/api/`
- MySQL schema and secure setup helpers in `server/`
- cPanel rewrite rules in `public/.htaccess`
- ROLLER remains the booking engine; no replacement checkout or availability system.

## Routes
Homepage, six category journeys, venue pages, Pickleball Club, Darts Academy, Padbol Club, Enclosed Pitches, Sports Barn Parties, Star Command Nerf, Team Days, Barn Club, Membership, Events, Coaching & Development, Contact and Admin.

## Development
```bash
npm install
npm run dev
npm run build
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the full 123-reg setup process.

## Staging only
This repository is a staging build. It does not replace or modify the current live website. Do not point the production domain at this build until the client has reviewed and approved it.
