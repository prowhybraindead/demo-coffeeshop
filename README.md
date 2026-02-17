# Demo Shop — Merchant Simulation

**Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS

Demo Shop is a 3rd-party merchant simulation that demonstrates how to integrate with the TransCredit payment gateway. It sells "Premium Coffee" for 30,000 VND and uses the TransCredit API to process payments.

---

## ✨ Features

- **Product Landing Page** — Beautiful coffee shop page with "Pay with TransCredit" button
- **TransCredit Integration** — Calls the Core API to create a payment transaction
- **Success Page** — Displays order completion after successful payment

---

## 🔗 How the Integration Works

```
1. User clicks "Pay with TransCredit"
2. Demo Shop calls POST http://localhost:3000/api/external/transaction
   Body: { amount: 30000, orderInfo: "...", returnUrl: "http://localhost:3001/success", apiKey: "TRANS_KEY_V1" }
3. Core returns { paymentUrl: "http://localhost:3000/pay/[trxId]" }
4. Demo Shop redirects user to the paymentUrl
5. User scans QR with HotWave Wallet → payment completes
6. Core redirects user back to returnUrl → /success page
```

---

## 🔥 Firebase Setup

> Demo Shop does **NOT** need its own Firebase configuration. It only communicates with TransCredit Core via HTTP API.

**Prerequisite:** Make sure TransCredit Core (`localhost:3000`) is running.

---

## ⚙️ Environment Variables

No environment variables are required for Demo Shop. The API endpoint and key are configured in the source code:

- **API Endpoint:** `http://localhost:3000/api/external/transaction`
- **API Key:** `TRANS_KEY_V1`

---

## 🚀 Installation & Running

```bash
# Install dependencies
npm install

# Start the development server (port 3001)
npm run dev -- -p 3001
```

The shop will be available at: **http://localhost:3001**

> ⚠️ **Important:** Run with `-p 3001` to avoid port conflict with TransCredit Core (port 3000).

---

## 🧪 Testing the Full Flow

1. Start **TransCredit Core** on port `3000`
2. Start **Demo Shop** on port `3001`
3. Start **HotWave Wallet** on port `5173`
4. Visit `http://localhost:3001`
5. Click **"Pay with TransCredit"**
6. You'll be redirected to the Core payment page with a QR code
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
├── LICENSE
└── README.md
```

---

## 📄 License

MIT — See [LICENSE](./LICENSE)
