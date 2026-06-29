# NOVA — Crypto / Web3 Landing Template

A professional, fully customisable multi-page landing template for crypto startups, exchanges, blockchain companies, NFT platforms, DeFi projects, ICO/IDO launches, Web3 products, trading platforms, crypto wallets and investment platforms.

**Pure HTML · CSS · Vanilla JS — no build step required.**

---

## ✦ File structure

```
crypto-landing-pro/
│
├── index.html            Homepage — hero, features, tokenomics preview, roadmap, blog
├── about.html            Story, principles, key stats
├── tokenomics.html       Token distribution donut chart, allocation table, vesting ring
├── roadmap.html          Filterable phase timeline with milestone checklists
├── ecosystem.html        Full product cards (Wallet, Trade, Vaults, DAO)
├── whitepaper.html       Two-column doc layout with on-page nav & audit records
├── team.html             Core team, extended team and advisor grids
├── faq.html              Searchable accordion with category filter chips
├── blog.html             Featured post + 6-post grid with pagination
├── contact.html          Split contact form (client-side validation) + info cards
│
├── assets/
│   ├── css/
│   │   ├── style.css       Design tokens, reset, layout, all components
│   │   ├── animations.css  Keyframes, scroll-reveal, micro-interactions
│   │   ├── responsive.css  Breakpoint overrides (1180 / 960 / 720 / 480 px)
│   │   ├── themes.css      Five colour presets (violet, ocean, emerald, sunset, graphite)
│   │   └── darkmode.css    Light-mode variable overrides toggled by main.js
│   │
│   ├── js/
│   │   ├── main.js         Theme toggle · mobile nav · scroll reveal · back-to-top
│   │   ├── counter.js      Animated stat counters (triggered by IntersectionObserver)
│   │   ├── charts.js       Dependency-free canvas donut chart + progress rings
│   │   ├── faq.js          Accordion toggle · category filter · live search
│   │   └── roadmap.js      Phase filter chips · timeline entrance animation
│   │
│   ├── images/             Drop your images here — folder names match HTML src paths
│   │   ├── logo/           logo.svg  favicon.png
│   │   ├── hero/
│   │   ├── crypto/
│   │   ├── team/           member-1.jpg … member-8.jpg  advisor-1.jpg … advisor-3.jpg
│   │   ├── partners/       partner-1.svg … partner-5.svg
│   │   ├── roadmap/
│   │   └── blog/           featured.jpg  post-1.jpg … post-6.jpg
│   │
│   └── fonts/              Drop self-hosted WOFF2 files here (optional)
│
├── documentation/
│   ├── installation.html   SDK quick-start guide
│   ├── customization.html  Re-skinning tokens, fonts, chart data
│   └── deployment.html     Pre-deploy checklist + hosting guides
│
└── README.md               This file
```

---

## ✦ Quick start

1. **Open directly in a browser** — double-click `index.html`. All assets are relative so no server is needed during development.
2. **Live reload (optional)** — use VS Code's Live Server extension or:
   ```bash
   npx serve crypto-landing-pro
   ```

---

## ✦ Customisation in 5 minutes

### 1 — Change the brand name
Find-and-replace `NOVA` across all HTML files with your project name.

### 2 — Swap the colour palette
Edit the six hex values at the top of `assets/css/style.css`:
```css
:root {
  --c-primary:     #6C5CE7;  /* main brand */
  --c-primary-600: #5A4BD1;  /* hover state */
  --c-secondary:   #00E5C7;  /* accent / live data */
  --c-tertiary:    #FFB84D;  /* highlights */
  --c-danger:      #FF5C7A;  /* errors */
  --c-void:        #0A0E1A;  /* dark background */
}
```
Or apply a pre-built preset via the `<html>` tag:
```html
<html lang="en" data-color-theme="ocean">
```
Available presets: `violet` · `ocean` · `emerald` · `sunset` · `graphite`

### 3 — Replace the logo
Drop your files into `assets/images/logo/`:
- `logo.svg` — used in navbar and footer
- `favicon.png` — 32 × 32 px

### 4 — Update tokenomics chart data
No JS config file — just edit the HTML attributes:
```html
<canvas data-donut-chart
  data-labels='["Public Sale","Ecosystem","Team","Treasury"]'
  data-values='[35,30,20,15]'
  data-colors='["#6C5CE7","#00E5C7","#FFB84D","#FF5C7A"]'>
</canvas>
```

### 5 — Update stat counters
```html
<span class="stat-num"
  data-counter
  data-target="412"
  data-prefix="$"
  data-suffix="M"
  data-decimals="0">
</span>
```

---

## ✦ Colour theme presets

| Preset | Primary | Secondary | Best for |
|---|---|---|---|
| `violet` | #6C5CE7 | #00E5C7 | Default — DeFi, general Web3 |
| `ocean` | #2E6BFF | #21D4D4 | Exchanges, trading platforms |
| `emerald` | #18B26B | #9BFF6E | Yield / DeFi products |
| `sunset` | #FF5C7A | #FFA45C | NFT platforms |
| `graphite` | #8C93A6 | #FFC857 | Wallets, institutional |

---

## ✦ JavaScript modules

| File | Purpose | Pages used on |
|---|---|---|
| `main.js` | Theme toggle, mobile nav, scroll reveal, back-to-top, newsletter stub | All pages |
| `counter.js` | Animated stat counters triggered on scroll | index, about, tokenomics |
| `charts.js` | Canvas donut chart + SVG progress rings | index, tokenomics |
| `faq.js` | Accordion, category filter, live search | faq |
| `roadmap.js` | Phase filter chips, timeline animation | roadmap |

---

## ✦ CSS architecture

| File | Responsibility |
|---|---|
| `style.css` | Design tokens (`:root`), reset, typography, all components |
| `animations.css` | `@keyframes`, scroll-reveal classes, entrance animations |
| `responsive.css` | Breakpoint overrides — desktop-first cascade |
| `themes.css` | `data-color-theme` accent-colour presets |
| `darkmode.css` | `data-theme="light"` variable overrides |

---

## ✦ Deployment options

See `documentation/deployment.html` for full step-by-step guides. In short:

**Netlify** — drag the folder to `app.netlify.com/drop`  
**Vercel** — `cd crypto-landing-pro && vercel --prod`  
**GitHub Pages** — push to `gh-pages` branch, enable Pages in repo settings  
**Cloudflare Pages** — connect repo, build output: `crypto-landing-pro/`  
**IPFS / Fleek** — connect repo at `fleek.xyz`, output: `crypto-landing-pro/`

---

## ✦ Connecting forms

Both the contact form and newsletter forms submit via JavaScript stubs.  
Wire them up to any backend:

- **Formspree** — add `action="https://formspree.io/f/YOUR_ID"` to the form
- **Netlify Forms** — add `data-netlify="true"` attribute
- **Resend / Mailchimp / ConvertKit** — POST from the JS fetch call in `main.js`

See `documentation/deployment.html#forms` for code examples.

---

## ✦ Browser support

Chrome 90+ · Firefox 88+ · Safari 14+ · Edge 90+  
Gracefully degrades in older browsers (no scroll reveal, no animated counters).

---

## ✦ Licence

MIT — use freely in personal and commercial projects. Attribution appreciated but not required.

---

*Template by NOVA — swap the name and make it yours.*
