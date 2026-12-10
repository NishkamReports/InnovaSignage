# [COMPANY NAME] — Commercial Signage Multi-Page Website

Complete, responsive, SEO-ready multi-page website built with HTML5, CSS3, Bootstrap 5, Bootstrap Icons, and Vanilla JavaScript for a commercial signage specialist focusing on **Exterior Signage, Interior Signage, and 3D Channel Letter Signs**.

## Project Structure

```text
/signage-website
├── index.html                  # Homepage (Hero, Client Strip, Past Work Strip, Solutions, Portfolio, Process, Map, CTA)
├── about.html                  # About Us (Story, Mission, Vision, Core Values)
├── services.html               # Services Overview
├── industries.html             # Industries We Serve Overview
├── portfolio.html              # Filterable Portfolio Gallery + Interactive Lightbox
├── process.html                # Detailed 5-Step Commercial Signage Workflow
├── contact.html                # Contact Details, Map & Validated Quote Request Form
├── blog.html                   # Insights & Articles Listing
├── sitemap.xml                 # XML Sitemap (26 pages)
├── robots.txt                  # Search Engine Crawling Rules
├── README.md                   # Setup & Deployment Guide
├── /services                   # 9 Dedicated Service Pages
│   ├── exterior-signage.html
│   ├── interior-signage.html
│   ├── channel-letters.html
│   ├── illuminated-signs.html
│   ├── dimensional-signs.html
│   ├── pylon-signs.html
│   ├── architectural-signage.html
│   ├── wayfinding.html
│   └── window-graphics.html
├── /industries                 # 6 Dedicated Industry Pages
│   ├── retail-signage.html
│   ├── restaurant-signage.html
│   ├── corporate-signage.html
│   ├── healthcare-signage.html
│   ├── education-signage.html
│   └── franchise-signage.html
├── /blog                       # Individual Article Pages
└── /assets
    ├── /css
    │   ├── style.css           # Design tokens, variables, components, layout
    │   └── responsive.css      # Mobile-first breakpoints & responsive timeline
    ├── /js
    │   ├── components.js       # Reusable header/footer loader with path-aware relative links
    │   ├── portfolio.js        # Portfolio data, category filter & keyboard-accessible lightbox
    │   └── main.js             # Sticky nav, FAQ accordion, scroll reveal, form validation
    └── /images                 # Organized local image folders (/hero, /services, /portfolio, /industries, /about, /icons)
```

## Customization Checklist Before Production Launch

1. **Brand Identity & Placeholders**: Search and replace `[COMPANY NAME]`, `[CITY / REGION / COUNTRY]`, `[STREET ADDRESS]`, `[PHONE NUMBER]`, `[EMAIL ADDRESS]`, and `[CLIENT LOGO XX]` across the HTML and JS files.
2. **Brand Colors**: Update `--brand-primary` and `--brand-accent` in `assets/css/style.css` (`:root` block).
3. **Domain & Canonical URLs**: Replace `https://www.example.com/` with your production domain in `<link rel="canonical">`, Open Graph tags, `sitemap.xml`, and `robots.txt`.
4. **Google Maps Embed**: Replace the map `<iframe>` `src` in `index.html` and `contact.html` with your exact Google Business Profile embed URL.
5. **Quote Form Backend Integration**: In `assets/js/main.js`, connect `#quoteRequestForm` to your Google Apps Script Web App URL, Azure Function endpoint, or email API (`fetch(ENDPOINT_URL, { method: 'POST', body: formData })`).

## Local Preview & Static Hosting

Because `assets/js/components.js` dynamically injects the shared header and footer using path-aware relative links, serve the site over HTTP(S) rather than double-clicking `file://` URLs:

```bash
cd signage-website
python3 -m http.server 8080
# Open http://localhost:8080 in your browser
```

Ready for zero-build deployment on **Azure Static Web Apps**, **Netlify**, **Vercel**, **GitHub Pages**, or any standard Apache/Nginx web server.
