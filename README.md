# DDS & Associates - CA Firm Demo System

A complete demo system for **DDS & Associates Chartered Accountants** — showcasing a modern website, client inquiry intake, WhatsApp automation simulation, and admin lead dashboard.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

The demo data (sample leads) is auto-seeded when you visit the Admin page.

## 📂 Project Structure

```
src/
├── app/
│   ├── page.js              # Home page
│   ├── layout.js            # Root layout (Navbar, Footer, Floating buttons)
│   ├── globals.css           # Global styles
│   ├── services/page.js      # Services page
│   ├── about/page.js         # About page
│   ├── contact/page.js       # Contact page
│   ├── inquiry/page.js       # Client inquiry form
│   ├── whatsapp/page.js      # WhatsApp simulation
│   ├── admin/page.js         # Admin lead dashboard
│   └── api/
│       ├── leads/route.js    # Lead CRUD API
│       └── seed/route.js     # Demo data seeding
├── components/               # All UI components
│   ├── Navbar.js
│   ├── Footer.js
│   ├── HeroSection.js
│   ├── ServicesGrid.js
│   ├── WhyChooseUs.js
│   ├── Testimonials.js
│   ├── TrustBadges.js
│   ├── CTASection.js
│   ├── InquiryForm.js
│   ├── ContactForm.js
│   ├── WhatsAppChat.js
│   ├── LeadTable.js
│   └── FloatingButtons.js
└── lib/
    └── db.js                 # SQLite database setup
```

## 📋 Pages & Features

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Hero, services, testimonials, trust badges |
| Services | `/services` | Detailed service descriptions |
| About | `/about` | Firm profile, partner bio, values |
| Contact | `/contact` | Office details, contact form |
| Inquiry | `/inquiry` | Full intake form with file upload |
| WhatsApp | `/whatsapp` | Automated chat simulation |
| Admin | `/admin` | Lead management dashboard |

## 🎯 Demo Script

### How to Present This to a CA Firm Client

**Step 1 — Show the Website (2 min)**
- Open `http://localhost:3000`
- Walk through the professional home page
- Visit the Services page — show how each service has a clear CTA
- Visit the About page — show partner profile and credibility elements

**Step 2 — Client Inquiry Flow (2 min)**
- Click "Submit Inquiry" from the home page
- Fill in sample client details and submit
- Show the success confirmation message
- Point out: "This lead is now saved in your system automatically"

**Step 3 — WhatsApp Automation (2 min)**
- Navigate to `/whatsapp`
- Walk through the chat simulation
- Show how clients can interact 24/7 and get instant responses
- Highlight: "No missed leads, even outside office hours"

**Step 4 — Admin Dashboard (2 min)**
- Navigate to `/admin`
- Show the lead table with all submissions
- Click "View" on a lead to show details
- Point out the status tracking (New / Contacted / Closed)

**Closing Pitch:**
> "This system captures every client inquiry — whether from your website, WhatsApp, or referrals — in one place. You never miss a lead, your clients get instant professional responses, and your team can follow up efficiently."

## 🔧 Tech Stack

- **Next.js 14** — React framework with App Router
- **Tailwind CSS** — Utility-first styling
- **better-sqlite3** — Embedded database (zero config)
- **No external services required** — Everything runs locally

## 📧 Notifications

Lead notifications are logged to the console (simulating email/WhatsApp notifications). Check your terminal when a form is submitted.
