# Who's Gone West the Road — website draft

A lightweight, mobile-first, single-page website for Kitty Leyden's book.

## Files
- `index.html` — page content and section navigation
- `style.css` — responsive styling
- `script.js` — small accessible mobile navigation enhancement
- `images/` — supplied draft images

## Preview locally
Open `index.html` in a browser. No build tools, package manager or server-side code are required.

## Before publishing
1. Replace the placeholder book description with the approved book blurb.
2. Add Kitty's biography.
3. Replace the Facebook placeholder `href="#"` with the correct page URL.
4. Replace `ADD-EMAIL-ADDRESS-HERE` with the contact email address.
5. Add confirmed upcoming events, past-event photos, media links and bookshop details.
6. Check the image rights and final image quality.
7. Test on a small phone, a tablet and a desktop browser.

## Publish with GitHub Pages
1. Create a GitHub repository, for example `kitty-leyden-website`.
2. Upload the contents of this folder (not the ZIP file itself) to the repository root.
3. In repository Settings → Pages, choose deploy from the `main` branch and `/ (root)`.
4. Add the custom domain in the Pages settings when ready, then configure the DNS records with the domain registrar as instructed by GitHub.
5. Enable HTTPS after DNS has propagated.

The site uses no external CSS or JavaScript libraries and has no build step. The layout is mobile-first and progressively enhanced; the navigation links remain in the page for browsers where JavaScript is unavailable.
