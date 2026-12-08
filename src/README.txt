ANGAQUA PUBLIC PORTAL — CLEAN CODE PACKAGE

Files:
1. src_App.jsx
   Known-good modular public App/router. Preserves:
   / 
   /about
   /our-water
   /products
   /sustainability
   /where-to-buy
   /contact

2. src_public-site.css
   Matching known-good public stylesheet.

3. src_home-hero-override.css
   Isolated Home hero enhancement using the ACTUAL public assets:
   /angaqua-home-dark.jpg
   /angaqua-home-light.jpg

IMPORTANT:
- Do NOT use /angaqua-hero-clean.png in the Public Portal.
- Do NOT use /water-hero.jpg.
- Do NOT change the Staff Portal.
- Do NOT change the backend.
- Keep the public assets in:
  public-portal/public/angaqua-home-dark.jpg
  public-portal/public/angaqua-home-light.jpg

INSTALL:
Copy src_App.jsx to:
  C:\Users\29886317\Pictures\ANGAQUA\public-portal\src\App.jsx

Copy src_public-site.css to:
  C:\Users\29886317\Pictures\ANGAQUA\public-portal\src\public-site.css

Then append/import the hero override in App.jsx or public-site.css. Easiest:
  add this line near the top of App.jsx:
  import './home-hero-override.css';

And copy src_home-hero-override.css to:
  C:\Users\29886317\Pictures\ANGAQUA\public-portal\src\home-hero-override.css

RUN:
cd C:\Users\29886317\Pictures\ANGAQUA\public-portal
npm run dev -- --port 5174
