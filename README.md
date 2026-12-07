# Aurelia Luxe

A royal, premium editorial magazine and lifestyle blog — a complete static website built with clean HTML5, CSS3 and Vanilla JavaScript. No build step, no server needed. Ready to deploy on **GitHub Pages**.

- **Brand:** Aurelia Luxe
- **Editorial persona:** Victoria Sterling, Chief Editor / Aurelia Luxe Editorial Team
- **Palette:** Ivory `#FAF8F5`, Deep Royal Navy `#0F172A`, Champagne Gold `#C5A059`
- **Fonts:** Playfair Display (headings) + Plus Jakarta Sans (body)

## Files

| File | Purpose |
|---|---|
| `index.html` | Semantic HTML shell: sticky nav, hero, category grid, trending feed, article reader, dark navy footer, legal/contact modal |
| `styles.css` | Royal editorial theme, CSS variables for category-adaptive theming, fully responsive |
| `app.js` | Rendering, instant search, category views, article reader, related posts, dynamic theming, Contact / Privacy / Disclaimer modal |
| `data.js` | All 45 articles as structured data (id, category, title, excerpt, intro, sections, image, date, readTime) |
| `gen_data.py` | Generator used to build `data.js` (kept for regeneration; not needed at runtime) |
| `VERIFY.md` | Verification note with article counts |

## Content — 45 articles, 5 per category

Fashion, Reddit Story, Games, Home Decor, Wedding Dress, Viral Nails Ideas, Hair Tips, Skin Glow, Lose Weight.

- **Fashion:** latest style & color combinations, fashion mistakes to avoid, how to look royal on a low budget, best casual dressing ideas, quiet luxury.
- **Reddit Story:** top viral Reddit / AITA stories, paraphrased and dramatic — the kidney refusal, the wedding betrayal, the open-marriage demand, the mother-in-law move-in, plus a Top 10 viral AITA roundup.
- **Games:** PUBG Mobile tips, Resident Evil guide, Free Fire tips, GTA 6 details, most-played games in the USA.
- **Home Decor:** kitchen decor, simple room looks with best color combinations, vintage style rooms, modern farmhouse, cozy bedrooms.
- **Wedding Dress, Viral Nails Ideas, Hair Tips, Skin Glow, Lose Weight:** trending, high-search-volume topics written for a USA audience.

**SEO approach:** every title uses trending, high-search-volume formats people actively search on Google — "Top 10 …", "How to …", "Best …", "AITA …" — with clear H2 sections, bullet-point tips and actionable advice.

**Images:** every article has a hero image, and **every section/list item has its own unique Unsplash image** — a Top 10 article has 10 section images, the Top 20 living-room article has 20. Image count always matches the list count, with no image reused inside an article (346 section images in total). Images have an `onerror` fallback so a failed image never breaks the page.

## Category-adaptive theming

Opening any category switches the whole theme — accent colors, header banner mood and background tint — to that category's palette (CSS variables + JS):

| Category | Palette |
|---|---|
| Fashion | Editorial black, ivory, champagne gold |
| Reddit Story | Midnight slate, deep crimson, soft cream |
| Games | Obsidian, electric royal violet, neon gold |
| Home Decor | Warm terracotta, sage green, cream |
| Wedding Dress | Bridal pearl white, soft blush rose, gold |
| Viral Nails Ideas | Rose quartz, glossy mauve, nude pink |
| Hair Tips | Warm amber, espresso brown, honey gold |
| Skin Glow | Dewy peach, soft coral, pearl white |
| Lose Weight | Fresh emerald mint, crisp white, slate |

The home page always returns to the royal default theme: ivory, deep navy and champagne gold.

## Deploy on GitHub Pages

1. Create a new repository on GitHub (e.g. `aurelia-luxe`) under the `atiqajamil20` account.
2. Upload all files in this folder to the repository (or push with git):
   ```bash
   git init
   git add .
   git commit -m "Aurelia Luxe magazine — initial site"
   git branch -M main
   git remote add origin https://github.com/atiqajamil20/aurelia-luxe.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
5. Save. Your site will be live at `https://atiqajamil20.github.io/aurelia-luxe/` within a minute or two.

No build step is required — the site is pure static files.

## Local preview

Open `index.html` in any browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Contact

Editorial email: hello@aurelialuxe.com
