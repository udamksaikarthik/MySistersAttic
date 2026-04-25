# My Sister's Attic — Website

A clean, mobile-responsive single-page website built for **My Sister's Attic Prom & Bridal**, South Shields. Built using HTML5, CSS3, and vanilla JavaScript — no frameworks, no build step.

---

## 📁 What's in here

- `index.html` — The entire website (HTML + CSS + JS in one file). Just open it in a browser to view.

---

## ✨ Features

- Fully mobile responsive (looks good from 320px → 4K)
- Smooth scroll, fade-in reveal animations
- Hover + click states on cards
- Mobile hamburger menu
- Working booking form (currently shows a confirmation; needs backend wiring — see below)
- Real business info pulled from their Facebook page (address, phone, email, hours)
- All images from Unsplash (free for commercial use)

---

## 🚀 Free hosting + custom domain — your options

Since this is a static HTML file, you have **excellent free options**. Here are the best three for your situation, ranked:

### Option 1: **Netlify** (recommended — easiest)
- ✅ 100% free for this use case
- ✅ Free SSL (HTTPS) automatically
- ✅ Custom domain support
- ✅ Drag-and-drop deploy in 30 seconds

**Steps:**
1. Go to [netlify.com](https://netlify.com), sign up (free).
2. Drag the folder containing `index.html` onto the dashboard.
3. You'll instantly get a URL like `mysistersattic-bridal.netlify.app`.
4. Buy a domain (see below) → in Netlify go to **Domain settings → Add custom domain** → follow the DNS instructions.

### Option 2: **Vercel**
- Same free tier and feel as Netlify, slightly more dev-focused.
- Connect a GitHub repo and it auto-deploys on every push.

### Option 3: **GitHub Pages**
- Free, but slightly more setup.
- Push the file to a public GitHub repo, enable Pages in Settings.
- Custom domain works but requires manual DNS setup.
- **Best if you want version control + a free permanent URL.**

---

## 🌐 Getting a custom domain (cheap, not free)

Truly free custom domains (like `.tk`, `.ml`) look unprofessional and are not worth using for a client pitch. For a real business, you want a real domain. Cheapest reliable options:

| Registrar | Approx. cost | Notes |
|---|---|---|
| **Namecheap** | £6–10/yr for `.co.uk` | Most reliable, good UI |
| **Cloudflare Registrar** | At-cost pricing (~£8/yr for `.com`) | Cheapest, no markup |
| **Porkbun** | £5–9/yr | Often cheapest for `.com` |

**Recommended for this client:** `mysistersattic.co.uk` (~£6/yr) — sounds local, professional, and matches their UK location.

> 💡 **Pitch tip:** You could offer to register the domain on their behalf as part of the package, then transfer ownership to them once paid. It's a small but valuable part of the offer.

---

## 🛠 What's NOT yet wired up (be transparent with the client)

The booking form shows a "Thank you" message but doesn't actually send anything yet. You have a few easy options:

1. **Formspree** (free tier — 50 submissions/month) — paste a URL into the form's `action` and you're done. Easiest.
2. **Netlify Forms** — if hosting on Netlify, just add `netlify` attribute to the `<form>` tag. Free up to 100/mo.
3. **EmailJS** — sends form submissions straight to their inbox via JS.
4. **Custom backend** — overkill for now.

Recommendation: **Netlify Forms** if hosting on Netlify (zero config), otherwise Formspree.

---

## 💼 Pitching to MySistersAttic — quick suggestions

Since you're going to sell this, here's what I'd recommend bundling:

- **Domain registration** for 1 year (~£8 cost to you)
- **Hosting setup** on Netlify (free)
- **Form wired up** to send straight to Mysistersattic@outlook.com
- **Google Business Profile setup** (they don't have one yet — huge SEO win for them)
- **Basic SEO**: meta tags, Open Graph image, sitemap.xml
- **1–2 small revisions included**

A reasonable price point for a small UK boutique: **£250–£450 one-off**, or split into a setup fee + small monthly maintenance retainer (£15–25/mo) for hosting management, occasional content updates, etc.

---

## 🖼 Images note

All hero/gallery images currently come from Unsplash (free for commercial use, no attribution required). Before going live for the client, **swap these for their actual shop photos** — even iPhone photos of real dresses on their racks will look better and be more authentic than stock imagery. Their Facebook page has plenty.
