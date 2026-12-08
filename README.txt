ANGAQUA CSS RESTORATION PATCH

This patch restores the complete ANGAQUA public-site stylesheet, including
page layouts, two-column sections, contact form grid, inner-page hero sections,
footer columns, and responsive/mobile rules.

INSTALLATION
1. Extract this ZIP directly into:
   C:\Users\29886317\Pictures\ANGAQUA\public-portal
2. Open PowerShell in that folder.
3. Run:
   powershell -ExecutionPolicy Bypass -File .\install-angaqua-css-restore.ps1
4. Run:
   npm run build
5. If the build succeeds, run:
   npm run dev
6. Refresh the browser with Ctrl+F5.

The installer backs up the existing src\public-site-custom.css before replacing it.
It does not replace React page components, API code, image files, or navigation.
