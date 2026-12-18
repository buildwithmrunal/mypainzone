# MY PAIN ZONE® — Firebase Hosting, Admin Portal & Security Guide

> **Who this guide is for:** Store owners, developers, and maintainers of MY PAIN ZONE®.  
> It explains in plain English how the **public storefront**, **admin portal subdomain**, **Firebase database**, **costing**, and **security protections** work together—plus exact steps to launch live.

---

## 1. The Big Picture (How Everything Fits Together)

Instead of running and paying for a heavy backend API server, our architecture uses **two clean static websites** connected to **one shared Firebase project**:

| Part | URL | Built From | Outputs To | What It Does |
|---|---|---|---|---|
| **Public Storefront** | `https://yourdomain.com` | `src/app/` | `out/` | Shop, product pages, WhatsApp checkout, newsletter form |
| **Admin Portal** | `https://admin.yourdomain.com` | `admin/src/app/` | `admin/out/` | Protected dashboard for Orders, Products, Inquiries, CMS & WhatsApp templates |
| **Shared Firebase Layer** | — | `src/lib/firebase/` | Shared by both | Single Firebase App, Auth, and Cloud Firestore database |

### Key Design Decisions (In Simple Terms)
- **Why Cloud Firestore instead of Realtime Database?**  
  Firestore already supports real-time dashboard updates while offering much better querying, filtering, and security rules for orders, products, and leads.
- **Why no separate backend API server?**  
  Both apps talk directly to Firebase Auth & Firestore using strict Security Rules (`firestore.rules`). You only need to add **Firebase Cloud Functions** later if you want secret/expiring/usage-limited promo codes or payment webhooks.
- **Why keep `out/` and `admin/out/` separate?**  
  Public visitors never download admin code, and `https://admin.yourdomain.com/` loads the Admin Portal cleanly at `/` (with `noindex, nofollow` so Google never indexes it).
- **Is [server.mjs](../server.mjs) still used?**  
  Only if you deploy on **Render Web Service** (where `server.mjs` routes `yourdomain.com` → `out/` and `admin.yourdomain.com` → `admin/out/`, plus blocks direct `/media/*` hotlinking). If you deploy on **Firebase Hosting Multi-Site + Cloudflare**, you do not need `server.mjs` at all.

---

## 2. Recommended Stack & Monthly Cost

**Recommended Production Stack:**  
**Firebase Hosting (Multi-Site)** + **Cloudflare (Free DNS/CDN)** + **Firebase Auth & Firestore** + **Firebase App Check**

| Service | Why We Use It | Starting Cost | Always On? |
|---|---|---|---|
| **Domain Name** | Custom domain (`yourdomain.com` + `admin.`) | ~\$10–\$15 / year | Yes |
| **Cloudflare (Free)** | DDoS protection, rate limiting, `/media/*` hotlink protection | **\$0 / month** | Yes |
| **Firebase Hosting** | Hosts both `public` and `admin` targets on Google's CDN | **\$0 / month** | **Yes (never sleeps)** |
| **Firebase Auth** | Admin login (Email/Password + Google Sign-In) | **\$0 / month** | Yes |
| **Cloud Firestore** | Stores orders, products, inquiries, CMS config, audit logs | **\$0 / month** *(50K reads / 20K writes/day free)* | Yes |
| **Firebase App Check** | Stops bots from abusing Firestore outside your real website | **\$0 / month** | Yes |
| *(Alternative)* **Render Free** | Node static server (`server.mjs`) without Cloudflare | \$0 / month *(sleeps after 15m idle)* | No (\$7/mo for always-on) |

---

## 3. Security: Are Any Secrets Exposed? Can Someone Abuse Firebase?

### Are `NEXT_PUBLIC_FIREBASE_*` Keys Safe in Frontend Code?
**Yes.** Values like `apiKey`, `authDomain`, `projectId`, and `appId` are **public identifiers**, not secret server passwords. Firebase intentionally requires them in browser apps.

> **Never put private secrets in `NEXT_PUBLIC_*`:**  
> Service Account JSON files, payment gateway secret keys (e.g. Razorpay secret), or webhook secrets must stay strictly server-side (in **Firebase Cloud Functions** secrets).

### How Our Data & Quota Are Protected (5-Layer Defense)
1. **Firestore Security Rules ([firestore.rules](../firestore.rules)):**
   - `orders`, `dashboard_metrics`, `audit_logs`, and `inquiries` reads are **locked to verified active admins only**.
   - `admins/{uid}` writes are **completely blocked from browsers** so no attacker can grant themselves admin rights.
   - Public `inquiries` submissions (newsletter/leads) strictly validate allowed fields (`hasOnly`) and text length limits.
   - Unmatched paths are **denied by default**.
2. **Firebase App Check (reCAPTCHA v3):**
   - Verifies that Firestore requests come from your real website and blocks automated scripts/bots trying to burn your daily write quota.
3. **API Key HTTP Referrer Restrictions:**
   - Restrict your Firebase Web API key in Google Cloud Console so it only works on `yourdomain.com`, `admin.yourdomain.com`, and `localhost`.
4. **Cloudflare (Free Tier):**
   - Absorbs DDoS floods, filters malicious bots, and blocks direct URL hotlinking to `/media/*` before requests reach Firebase.
5. **Google Cloud Billing Budget Alert:**
   - If you use the Firebase **Blaze** plan, set a low billing alert (e.g., **\$5/month**) in Google Cloud Billing for complete peace of mind.

---

## 4. Step-by-Step Deployment Guide (Firebase Hosting Multi-Site)

### Step 1: Create & Configure Your Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/) and create one project (e.g., `mypainzone-prod`).
2. Enable **Cloud Firestore** (choose your nearest region, e.g. `asia-south1` Mumbai) and **Authentication** (enable **Email/Password** and **Google**).
3. Register a **Web App** in Project Settings and copy the config values into `.env.local` (or CI build env) using [`.env.example`](../.env.example) as your template.
4. Go to **Authentication → Settings → Authorized domains** and add:
   - `yourdomain.com`
   - `admin.yourdomain.com`
   - `localhost` *(for local testing)*

### Step 2: Create Your First Admin User
1. In **Authentication → Users**, click **Add user** (e.g. `admin@yourdomain.com`) and copy the **User UID**.
2. In **Firestore Database**, create a collection named `admins` and a document whose **Document ID = `<User UID>`**:
   ```json
   {
     "email": "admin@yourdomain.com",
     "displayName": "Founder",
     "role": "super_admin",
     "active": true,
     "createdAt": "<Server Timestamp>"
   }
   ```

### Step 3: Set Up Multi-Site Targets & Deploy
From inside the `mypainzone/` folder:

```bash
# 1. Log in to Firebase CLI and select your project
npx -y firebase-tools@latest login
npx -y firebase-tools@latest use <your-firebase-project-id>

# 2. Create the second Hosting site for the admin subdomain (one-time)
npx -y firebase-tools@latest hosting:sites:create <your-project-id>-admin

# 3. Link both targets defined in firebase.json
npx -y firebase-tools@latest target:apply hosting public <your-project-id>
npx -y firebase-tools@latest target:apply hosting admin <your-project-id>-admin

# 4. Build both static sites (out/ and admin/out/)
npm install
npm run build

# 5. Deploy Security Rules + Both Hosting Sites
npx -y firebase-tools@latest deploy --only firestore:rules,hosting
```

### Step 4: Connect Domains & Cloudflare DNS
1. In **Firebase Console → Hosting**, connect:
   - `yourdomain.com` (and `www.yourdomain.com`) → `public` site
   - `admin.yourdomain.com` → `admin` site
2. Copy the DNS records (`TXT` verification + `A` records) provided by Firebase into **Cloudflare DNS**.
3. In **Cloudflare**, turn **Proxy ON** (or use **Scrape Shield → Hotlink Protection** + a WAF rule blocking `/media/*` requests where `Sec-Fetch-Site` is `none` or `cross-site`) so storefront images load on your pages while direct image URL pastes return `403`.
4. *(Recommended)* Enable **Firebase App Check** (reCAPTCHA v3) in Firebase Console and enforce it on Cloud Firestore once verified.

---

## 5. Useful Commands & Local Development

| Command | Purpose |
|---|---|
| `npm run dev` | Run public storefront locally at `http://localhost:3000` |
| `npm run dev:admin` | Run admin portal locally at `http://localhost:3001` |
| `npm run typecheck` | Typecheck both root (`src/`) and admin (`admin/src/`) |
| `npm run build` | Sync media assets and build both `out/` and `admin/out/` |
| `npm start` | Run [server.mjs](../server.mjs) locally on `PORT` (`10000`) to test subdomain routing |

For deep technical module details, also see [admin-subdomain-architecture.md](./admin-subdomain-architecture.md) and [whatsapp-templates.md](./whatsapp-templates.md).
