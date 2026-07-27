# Ajala Emmanuel Olushola — Portfolio (Next.js)

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy
Push this folder to a GitHub repo, then import it on vercel.com (same flow you already use for your other projects) — no config needed, it's a standard Next.js 14 app.

## Notes
- Project previews use a scaled-down `<iframe>` of each live site. If any of them (e.g. FroshAI or FixNaija) set a `X-Frame-Options` or CSP header that blocks framing, that one preview box will show blank — the card link itself still works fine. If that happens, swap the iframe for a static screenshot instead (drop an image in `/public` and use `<img>` in place of the iframe in `app/page.tsx`).
- Résumé lives at `/public/Ajala_Emmanuel_Resume.pdf`, linked from the hero button.
- Colors, type, and spacing are all in `tailwind.config.ts` and `app/globals.css` if you want to adjust the palette or scale further.
