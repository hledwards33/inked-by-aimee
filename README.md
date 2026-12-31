# Inked by Aimee (`@inked.byaimee`)

Static website for **Aimee · Fine Line Tattoo & PMU Artist** at **Glow Salon, Shrewsbury**, built for zero-build **GitHub Pages** hosting (matching the root `.nojekyll` static architecture of `hledwards33/attention-is-all-ewe-need`).

## Pages
- `/` — Home (selected work, artist introduction, treatments and studio details)
- `/about/` — Meet Aimee and explore a selection of her work
- `/portfolio/fine-line-tattoos/` — Fine Line Tattoos Portfolio (filterable + lightbox)
- `/portfolio/brows/` — Brows (PMU) Portfolio (Microblading, Shading, Combination Brows)
- `/portfolio/lip-blush/` — Lip Blush Portfolio
- `/aftercare/` — Pre-Care, Aftercare & Healing Timelines (Fine Line, Brows, Lip Blush)
- `/faq/` — Treatments, Investment Guide & FAQs
- `/terms/` — Terms & Conditions (`Placeholder` — ready for Aimee's final review)

## Deploying on GitHub Pages
1. Push this repository to GitHub (`main` branch).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Because `.nojekyll` is present and all internal links are relative, the site works automatically on both `https://<username>.github.io/<repo>/` and a custom domain (`CNAME`).

## Adding New Portfolio Photos
1. Drop your `.jpg` / `.webp` image into the matching folder:
   - `assets/img/portfolio/fine-line-tattoos/`
   - `assets/img/portfolio/brows/`
   - `assets/img/portfolio/lip-blush/`
2. Open `assets/js/portfolio-data.js` and replace `image: null` (or add a new item) with `"assets/img/portfolio/<category>/<filename>.jpg"`.
3. Entries without an image are hidden from the public gallery until a photo is added.
