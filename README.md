<div align="center">

<img width="1917" height="986" alt="Screenshot 2026-12-06 093113" src="https://github.com/user-attachments/assets/bb28d06f-2a90-4bf4-8064-a67123f936d6" />


<br/>

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Gemini](https://img.shields.io/badge/Google-Gemini_AI-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**Describe the job in plain words. Get a ready-to-send invoice.**

[Features](#-features) · [How it works](#-how-it-works) · [Architecture](#-architecture) · [Quick start](#-quick-start) · [API](#-api)

</div>

---

## ✨ What is this?

Invoicing is boring. PromptToInvoice makes it a one-liner.

Type something like:

> *"Invoice Acme Studio for a logo design at $450 and a 2-day landing page at $1,200, due in 30 days, 10% tax"*

Gemini turns it into a structured invoice: client, line items, dates, tax. You review it, tweak it, add your logo and signature, and export a clean PDF.

## 🚀 Features

| | |
|---|---|
| 🤖 **AI invoice generation** | Paste free text, get a full draft invoice in seconds |
| ✏️ **Full editor** | Edit items, quantities, prices, tax and dates by hand |
| 🏢 **Business profile** | Save your details, logo, stamp and signature once, reuse everywhere |
| 📄 **Print / PDF export** | Clean print layout, save as PDF straight from the browser |
| 📊 **Dashboard** | Total invoices, paid vs unpaid amounts, paid rate at a glance |
| 💱 **Multi-currency** | USD and EUR, with tax ID support (EIN / VAT) |
| 🔖 **Status tracking** | Draft, unpaid, paid, overdue |
| 🔐 **Secure accounts** | Email + password, bcrypt hashing, JWT sessions |
| 🛡️ **Model fallback** | If one Gemini model fails or times out, the next one is tried automatically |
| 📱 **Responsive** | Works on desktop and mobile |

## 🔄 How it works

```mermaid
flowchart LR
    A([💬 Type a prompt]) --> B[🤖 Gemini parses it]
    B --> C[📝 Draft invoice<br/>client · items · tax · dates]
    C --> D{Review & edit}
    D --> E[💾 Save to MongoDB]
    E --> F[📄 Preview and print as PDF]
    E --> G[📊 Dashboard stats]

    style A fill:#4f46e5,color:#fff,stroke:none
    style B fill:#0891b2,color:#fff,stroke:none
    style C fill:#eef2ff,stroke:#4f46e5
    style F fill:#16a34a,color:#fff,stroke:none
    style G fill:#16a34a,color:#fff,stroke:none
```

### What happens when you hit "Generate"

```mermaid
sequenceDiagram
    autonumber
    actor U as User
    participant FE as Next.js frontend
    participant API as Express API
    participant G as Gemini

    U->>FE: Paste invoice text
    FE->>API: POST /api/ai/generate (JWT)
    API->>API: Check token, build strict JSON prompt
    loop Try each model until one works
        API->>G: generateContent(model, prompt)
        G-->>API: JSON text or error
    end
    API->>API: Extract and validate JSON
    API-->>FE: Invoice draft
    FE-->>U: Pre-filled editor
```

## 🏗️ Architecture

```mermaid
flowchart TB
    subgraph Client["🖥️ Frontend · Next.js 16 + React 19 + Tailwind"]
        L[Landing page]
        AU[Login / Signup]
        DB[Dashboard]
        CI[Create / Edit Invoice]
        IP[Invoice Preview]
        BP[Business Profile]
    end

    subgraph Server["⚙️ Backend · Node.js + Express 5"]
        MW[requireAuth<br/>JWT middleware]
        R1[/api/auth/]
        R2[/api/invoices/]
        R3[/api/businessProfile/]
        R4[/api/ai/]
        UP[(uploads/<br/>logo · stamp · signature)]
    end

    subgraph Ext["☁️ Services"]
        M[(MongoDB)]
        GM[Google Gemini]
    end

    Client -->|REST + Bearer token| MW
    MW --> R1 & R2 & R3 & R4
    R1 & R2 & R3 --> M
    R3 --> UP
    R4 --> GM
```

### Data model

```mermaid
erDiagram
    USER ||--o| BUSINESS_PROFILE : has
    USER ||--o{ INVOICE : creates
    INVOICE ||--|{ ITEM : contains

    USER {
        string name
        string email UK
        string passwordHash
    }
    BUSINESS_PROFILE {
        string businessName
        string email
        string taxId "EIN or VAT"
        string logoUrl
        string stampUrl
        string signatureUrl
        number defaultTaxPercent
    }
    INVOICE {
        string invoiceNumber
        string issueDate
        string dueDate
        string currency "USD or EUR"
        string status "draft, unpaid, paid, overdue"
        number subtotal
        number tax
        number total
    }
    ITEM {
        string description
        number qty
        number unitPrice
    }
```

### Invoice statuses

```mermaid
stateDiagram-v2
    [*] --> Draft: New invoice
    Draft --> Unpaid: Mark as unpaid
    Unpaid --> Paid: Mark as paid
    Unpaid --> Overdue: Mark as overdue
    Overdue --> Paid: Mark as paid
```

## 🧰 Tech stack

```mermaid
pie showData title Source code split (lines)
    "React components (JSX)" : 7208
    "Backend (Node.js)" : 1629
    "Styles (CSS)" : 606
```

| Layer | Tools |
|---|---|
| Frontend | Next.js 16, React 19, Tailwind CSS, Lucide icons |
| Backend | Node.js, Express 5, Mongoose 9, Multer |
| Auth | bcryptjs, JSON Web Tokens |
| AI | Google Gemini via `@google/genai` |
| Database | MongoDB |

## ⚡ Quick start

**You need:** Node.js 18+, a MongoDB database (local or Atlas), and a free [Gemini API key](https://aistudio.google.com).

```bash
# 1. Clone
git clone https://github.com/TalhaAlvi1/PromptToInvoice.git
cd PromptToInvoice

# 2. Install everything
npm run install:all

# 3. Add your keys
cp backend/.env.example backend/.env
# then open backend/.env and fill in the values

# 4. Run frontend and backend together
npm run dev
```

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:4000 |

### Environment variables (`backend/.env`)

| Variable | Required | What it does |
|---|---|---|
| `JWT_SECRET` | ✅ | Signs login tokens. Use a long random string |
| `MONGODB_URI` | ✅ | MongoDB connection string |
| `GEMINI_API_KEY` | ✅ | Powers AI invoice generation |
| `GEMINI_MODEL` | optional | Try this model first |
| `GEMINI_TIMEOUT_MS` | optional | Per-model timeout, default 30000 |

## 🌐 API

All routes except register and login need `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Create account |
| `POST` | `/api/auth/login` | Log in, get a token |
| `GET` | `/api/auth/me` | Current user |
| `GET` | `/api/invoices` | List your invoices |
| `GET` | `/api/invoices/:id` | Get one invoice |
| `POST` | `/api/invoices` | Create invoice |
| `PUT` | `/api/invoices/:id` | Update invoice |
| `DELETE` | `/api/invoices/:id` | Delete invoice |
| `GET` | `/api/businessProfile/me` | Get your business profile |
| `POST` | `/api/businessProfile` | Create profile (logo, stamp, signature upload) |
| `PUT` | `/api/businessProfile/:id` | Update profile |
| `POST` | `/api/ai/generate` | Turn a text prompt into an invoice draft |

## 📁 Project structure

```
PromptToInvoice/
├── backend/
│   ├── config/         # MongoDB connection
│   ├── controllers/    # Auth, invoices, business profile
│   ├── middleware/     # JWT auth guard
│   ├── models/         # User, Invoice, BusinessProfile
│   ├── routes/         # REST + AI routes
│   └── server.js
├── frontend/
│   ├── app/            # Next.js app router pages
│   ├── components/     # Dashboard, CreateInvoice, InvoicePreview...
│   ├── context/        # Auth provider
│   └── public/
├── assets/             # README images
└── package.json        # Root scripts (install:all, dev)
```

## 🗺️ Roadmap

- [ ] Email invoices and payment reminders
- [ ] Stripe payment links
- [ ] More currencies
- [ ] Recurring invoices
- [ ] Docker setup

## 🔒 Security notes

- Never commit `backend/.env`. It is already in `.gitignore`.
- Passwords are hashed with bcrypt and never stored in plain text.
- AI routes need a logged-in user, so strangers can't burn your Gemini quota.

## 🤝 Contributing

Ideas and pull requests are welcome. Open an issue first for big changes.

## 📝 License

MIT. See [LICENSE](LICENSE).

---

<div align="center">

Built by [**Talha Alvi**](https://github.com/TalhaAlvi1)

⭐ If this helped you, a star on the repo means a lot.

</div>
