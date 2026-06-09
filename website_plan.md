# 🌐 SariScan Landing Website Plan

This document details the plan and structure for the **SariScan Landing Website**—a highly interactive, premium single-page website built to showcase the SariScan mobile application, explain its benefits to sari-sari store owners, and drive app downloads.

---

## 🛠️ Tech Stack & Requirements

1. **Structure:** Semantic HTML5
2. **Styling:** Vanilla CSS3 (Custom variables, modern layouts, responsive design)
3. **Behavior:** Vanilla JavaScript (ES6+)
4. **Animations:** CSS transitions/keyframes triggered by JS `IntersectionObserver`
5. **Hosting:** Vercel (configuration via `vercel.json`)

---

## 🎨 Design System & Aesthetics

### Color Palette (Warm Modern Storefront)
*   **Primary Green:** `hsl(164, 85%, 25%)` (Vibrant teal/green, evokes trust and convenience store familiarity)
*   **Secondary Mint:** `hsl(160, 60%, 94%)` (Soft background and border elements)
*   **Accent Coral:** `hsl(14, 95%, 60%)` (Warm orange/coral for critical call-to-actions, badges, and attention points)
*   **Dark Slate:** `hsl(210, 24%, 16%)` (Deep slate for high-contrast headers, dark-mode elements, and body text)
*   **Soft White:** `hsl(0, 0%, 98%)` (Clean background surfaces)
*   **Glassmorphism Card:** `rgba(255, 255, 255, 0.7)` with `backdrop-filter: blur(12px)` and subtle border `1px solid rgba(255, 255, 255, 0.4)`

### Typography
*   **Headings:** *Outfit* (Google Fonts) - Modern, clean, geometric sans-serif.
*   **Body Text:** *Inter* (Google Fonts) - Clean, readable, and highly legible across screen sizes.

---

## 🗺️ Page Structure & Layout

```mermaid
graph TD
    A[Navigation Bar] --> B[Hero Section]
    B --> C[Interactive Feature Grid]
    C --> D[Before/After Interactive Slider]
    D --> E[App Screen Carousel]
    E --> F[Pricing Tiers Switcher]
    F --> G[Download & QR Code Section]
    G --> H[Footer & Contact]
```

### 1. Header & Navigation
*   **Sticky Navbar:** Transparent background on load, transitions to a glassmorphic blurred backdrop on scroll.
*   **Logo:** SVG icon of a barcode scanner combined with a shopping basket.
*   **Links:** Features, How It Works, Pricing, Contact.
*   **Primary CTA:** "I-download ang App" (Download the App) button in the upper right.

### 2. Hero Section
*   **Grid Layout:** Split 50/50 on desktop.
    *   **Left Column (Text):** 
        *   Tagline: *"Gawing Moderno at Mas Madali ang Iyong Tindahan"* (Modernize and Make Your Store Easier).
        *   Headline: **SariScan: The Ultimate POS & Barcode Scanner for Sari-Sari Stores**.
        *   Subheadline: "SariScan helps you track stock, check out sales in seconds, and manage credits ("listahan ng utang") offline. Save time and stop profit leaks today."
        *   CTAs: Primary "Download App" (Coral button) & Secondary "Watch Demo" (border outline button).
    *   **Right Column (Mockup):** 
        *   A rotating, floating smartphone mockup showing the scanning interface of SariScan in action.
        *   Vibrant background gradient glow behind the mockup.

### 3. Key Feature Grid (Interactive Cards)
Grid of 4 responsive cards showing key capabilities. Each card scales up slightly on hover and displays custom SVG icons:
*   **Instant Camera Scanning:** Ring up checkouts instantly using your phone’s camera. Works 100% offline.
*   **Inventory Alert Tracker:** Easily track product quantities and get alerted when stock runs low.
*   **Pay Later Ledger ("Listahan ng Utang"):** Record and track customer credit/utang balances without losing receipts.
*   **AI Sari Assistant:** A smart conversational assistant that helps with store pricing, bookkeeping advice, and sales tips.

### 4. Interactive "Before vs. After" Comparison
*   **Component:** Split image/view comparison slider. Users can drag a vertical divider handle left and right.
*   **Left Side (Traditional Tindahan):** Messy paper logbooks, lost receipts, slow checkout lines, and uncalculated profit.
*   **Right Side (SariScan Tindahan):** Sleek phone checkout, auto-calculated balances, dashboard analytics, and clean digital inventory.

### 5. Swipeable App Screen Carousel
*   **Component:** An interactive carousel showing high-fidelity screenshots of the app (Dashboard, Scanner, Ledger, Analytics).
*   **Interactions:** Swipe support for mobile, left/right arrow navigation, and indicator dots at the bottom.

### 6. Pricing Tiers Switcher (Free vs. Pro vs. Business)
*   **Interactive Switch:** Toggles between "Monthly" and "Annual (Save 44%)" pricing.
*   **Pricing Cards:**
    *   **Libre (Free) - ₱0:** Basic scanning, up to 100 products, offline ledger.
    *   **Suki (Pro) - ₱99/mo (or ₱999/yr):** Unlimited products, full sales history, cloud backup/restore, PDF/CSV report exports, zero ads.
    *   **Negosyo (Business) - ₱249/mo (or ₱2,499/yr):** Up to 3 stores, multi-device synchronization, priority support.
*   **Aesthetics:** Pro tier is highlighted with a gradient border and a "Most Popular" badge.

### 7. App Download & QR Section
*   **Left Side:** Standard App Store and Google Play badges, plus direct APK download link for older Android devices.
*   **Right Side:** A clear QR code where store owners can point their camera to install the app instantly.

---

## ⚡ Animations & Interactions

1. **Scroll-Reveal Animations:**
   *   Elements fade and slide up (`transform: translateY(30px); opacity: 0;`) as they enter the screen.
   *   Implemented via JavaScript `IntersectionObserver` adding an `.active` class to elements with the `.reveal` utility.
2. **Smooth Scroll:** Pure CSS smooth scrolling for navigation anchor links (`scroll-behavior: smooth;`).
3. **Hero Hover Floating:** Infinite floating keyframe animation for the phone mockup to make the hero feel alive.
4. **Button Pulse:** Subtle pulsing animation on primary CTA buttons.

---

## 🌐 Vercel Deployment Configurations

A `vercel.json` file will be configured in the project root:
```json
{
  "version": 2,
  "cleanUrls": true,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data:; script-src 'self' 'unsafe-inline';"
        }
      ]
    }
  ]
}
```

---

## 📂 Expected Directory Layout

```
website/
├── index.html
├── vercel.json
├── css/
│   └── style.css
├── js/
│   └── app.js
└── assets/
    ├── app-mockup-scan.png
    ├── app-mockup-dashboard.png
    └── qr-code.png
```
