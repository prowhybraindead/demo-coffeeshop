# Demo Shop — Merchant Simulation

**Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS

Demo Shop is a 3rd-party merchant simulation demonstrating TransCredit API integration. It sells "Premium Coffee" for 30,000 VND.

---

## ✨ Features

- **Product Landing Page** — Coffee shop page with "Pay with TransCredit" button
- **TransCredit Integration** — Calls Core API to create payment transactions
- **Success Page** — Displays order completion after successful payment

---

## 🔗 Payment Flow

```
1. User clicks "Pay with TransCredit"
2. Demo Shop → POST ${CORE_API_URL}/api/external/transaction
3. Core returns { paymentUrl }
4. Shop redirects user → paymentUrl
5. User scans QR with HotWave Wallet → payment completes
6. Core redirects user → returnUrl (/success)
```

---

## ⚙️ Environment Variables

Copy `.env.local.example` → `.env.local`:

```env
# TransCredit Core API URL
NEXT_PUBLIC_CORE_API_URL=http://localhost:3000

# Return URL after payment success
NEXT_PUBLIC_RETURN_URL=http://localhost:3001/success
```

> Demo Shop does **not** need Firebase config — it only talks to Core via HTTP.

---

## 🚀 Installation & Running

```bash
npm install
npm run dev -- -p 3001     # http://localhost:3001
```

> ⚠️ Run with `-p 3001` to avoid port conflict with TransCredit Core (port 3000).

---

## 🚢 Deployment (Vercel)

1. **Push this repo to GitHub**
2. **Import to Vercel** at [vercel.com/new](https://vercel.com/new)
3. **Add Environment Variables** in Vercel Dashboard → Settings → Environment Variables:
   - `NEXT_PUBLIC_CORE_API_URL` → TransCredit Core's production URL (e.g., `https://transcredit-core.vercel.app`)
   - `NEXT_PUBLIC_RETURN_URL` → This app's production success page (e.g., `https://demo-shop.vercel.app/success`)
4. **Deploy** → Vercel will auto-build and deploy

> [!IMPORTANT]
> You must deploy **TransCredit Core first** to get its production URL, then set `NEXT_PUBLIC_CORE_API_URL` in Demo Shop's Vercel environment variables.
>
> Also update TransCredit Core's `ALLOWED_ORIGIN` to include Demo Shop's production URL.

---

## 🧪 Testing the Full Flow

1. Start **TransCredit Core** on port `3000`
2. Start **Demo Shop** on port `3001`
3. Start **HotWave Wallet** on port `5173`
4. Visit `http://localhost:3001`
5. Click **"Pay with TransCredit"**
6. You'll be redirected to Core's payment page with a QR code
7. Open HotWave Wallet → Scan QR → Confirm payment
8. You'll be redirected back to `http://localhost:3001/success`

---

## 📁 Project Structure

```
Demo_Shop/
├── app/
│   ├── page.tsx              # Landing page with payment button
│   ├── success/
│   │   └── page.tsx          # Order completion page
│   ├── layout.tsx
│   └── globals.css
├── .env.local.example
├── LICENSE
└── README.md
```

---

## 📄 License

MIT — See [LICENSE](./LICENSE)
