# Sports Barn Experience

Build a complete, polished, production-ready first version of the new Sports Barn website. This is a fresh project in Curtis' Lovable workspace, NOT the "NagaVision Apps + Websites" workspace. Follow the recent Let’s Play standard: visual-first, banner-led, polished React/TypeScript, premium but energetic editorial design, responsive mobile-first layouts, purposeful GSAP motion/ScrollTrigger, strong imagery, excellent UX, real multi-page navigation and complete working interactions. Do not create a generic template or bento-grid-heavy SaaS site.

BRAND / APPROVED DESIGN DIRECTION
- Match the approved Sports Barn mockups exactly in overall composition and visual language: white header, Sports Barn navy blue + orange + white palette, bold confident typography, large cinematic sports photography, clear overlay CTAs, six category navigation, image-led sections, clean cards and generous spacing.
- The approved homepage design: clean white header with logo left, category navigation COMMUNITY / LEARN / PLAY / HIRE / LIVE / PARTY and Book Now CTA; cinematic sports hero with strong overlay, headline "SPORT. PLAY. BELONG."; six image-led category tiles; community feature section titled "A PLACE FOR EVERYONE"; clear booking CTAs; strong footer.
- Approved category follow-through design: category hero with strong image/colour treatment and large title (e.g. PLAY), useful intro and activity detail, popular activity cards, prominent next-step booking CTA. Repeat this design system across all six category pages.
- Use navy/orange/white, not neon green, not generic black/grey. Exact brand hex values should be extracted from current site/logo assets if possible; otherwise choose a tasteful close match and keep tokens centralised for adjustment.
- Use genuine Sports Barn logo and images from the existing site wherever possible. Avoid fabricated logos, generic placeholders and unrelated stock imagery. Existing site's own media assets are preferred; if some assets cannot be retrieved, use context-appropriate sports photography and make assets easy to replace. Don't invent specific facility features.
- Motion should feel premium and physical: GSAP slide/push reveals, image crops, staggered cards, subtle parallax, smooth navigation; avoid fade-only animations and avoid over-animation. Respect prefers-reduced-motion. Mobile must be excellent, no overlaps, no horizontal scroll.

CONTENT / EXISTING SITE MIGRATION
Use the current live website https://www.sports-barn.co.uk/ as the content source. Migrate and reorganise all meaningful existing public content into the new site; do not simply create a homepage concept. Preserve factual details, package prices, contact details, memberships, descriptions, FAQs, venue information, calls to action and booking destinations. Do not invent facts or prices. Where a detail is unclear, retain cautious existing wording or flag it in an admin/content note rather than making something up.
Current known business details: Sports Barn, Watton Farm, Tiverton EX16 7AN; phone 07824 514 818; email contact@sports-barn.co.uk. Positioning: "Mid Devon's home of sport, play, community and events." The site describes four destinations: The Big Barn, The Community Sports Barn, The Event Field and Longhorn Lanes (Longhorn Lanes marked coming soon / planned; preserve that status and do not imply open).
Existing site navigation/content includes:
- The Sports Barn / The Big Barn: flagship indoor attraction with 25+ games and activities, parties, celebrations, community events and private hire.
- The Community Sports Barn: fully astro-turfed indoor space for training, coaching, group sessions, clubs, teams, schools, football, cricket, hockey, archery; social pickleball and weekend Nerf parties.
- The Event Field: outdoor seasonal events, pop-ups, inflatable sports park, World Cup Fan Park and team-building experiences.
- Longhorn Lanes: planned outdoor social destination with game lanes, food and drink, pickleball, Padbol; mark coming soon.
- Activities and pages: Events; Darts Academy; Pickleball Club; Padbol Club (coming soon); The Big Barn hire; Pickleball Courts; Enclosed Pitches; Sports Barn Parties; Team Days; Star Command Nerf Experience; Barn Club; Membership.
- Pickleball Club content: beginner sessions, social play, club sessions, private court hire; membership £14.99/month or £160 annually; includes club member package, 20% off court hire, free weekly social session, member pricing for tournaments, league eligibility, monthly guest pass, café discount; pay-as-you-play available. Preserve exact benefits and prices.
- Sports Barn Parties content: packages from £449 (Ultimate, up to 30 children, 90 mins, hosts, football/dodgeball/basketball/team games, music, birthday medal, party area); Champions from £699 (up to 40, coaches, inflatable speed cage, multi-sport competition arena, team challenges/leaderboards, live scoring, trophy, medals, music); Elite from £999 (up to 50, exclusive barn hire, coaches, freestyle football performance, speed cage, competition zones, walkout music, leaderboards, trophy presentation, MVP award, podium); upgrades include speed cage, freestyler, trophy/medal, photography, DJ, slush, food/pizza, extra sports challenges, certificates, extra zones. Keep these prices and terms exact.
- Star Command Nerf: 90-minute hosted party, up to 10 children, from £249; full Nerf experience plus Sports Barn access; optional extras subject to availability.
- Team Days: corporate away days, team celebrations, leadership sessions; indoor Big Barn meeting/briefing, social/lounges, catering, all-weather; outdoor Event Field, countryside setting, inflatable challenges, competitions, flexible setup; enquiry-led.
- Event Field: seasonal event calendar and pop-ups; events can include inflatable sports park, World Cup Fan Park, pop-up events; event dates must not be fabricated.
- Barn Club: free rewards programme for clubs and schools; registration, share code, visits, earn rewards; benefits include free tickets/sessions, team parties, venue hire, coaching, prizes, raffles, special events; no cost; no extra charge to parents; participating venues include The Sports Barn, Community Sports Barn, Longhorn Lanes and Event Field.
- Membership and all other pages should be reviewed and included.
- Existing site contact and CTAs must be preserved.

NAVIGATION / INFORMATION ARCHITECTURE
Use six top-level customer journey categories: COMMUNITY, LEARN, PLAY, HIRE, LIVE, PARTY. These are the primary navigation and category pages, not necessarily the only destinations.
Map all existing products/activities to the right categories, allowing cross-links where sensible. Make each category page genuinely useful with specific activity cards and next steps. Also include dedicated pages for the four venue destinations (The Big Barn / Sports Barn, Community Sports Barn, Event Field, Longhorn Lanes) and relevant programme pages.
"Choose a venue" should appear as a useful homepage section after the main category discovery or further down the page, with image cards linking to dedicated venue pages. Do not make it the primary hero or a confusing duplicate of the six categories. On activity/category follow-through pages, include venue choices where that helps users decide where an activity takes place.
Include pages/sections for: Home, six category landing pages, four venue pages, Pickleball Club, Darts Academy, Padbol Club (coming soon), Sports Barn Parties, Star Command Nerf, Team Days, Event Field events, Barn Club, Membership, Contact/FAQs. Consolidate duplicates where appropriate but ensure all meaningful source content is represented.

BOOKING / FUNCTIONALITY
- ROLLER remains the source of truth for bookings, availability, pricing and payments. Do not build a new booking engine, checkout or availability calendar.
- Inspect the current site and reuse exact existing ROLLER booking URLs where available. Every Book Now CTA should lead to the correct current booking destination; do not invent URLs. If a booking URL cannot be verified, link to a clear enquiry/contact action and flag it for later configuration.
- Keep phone/email contact links functional. Forms should validate, provide clear success/error states, and route to contact email or an appropriate configured endpoint without pretending to send if no backend exists.
- Build "Choose a venue" as a clear discovery component, not a fake booking selector.

CUSTOM CMS / ADMIN
Build a lightweight custom admin/CMS in the same project, designed to be hosted on 123-reg cPanel. No Supabase, Cloudflare, WordPress dependency or third-party backend. However, the frontend must remain deployable as a static React build and the CMS must be implemented as a separate PHP + MySQL layer/API suitable for cPanel. Create the PHP API, MySQL schema/migrations or install SQL, secure admin login/session handling, password hashing, CSRF protection, input validation, upload validation and safe image handling. Admin should manage: homepage seasonal campaign banner (eyebrow, title, body, image, CTA label/link, active toggle); gallery images; featured activities; events; and editable page content for category/venue/activities. Provide a clean admin dashboard UI in React and a clear /admin route, but do not fake persistence in localStorage. If PHP/MySQL integration cannot run in Lovable preview, create the full backend source, SQL setup instructions, environment/config example and frontend API adapter with graceful demo/read-only preview. Never expose secrets or default production credentials. Do not connect Supabase or any Lovable Cloud backend.

TECHNICAL / QUALITY
- React + TypeScript + Vite-compatible static build, Tailwind/shadcn where useful; GSAP and ScrollTrigger for motion.
- React Router or equivalent working routes with direct-link support and 404.
- SEO metadata per page, semantic headings, alt text, Open Graph basics, sitemap/robots placeholders, good performance and accessibility.
- Ensure responsive nav/mobile menu, keyboard-accessible controls, visible focus, reduced-motion support.
- Keep design tokens and content data centralised; avoid duplicated hardcoded content.
- Add a README with deployment steps for 123-reg cPanel: build static frontend, upload dist contents to public_html, configure .htaccess SPA fallback, create MySQL DB/user, import SQL, upload PHP API directory, edit config outside public web root where possible, enable HTTPS, create admin user securely, test uploads and forms. Include note to confirm PHP version, MySQL/MariaDB, storage and PHP upload limits with 123-reg before go-live.
- Do not claim the site is live on sports-barn.co.uk. This is a staging build until reviewed and manually deployed.
- Do not overwrite or change the existing live website.
Start by building the full site structure and homepage to the approved visual design, then populate all category, venue and programme pages with the existing site content. Make the result feel like a finished website, not a wireframe.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3be1e953-4add-41e1-8325-329ea5f46ec2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
