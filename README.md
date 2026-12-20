# Diyafa, restaurant menu demo

A restaurant menu as a PWA (Vite, React, TypeScript, Tailwind). Guests scan a QR code, order from the table and
follow the order. The kitchen sees it live.

- `/`: on a computer, the guest's phone and the kitchen side by side. On a phone, the menu.
- `/menu?table=7`: the menu for one table
- `/cuisine`: the kitchen screen

There is no server: data stays in the browser, so the menu and the kitchen only sync on the same device.

Every push to `main` is deployed to GitHub Pages by `.github/workflows/deploy.yml`.

```bash
npm run dev       # http://localhost:4101
npm run build && npm run preview   # needed to test offline mode and installation
```
