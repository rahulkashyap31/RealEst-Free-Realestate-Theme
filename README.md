# RealEst — Open Source Real Estate & Land Website Theme

A clean, modern, zero-build **Real Estate, Land & Farm Listing Website** inspired by Houzez Demo 27, engineered with pure HTML5, CSS3, and Vanilla JavaScript so anyone can deploy it **for free on GitHub Pages** in seconds.

All property inquiries, site visit bookings, listing submissions, newsletter alerts, and consultation forms route directly to **WhatsApp** (`wa.me`) with structured, pre-filled messages.

---

## Key Features

- **Zero Build Step (GitHub Pages Ready):** Pure static HTML/CSS/JS using relative paths and `.nojekyll`.
- **100% WhatsApp-First Lead & Booking Engine:**
  - **Property Detail & Site Visit Booking Modal:** Lets buyers choose visit type (In-Person Site Visit, Live Video Tour, Brochure), preferred date, and send complete property details directly to WhatsApp.
  - **Create a Listing Modal:** Allows sellers/agents to submit new property details straight to your WhatsApp.
  - **General Consultation & Footer Alerts:** Instant WhatsApp routing for callbacks and weekly property alerts.
- **Interactive Search, Filters & Carousel:**
  - Hero floating pill search bar (keyword, property type, city).
  - 5-column "Search Your Land By Type" mosaic grid that filters properties on click.
  - Category tabs (`ALL`, `LAND FOR SALE`, `FARMS & RANCHES`, `HOMESITES`, `COMMERCIAL`, `HUNTING`) and `Load More` toggle.
  - Responsive 5-card Featured Properties carousel with `Prev` / `Next` controls and embedded card photo gallery arrows.
- **Developer Contact Popup & Footer Credits:** Includes a dismissible developer contact popup and clean footer attribution.

---

## Deploy to GitHub Pages

1. **Fork or clone** this repository to your GitHub account.
2. Open **Settings &rarr; Pages** in your GitHub repository.
3. Under **Build and deployment**, select:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` (and `/ (root)`)
4. Click **Save**. Your live real estate site will be published at `https://<your-username>.github.io/<repo-name>/`.

---

## Customize for Your Agency

Edit just two files:

1. **`js/config.js`** — Update your brand name, WhatsApp country code & phone number, office address, and developer/popup settings.
2. **`js/data.js`** — Add, edit, or remove property listings, featured estates, categories, testimonials, and buyer/seller guides.

---

## Project Structure

```text
├── index.html          # Main landing page & modals
├── css/
│   └── styles.css      # Jost typography, emerald palette & responsive layout
├── js/
│   ├── config.js       # WhatsApp number, brand & popup configuration
│   ├── data.js         # Properties, categories, testimonials & guides
│   └── app.js          # Filtering, carousel, modals & WhatsApp URL builder
├── assets/
│   └── images/         # Self-contained real estate & land photography
├── .nojekyll           # Ensures direct static serving on GitHub Pages
├── LICENSE             # MIT License
└── README.md
```

---

## Developer

**Developed by [Rahul Kashyap](https://github.com/rahulkashyap31)**  
Contact / WhatsApp: **+91 9557961806**  
GitHub: [https://github.com/rahulkashyap31](https://github.com/rahulkashyap31)
