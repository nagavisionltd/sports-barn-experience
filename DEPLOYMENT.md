# Sports Barn — deployment notes

## Stack
- React 19 + TypeScript + Vite static frontend
- GSAP / ScrollTrigger for restrained motion
- PHP 8+ API and MySQL/MariaDB CMS for cPanel
- ROLLER remains the booking, availability and payment system
- No WordPress, Supabase or Cloudflare dependency

## Local development
Use Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
npm run build
npm run preview
```

The production frontend is generated in `dist/`. The PHP API in `public/api/` is copied into `dist/api/` by Vite.

## 123-reg cPanel deployment
1. Confirm the hosting package supports PHP 8.1+, MySQL/MariaDB, HTTPS and PHP file uploads.
2. Create a MySQL database and a dedicated database user in cPanel. Grant that user privileges on the new database only.
3. Import `server/schema.sql` into the database using phpMyAdmin.
4. Copy `server/config.example.php` to `sportsbarn-config.php` one directory above `public_html`. Set the database host, database name, database user and password. Set `upload_dir` to the absolute path to `public_html/uploads`.
5. Build locally with `npm run build`. Upload the **contents** of `dist/` into `public_html/`, including hidden `.htaccess` files and the `api/` directory.
6. Ensure `public_html/uploads/` exists and is writable by PHP. The supplied uploads `.htaccess` blocks script execution in that directory.
7. Generate the first admin account from a trusted local PHP CLI environment: `php server/create-admin.php YOUR_USERNAME`. Copy the generated SQL into phpMyAdmin, then store the temporary password securely in a password manager. Do not upload or leave the helper script on the public website.
8. Enable HTTPS in cPanel and test `/api/index.php?action=session`, `/api/index.php?action=bootstrap`, admin login, content saves and image uploads.
9. Check direct page refreshes, mobile navigation, booking links, forms and image loading on the staging domain before changing DNS or the live site. Keep the current website untouched until the new build has been signed off.

## CMS configuration and security
- The PHP API expects `sportsbarn-config.php` outside `public_html`; never put production database credentials in the repository or public folder.
- The API uses PDO prepared statements, password hashing/verification, secure session cookies, CSRF tokens, upload size/type checks and random upload filenames.
- Accepted gallery formats: JPEG, PNG and WebP; maximum 8 MB per image.
- Admin is available at `/admin/`. The editor currently stores the campaign, featured activities, page content and site settings as JSON in MySQL. Gallery uploads are stored in the gallery table.
- Back up the database and uploads folder before any major content update.

## Booking and content notes
- Booking links must point to the verified ROLLER destination. ROLLER remains the source of truth for live availability, checkout and payments.
- Longhorn Lanes and Padbol Club must remain labelled as coming soon until the client confirms launch.
- The live Sports Barn Parties page currently lists Ultimate as POA (from 10 children), Champions as POA and Elite as N/A. Package descriptions and the ROLLER product destinations are retained, but do not publish a guessed price. Confirm current package pricing and Ultimate capacity with the client immediately before launch.
- Do not publish event dates until supplied and confirmed by the Sports Barn team.
- Current public imagery is referenced from the existing Sports Barn WordPress media library. For production, copy approved originals into the new site's own `public/uploads` folder so the new site is not dependent on the old WordPress host.

## Go-live checklist
- [ ] Client approves design, copy, photography and package details
- [ ] Official Sports Barn logo asset supplied and integrated
- [ ] Approved venue/activity photos copied into the new site's own uploads folder
- [ ] Reconcile the remaining product-specific ROLLER URLs from the earlier content migration; this repo currently wires 10 verified product-specific destinations plus the general booking page
- [ ] All venue and activity pages reviewed against the live source
- [ ] CMS database and first admin account configured
- [ ] Privacy notice, cookie requirements and form handling approved
- [ ] Mobile, keyboard, reduced-motion and accessibility checks completed
- [ ] Production build and PHP API tested on the actual 123-reg account
- [ ] Backup taken and deployment approved
