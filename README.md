# Spinr: setup

Pages: `index.html` (menu), `ride.html` (live ride), `analyzer.html` (ride analyzer).
Rides, routes, FTP and weight are stored in your Supabase database, not in the browser.
(Only the login session token stays in the browser, which is how staying signed in works.)

## 1. Create the database (Supabase, free)
1. Create a project at supabase.com.
2. SQL Editor > New query > paste the contents of `schema.sql` > Run.
3. Authentication > Providers > Email: to skip confirmation emails while testing, turn off "Confirm email".
4. Project Settings > API: copy the Project URL and the anon public key into `config.js`.
   Never use the service_role key in this app.

## 2. Deploy to Vercel
Option A (command line): install Node.js, then in this folder run
    npm i -g vercel
    vercel
    vercel --prod
Choose "Other" if asked for a framework, and leave the build command empty.

Option B (GitHub): push this folder to a GitHub repository, then in Vercel choose Add New > Project, import it, and deploy.

## 3. Use it
Open your .vercel.app link in Chrome on your Mac, create an account, and ride.
Sign in with the same account on your iPad and phone to review rides in the Analyzer.
Bluetooth trainer control needs Chrome on Mac, Windows, Chromebook or Android (not iPhone or iPad).
