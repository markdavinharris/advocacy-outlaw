# Advocacy Outlaw Website

**URL:** advocacyoutlaw.com  
**Built with:** Next.js 15 + Tailwind CSS 3 + TypeScript

---

## Development

```bash
npm run dev
```

Visit http://localhost:3000

---

## Build

```bash
npm run build
```

Static export created in `out/` directory.

---

## Deploy to Vercel (Recommended)

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/advocacy-outlaw.git
git push -u origin main
```

2. Deploy on Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repo
   - Vercel auto-detects Next.js — just click Deploy
   - Once deployed, add custom domain: advocacyoutlaw.com
     - In Vercel project settings → Domains → Add advocacyoutlaw.com
     - Follow DNS instructions (add A record or CNAME to your domain registrar)

**Free tier includes:**
- Automatic deployments on git push
- SSL certificate
- CDN
- Preview deployments

---

## Deploy to Netlify (Alternative)

```bash
npm run build
```

1. Go to [netlify.com](https://netlify.com)
2. Drag `out/` folder to deploy
3. Add custom domain in Settings → Domain Management

---

## Manual Deploy (Static Host)

Build produces static HTML in `out/`:

```bash
npm run build
```

Upload `out/` contents to any static host:
- GitHub Pages
- AWS S3 + CloudFront
- Cloudflare Pages
- Hostinger file manager

---

## Customization

### Colors
Edit `tailwind.config.js`:
```js
colors: {
  outlaw: {
    red: '#8B0000',    // Brand red
    tan: '#D2B48C',    // Accent tan
    black: '#1a1a1a',  // Background
  },
}
```

### Content
Edit `app/page.tsx` to update:
- Hero text
- Description
- CTA button
- Newsletter form

### Add Pages
Create new files in `app/`:
- `app/about/page.tsx` → /about
- `app/contact/page.tsx` → /contact

---

## Next Steps

1. **Deploy to Vercel** (easiest)
2. **Point advocacyoutlaw.com DNS** to Vercel
3. **Enable newsletter** — integrate ConvertKit or Substack
4. **Add analytics** — Vercel Analytics or Google Analytics

---

**Built:** 2026-03-11  
**Framework:** Next.js 15 (static export mode)
