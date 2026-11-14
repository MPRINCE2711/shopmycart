# 🛍️ ShopMyCart — Modern Production-Ready E-Commerce Application

A complete, high-performance shopping web application built with **React 19**, **Vite**, **Tailwind CSS**, and modern UI components. Designed with a vibrant **Sunset Orange & Amber** brand identity.

---

## 🌟 Live Demo & URL
- **Local Dev Server**: [http://localhost:3000/](http://localhost:3000/)
- **Directory**: `C:\Users\PC 4\.gemini\antigravity\scratch\shopmycart`

---

## 🚀 Complete Feature Set (User Perspective)

### 🛒 1. Smart Shopping Cart & Slide-Over Drawer
- Real-time `localStorage` synchronization.
- **Free Shipping Meter**: Visual progress bar calculating remaining amount needed for free delivery ($75+ threshold).
- Quantity stepper with instant subtotal and tax calculation.
- 1-Click test coupon chips (`ORANGE25`, `FREESHIP`, `WELCOME10`, `SAVE50`).

### ⚖️ 2. Product Comparison Engine (Side-by-Side Matrix)
- Compare up to 4 products at once.
- Side-by-side spec comparison: prices, stock availability, flash sale flags, customer ratings, and technical specs.
- Add directly to cart from the comparison matrix or click to open full details.
- Floating bottom comparison trigger dock with live item badge count.

### 🕒 3. Recently Viewed Products Shelf
- Automatically tracks every product inspected during the session.
- Horizontal responsive carousel below the catalog with 1-click "Add to Cart" and "Clear History".

### 🎡 4. "Spin & Win" Lucky Wheel
- Interactive animated spinning prize wheel.
- Win promo discounts: 25% OFF, Free Express Shipping, $10 Credit, VIP $50, and Secret Bonus Gifts.
- Dynamic confetti celebration and 1-click "Auto-Apply & Go To Cart".

### 🤖 5. AI Shopping Concierge ("ShopBot Orange")
- Floating interactive chatbot in bottom-right corner.
- Natural language query understanding for discounts, headphones, sneakers, watches, returns, and shipping rates.
- Suggests direct clickable product cards inside the conversation bubbles with 1-tap "Add to Cart".

### 🌓 6. Dark / Light Mode Theme Engine
- Smooth CSS transition between Clean Light Theme and Sleek Obsidian Dark Theme (`dark:` tailwind variants).
- One-click toggle in the top navbar (`Sun` / `Moon` icon).
- Remembers user's theme preference across sessions in `localStorage`.

### 🎙️ 7. Voice Search & Audio Transcription
- Microphone search button in navbar using standard Web Speech API (`SpeechRecognition`).
- Visual pulsing recording status and real-time query transcription into product search.

### 🔗 8. Product Share & Dynamic QR Code Modal
- Generates instant direct product links and pre-formatted social shares (WhatsApp, Twitter/X, Email).
- Renders scannable SVG QR codes for mobile users to open products directly on their phones.

### ⭐ 9. Community Verified Reviews with Helpful Voting
- Customers can submit verified ratings and feedback that immediately update live product ratings.
- "Was this review helpful? 👍 / 👎" interactive voting system.
- "Verified Buyer" badge authentication.

### 📄 10. Official Commercial Tax Invoice & PDF Receipts
- Full formal commercial tax invoice generator for every completed or historic order.
- Contains seller tax ID/GSTIN, buyer billing and shipping details, itemized table with taxes, and cryptographic verification signature.
- One-click **"Print / Save as PDF"** (`window.print()`) and **"Download .txt Receipt"**.

### 🚚 11. Multi-Step Checkout & Live Tracking
- Address step with **"Auto-fill Demo Info"** button.
- Shipping speed options (Standard, 2-Day Air, Same-Day Priority).
- Payment methods (Credit Card with card preview, Digital Wallets, Cash on Delivery).
- Step-by-step visual shipment progress timeline with real-time tracking numbers.

### 🔔 12. Live Social Proof Purchases Ticker
- Subtle toast notification in bottom-left showing verified purchases made by real shoppers.

---

## 🛠️ Build & Dev Commands

```bash
# Navigate to project
cd "C:\Users\PC 4\.gemini\antigravity\scratch\shopmycart"

# Start the dev server
npm run dev

# Run production build check
npm run build
```

## Newsletter welcome offer email

The newsletter form sends a `WELCOME20` offer through Resend to the visitor who signs up. Vercel serves `/api/subscribe` directly from `api/subscribe.js`.

1. In Resend, create an API key and verify a sending domain. The `onboarding@resend.dev` sandbox sender can only deliver to the email address associated with your Resend account, not arbitrary visitors.
2. Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in the Vercel project environment variables. Use an address on the verified domain, such as `ShopMyCart <offers@yourdomain.com>`. For local development, put these values in `.env.local` and restart `npm run dev`.
3. Import the repository into Vercel using the Vite framework preset, `npm run build` as the build command, and `dist` as the output directory. Vercel automatically deploys `api/subscribe.js` as the `/api/subscribe` serverless function.

Resend accepting a request does not confirm inbox delivery. If a signup succeeds but the email is missing, check Spam/Promotions and the email's delivery status in the Resend dashboard. Confirm that the sender domain is verified and that `RESEND_FROM_EMAIL` uses that domain.

Keep the API key server-side; never add it to frontend code or commit it. The form only confirms success after Resend accepts the request. The coupon can also be entered manually at checkout.
