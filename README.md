# Net Desire Technologies — Website Documentation
**Version:** 2.0 | **Rebuilt:** February 2026

---

## 📁 Folder Structure

```
netdesire_website/
├── index.html          ← Homepage
├── about.html          ← About Us page
├── products.html       ← Products & Solutions page (all categories)
├── team.html           ← Leadership team page
├── contact.html        ← Contact page with validated form
├── sitemap.xml         ← SEO sitemap (update when adding pages)
├── robots.txt          ← Search engine crawler rules
├── AUDIT_REPORT.md     ← Original template audit findings
└── assets/
    ├── css/
    │   ├── brand.css       ← Design system (colors, typography, buttons, cards)
    │   ├── layout.css      ← Header, navigation, footer styles
    │   └── sections.css    ← Page-specific section styles
    └── js/
        ├── site.js         ← Core JavaScript (header, footer, animations, forms)
        └── products-data.js ← Product/service catalogue data (CMS-ready JSON)
```

---

## ✏️ HOW TO EDIT CONTENT

### Update Contact Details (Phone, Email, Address)
Open `assets/js/site.js` and find the `HEADER_HTML` and `FOOTER_HTML` constants.
Update the phone number, email, and address strings throughout both.

### Update Products / Services
Open `assets/js/products-data.js` — all products and services are defined in the `PRODUCTS_DATA` object.
The data is JSON-like and easy to read:
```javascript
{
  name: "Acronis",
  icon: "💾",
  type: "Cyber Protection Platform",
  desc: "Description here...",
  features: ["Feature 1", "Feature 2", ...]
}
```
Add new vendors by adding entries to the `vendorDetails` array in the relevant category.

### Update Team Members
Open `team.html` and edit the team card HTML blocks.
Each team member has:
- `avatar-initials` — 2-letter initials
- `team-card__role` — job title
- `team-card__name` — full name
- `team-card__dept` — department
- `team-card__bio` — biography paragraph

### Update SEO Metadata
Each HTML file has SEO meta tags at the top of `<head>`:
- `<title>` — page title
- `<meta name="description">` — page description
- `<meta property="og:*">` — social sharing preview

### Update Colors / Branding
Open `assets/css/brand.css` and edit the `:root` CSS variables at the top.
The brand palette is based on the logo colors:
```css
--navy-900: #0b1e3d;   ← Primary dark blue
--blue-500: #1a5fc8;   ← Brand blue
--gold-500: #c9a84c;   ← Brand gold accent
```

### Replace Images
The current website uses Unsplash images via URL. To use your own images:
1. Add images to `assets/img/` folder
2. Replace `https://images.unsplash.com/...` URLs with `assets/img/your-image.jpg`

---

## 🚀 HOW TO DEPLOY

### Option 1 — Simple Web Hosting (Shared Hosting / cPanel)
1. Upload all files via FTP or cPanel File Manager to your `public_html/` directory
2. Ensure file permissions are 644 for files, 755 for directories
3. Point your domain to the hosting server

### Option 2 — Netlify (Free, Recommended for Static Sites)
1. Create an account at netlify.com
2. Drag and drop the `netdesire_website` folder onto the Netlify dashboard
3. Configure your custom domain in Netlify settings

### Option 3 — Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Navigate to website folder and run: `vercel --prod`
3. Configure custom domain in Vercel dashboard

### Option 4 — GitHub Pages
1. Create a GitHub repository
2. Upload all files to the repo
3. Enable GitHub Pages in repository Settings > Pages
4. Select branch: main, folder: / (root)

### Option 5 — Azure Static Web Apps (Recommended for UAE/Enterprise)
1. Create Azure Static Web App in Azure Portal
2. Connect to your GitHub repository
3. Configure custom domain and SSL

---

## 🌐 RECOMMENDED HOSTING (UAE)

| Provider | Type | Best For |
|---|---|---|
| **SiteGround UAE** | Shared/Cloud | SME, budget-friendly |
| **Bluehost** | Shared | Simple deployment |
| **Netlify** | Static CDN | Free, fast global CDN |
| **Azure Static** | Enterprise | UAE compliance, enterprise |
| **Cloudflare Pages** | Static CDN | Best performance globally |

---

## 🔧 ADDING NEW PAGES

To add a new page (e.g., `faq.html`):

1. Copy any existing page (e.g., `about.html`)
2. Change `<body data-page="about">` to `<body data-page="faq">`
3. Update the `<title>` and meta tags
4. Add the page link to navigation in `assets/js/site.js`:
   - In `HEADER_HTML` — add to both desktop nav and mobile drawer
   - In `FOOTER_HTML` — add to quick links section
5. Add to `sitemap.xml`

---

## 📞 ACTIVATING THE CONTACT FORM

The contact form currently simulates submission (shows success message).
To make it actually send emails, choose one of:

### Option A — Netlify Forms (if hosting on Netlify)
Add `netlify` attribute to the form tag:
```html
<form id="contactForm" netlify netlify-honeypot="website" name="contact">
```
Netlify will handle submissions and email notifications automatically.

### Option B — Formspree.io (Any hosting)
1. Sign up at formspree.io
2. Create a new form, get your endpoint URL
3. In `assets/js/site.js`, replace the setTimeout simulation with:
```javascript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  body: new FormData(form),
  headers: { 'Accept': 'application/json' }
});
```

### Option C — Custom Backend
Integrate with your own server endpoint or email service (SendGrid, SMTP, etc.)

---

## 📊 PERFORMANCE TIPS

- Host images on a CDN (Cloudflare Images, AWS CloudFront)
- Enable Gzip/Brotli compression on your web server
- Add cache headers for static assets (CSS/JS: 1 year, HTML: no-cache)
- Consider adding a Service Worker for offline caching

---

## 🔒 SECURITY CHECKLIST

- [x] Form honeypot anti-spam field included
- [x] Form client-side validation
- [ ] Add server-side validation when backend is integrated
- [ ] Enable HTTPS/SSL (required — use Let's Encrypt or Cloudflare)
- [ ] Add Content-Security-Policy headers via server config
- [ ] Add rate limiting to form endpoint

---

## 📈 SEO CHECKLIST

- [x] Unique title tags per page
- [x] Meta descriptions per page
- [x] OpenGraph tags for social sharing
- [x] Schema.org Organization markup (homepage)
- [x] sitemap.xml
- [x] robots.txt
- [x] Semantic HTML headings (h1 → h2 → h3 hierarchy)
- [x] Alt attributes on all images
- [x] ARIA labels on interactive elements
- [ ] Add Google Analytics / GTM tracking code
- [ ] Submit sitemap to Google Search Console
- [ ] Set up Google Business Profile for local UAE SEO

---

*Built by: Claude AI for Net Desire Technologies | February 2026*
