# StackPilot — AI Cloud Architecture Assistant

> **🚀 Live App → [https://stackpilot-yash.netlify.app](https://stackpilot-yash.netlify.app)**

StackPilot is an interactive, cost-focused cloud architecture assistant. Input your workload specs (monthly requests, storage, team size, SLA) and instantly get a tailored, cost-optimized cloud stack with a side-by-side comparison against the AWS default baseline — including a step-by-step deployment pathway.

---

## 🌐 Live Links

| Resource | URL |
|----------|-----|
| **Production App** | [https://stackpilot-yash.netlify.app](https://stackpilot-yash.netlify.app) |
| **Netlify Dashboard** | [https://app.netlify.com/projects/stackpilot-yash](https://app.netlify.com/projects/stackpilot-yash) |
| **GitHub Repo** | [FAU-AI-HootCamp-Summer-2026/week2-Yaswanth-Kotipalli](https://github.com/FAU-AI-HootCamp-Summer-2026/week2-Yaswanth-Kotipalli) |

---

## ✨ Features

- **🔍 Explore Page** — 8 pre-built real-world stacks (SaaS MVP, E-commerce, AI/ML, Data Pipeline, Mobile Backend, High-Scale API, Enterprise SaaS, Static Blog)
- **📋 Requirements Configurator** — Workload type, monthly requests, storage, team size, SLA requirement, region, and optional services (auth, DB, monitoring, email)
- **💡 Recommender Engine** — Deterministic engine using real 2025 pricing from 20+ providers (Vercel, Render, Railway, Cloudflare, Modal, Replicate, Supabase, Neon, PlanetScale, Backblaze, Resend, Sentry, etc.)
- **📊 4-Tab Results View**:
  - **Overview** — Services with pros/cons and pricing links
  - **Architecture** — Visual layered stack diagram
  - **Deployment Pathway** — Expandable step-by-step deploy guide with time estimates and docs links
  - **vs Default** — Side-by-side comparison table + annual cost projection
- **💾 Saved Pipelines** — Sign in to save, edit, and delete your architectures
- **🗺️ Flow Diagrams** — Full Mermaid diagrams in [`diagrams.md`](./diagrams.md)

---

## Architecture Overview

```mermaid
graph TB
    subgraph Browser ["🌐 Browser (React 19 + Tailwind v4)"]
        UI[React UI]
        CTX[AuthContext / Supabase Session]
        REC[Recommender Engine\nDeterministic JS — real 2025 pricing]
    end

    subgraph Edge ["☁️ Netlify Edge / CDN"]
        CDN[Global CDN\n330+ PoPs]
    end

    subgraph Supabase ["🗄️ Supabase (BaaS)"]
        AUTH[Auth — JWT + RLS]
        PG[Postgres DB — RLS Policies]
    end

    subgraph GitHub ["🔧 GitHub"]
        REPO[main branch]
        CI[GitHub Actions CI]
    end

    UI -- REST --> AUTH
    UI -- PostgREST --> PG
    PG -- RLS check --> AUTH
    CDN -- serves --> UI
    CI -- auto-deploy --> CDN
    REPO --> CI
```

---

## Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    "auth.users" ||--o{ "public.pipelines" : owns
    "auth.users" {
        uuid id PK
        string email
    }
    "public.pipelines" {
        uuid id PK
        uuid user_id FK
        string name
        jsonb requirements
        jsonb recommended_services
        numeric default_cost
        numeric optimized_cost
        timestamp created_at
        timestamp updated_at
    }
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite 8, Tailwind CSS v4 |
| **Backend / DB** | Supabase (Postgres + Auth + RLS) |
| **Recommender** | Deterministic JS engine — real 2025 pricing |
| **Hosting** | Netlify (CDN, SPA redirects) |
| **CI/CD** | GitHub Actions + Netlify auto-deploy |
| **Auth** | Supabase GoTrue (JWT) |

---

## Supported Workload Types

| Type | Budget Tier | Performance Tier | Enterprise Tier |
|------|------------|-----------------|----------------|
| **Web App** | Render Starter ($7) | Render Standard ($25) | Railway Pro ($20) |
| **API / Backend** | Cloudflare Workers Free ($0) | CF Workers Paid ($5) | Fly.io ($6) |
| **Static Site** | Vercel Hobby ($0) | Vercel Pro ($20) | CF Pages ($20) |
| **Data Pipeline** | Modal CPU ($12) | Modal GPU A10G ($90) | Prefect Cloud ($100) |
| **ML Inference** | Replicate ($20) | Modal A100 ($200) | Together AI ($500) |
| **E-commerce** | Vercel Pro + Edge ($20) | Shopify Plus ($2000) | Medusa + Railway ($40) |
| **Mobile Backend** | Supabase Free ($0) | Supabase Pro ($25) | Firebase Blaze ($50) |

---

## Installation & Setup

### Prerequisites
- Node.js v18+
- npm v9+
- A free [Supabase](https://supabase.com) account

### 1. Clone the Repository
```bash
git clone https://github.com/FAU-AI-HootCamp-Summer-2026/week2-Yaswanth-Kotipalli.git
cd week2-Yaswanth-Kotipalli
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
```bash
cp .env.example .env
```
Edit `.env`:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 4. Database Setup
1. Log in to [Supabase Dashboard](https://supabase.com)
2. Open **SQL Editor** and run the migration:
   `supabase/migrations/20260622000001_create_pipelines.sql`

### 5. Run Locally
```bash
npm run dev
# → http://localhost:5173
```

---

## Deployment

### Netlify (Production)
Deployed at **[https://stackpilot-yash.netlify.app](https://stackpilot-yash.netlify.app)**

```bash
npm run build          # builds to dist/
netlify deploy --prod --dir=dist
```

Environment variables to set in Netlify dashboard:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Auto-push Script
Changes are automatically committed and pushed every 90 seconds:
```bash
bash scripts/autopush.sh
```

---

## Usage Guide

1. **Explore** — Browse 8 pre-built stacks on the Explore page (no login required)
2. **Configure** — Click _+ New pipeline_ and fill in your workload requirements
3. **Analyze** — View the 4-tab results: Overview, Architecture, Pathway, and Comparison
4. **Save** — Sign in and save your pipeline to revisit later from the Dashboard
5. **Manage** — Edit or delete saved pipelines from the Dashboard

---

## Flow Diagrams

See [`diagrams.md`](./diagrams.md) for 10 Mermaid diagrams covering:
- Overall application flow
- Authentication sequence (JWT + RLS)
- Recommender engine decision tree
- Compute & database provider selection matrices
- CRUD operations with Supabase RLS
- Deployment pathway phases
- Technology architecture

---

*Built for FAU AI HootCamp Summer 2026 — Week 2*
