# StackPilot — Flow Diagrams

> Generated Mermaid diagrams covering all major flows in the StackPilot AI Cloud Architecture Assistant.

---

## 1. Overall Application Flow

```mermaid
flowchart TD
    A([User visits app]) --> B{Authenticated?}
    B -- No --> C[Explore Page\npre-built stacks]
    B -- No --> D[Sign In / Sign Up]
    D --> E{Auth success?}
    E -- No --> D
    E -- Yes --> F[Dashboard]
    C -- Click stack --> G[View Stack Results]
    G --> H{Signed in?}
    H -- No --> D
    H -- Yes --> I[Save Pipeline]
    B -- Yes --> F
    F --> J[New Pipeline]
    F --> K[Edit Pipeline]
    F --> L[Delete Pipeline]
    J --> M[Requirements Form]
    K --> M
    M --> N[Recommender Engine]
    N --> O[Results View]
    O --> P{Save?}
    P -- Yes --> I
    P -- No --> M
    I --> F
```

---

## 2. Authentication Flow

```mermaid
sequenceDiagram
    actor U as User
    participant FE as React Frontend
    participant SA as Supabase Auth
    participant DB as Supabase Postgres

    U->>FE: Enter email + password
    FE->>SA: signInWithPassword(email, pw)
    SA-->>FE: JWT access token + refresh token
    FE->>FE: Store session in localStorage
    FE->>DB: All queries include Bearer JWT
    DB->>DB: Validate JWT via auth.uid()
    DB->>DB: Apply RLS policy (user_id = auth.uid())
    DB-->>FE: Return only user's own rows

    note over FE,DB: Refresh token auto-rotates every hour

    U->>FE: Sign out
    FE->>SA: signOut()
    SA-->>FE: Session cleared
    FE->>FE: Redirect to Explore page
```

---

## 3. Recommender Engine Decision Tree

```mermaid
flowchart TD
    IN([User Input]) --> WT[Workload Type]
    IN --> REQ[Monthly Requests]
    IN --> STO[Storage GB]
    IN --> DB{Needs DB?}
    IN --> AUTH{Needs Auth?}
    IN --> MON{Needs Monitoring?}
    IN --> EMAIL{Needs Email?}
    IN --> TEAM[Team Size]
    IN --> SLA[SLA Requirement]

    TEAM & SLA & REQ --> TIER{Pick Tier}
    TIER -- "team > 20\nor SLA = enterprise" --> ENT[Enterprise Tier]
    TIER -- "requests > 500k\nor team > 5" --> PERF[Performance Tier]
    TIER -- "everything else" --> BUD[Budget Tier]

    WT --> COMPUTE[Compute Layer]
    BUD --> COMPUTE
    PERF --> COMPUTE
    ENT --> COMPUTE

    STO --> STOTIER{Storage Tier}
    STOTIER -- "≤ 10 GB" --> STOS[Small]
    STOTIER -- "10–500 GB" --> STOM[Medium]
    STOTIER -- "> 500 GB" --> STOL[Large]

    DB -- Yes --> DBTIER{DB Tier}
    DBTIER -- "≤ 10 GB" --> DBS[Small]
    DBTIER -- "10–100 GB" --> DBM[Medium]
    DBTIER -- "> 100 GB" --> DBL[Large]
    DB -- No --> DBNO[No Database]

    COMPUTE & STOTIER & DBTIER --> CDN[CDN Layer]
    AUTH -- Yes --> AUTHSVC[Auth Service]
    MON -- Yes --> MONSVC[Monitoring]
    EMAIL -- Yes --> EMAILSVC[Email Service]

    CDN & AUTHSVC & MONSVC & EMAILSVC --> SUM[Sum Optimized Cost]
    SUM --> DEF[Compare vs AWS Default]
    DEF --> OUT([Result: services, costs, savings, pathway])
```

---

## 4. Compute Provider Selection Matrix

```mermaid
flowchart LR
    subgraph StaticSite ["Static Site"]
        SS_B[Vercel Hobby\n$0/mo]
        SS_P[Vercel Pro\n$20/mo]
        SS_E[Cloudflare Pages\n$20/mo]
    end

    subgraph WebApp ["Web App"]
        WA_B[Render Starter\n$7/mo]
        WA_P[Render Standard\n$25/mo]
        WA_E[Railway Pro\n$20/mo]
    end

    subgraph API ["API / Backend"]
        API_B[Cloudflare Workers Free\n$0/mo]
        API_P[Cloudflare Workers Paid\n$5/mo]
        API_E[Fly.io Machines\n$6/mo]
    end

    subgraph DataPipeline ["Data Pipeline"]
        DP_B[Modal CPU\n$12/mo]
        DP_P[Modal GPU A10G\n$90/mo]
        DP_E[Prefect Cloud Pro\n$100/mo]
    end

    subgraph MLInference ["ML Inference"]
        ML_B[Replicate Serverless\n$20/mo]
        ML_P[Modal A100\n$200/mo]
        ML_E[Together AI Dedicated\n$500/mo]
    end

    TIER_B[Budget Tier] --> SS_B & WA_B & API_B & DP_B & ML_B
    TIER_P[Performance Tier] --> SS_P & WA_P & API_P & DP_P & ML_P
    TIER_E[Enterprise Tier] --> SS_E & WA_E & API_E & DP_E & ML_E
```

---

## 5. Database Provider Selection

```mermaid
flowchart TD
    NEEDSDB{Needs Database?}
    NEEDSDB -- No --> NONE[No Database\n$0]
    NEEDSDB -- Yes --> SIZE{Storage Size}

    SIZE -- "≤ 10 GB\nSmall" --> S_B[Supabase Free\n$0/mo]
    SIZE -- "≤ 10 GB\nSmall" --> S_P[Supabase Pro\n$25/mo]
    SIZE -- "≤ 10 GB\nSmall" --> S_E[Neon Launch\n$19/mo]
    SIZE -- "≤ 10 GB\nSmall" --> S_D[AWS RDS t3.micro\n$28/mo]

    SIZE -- "10–100 GB\nMedium" --> M_B[Supabase Pro\n$25/mo]
    SIZE -- "10–100 GB\nMedium" --> M_P[Neon Launch\n$19/mo]
    SIZE -- "10–100 GB\nMedium" --> M_E[PlanetScale Scaler\n$39/mo]
    SIZE -- "10–100 GB\nMedium" --> M_D[AWS RDS t3.small\n$55/mo]

    SIZE -- "> 100 GB\nLarge" --> L_B[Neon Scale\n$69/mo]
    SIZE -- "> 100 GB\nLarge" --> L_P[PlanetScale Scaler Pro\n$99/mo]
    SIZE -- "> 100 GB\nLarge" --> L_E[CockroachDB Serverless\n$295/mo]
    SIZE -- "> 100 GB\nLarge" --> L_D[AWS RDS r6g.large\n$180/mo]

    S_B & M_B & L_B --> BUDGET[Budget Tier]
    S_P & M_P & L_P --> PERF[Performance Tier]
    S_E & M_E & L_E --> ENT[Enterprise Tier]
    S_D & M_D & L_D --> DEFAULT[AWS Default Baseline]
```

---

## 6. Pipeline CRUD Operations (Supabase RLS)

```mermaid
sequenceDiagram
    actor U as User
    participant FE as React App
    participant SB as Supabase Client
    participant RLS as Row Level Security
    participant DB as Postgres

    note over RLS,DB: All tables have RLS enabled

    U->>FE: Open Dashboard
    FE->>SB: getPipelines()
    SB->>DB: SELECT * FROM pipelines
    DB->>RLS: Check policy: user_id = auth.uid()
    RLS-->>DB: Filter rows to current user only
    DB-->>FE: Return user's pipelines

    U->>FE: Create new pipeline
    FE->>SB: createPipeline(data)
    SB->>DB: INSERT INTO pipelines (user_id=auth.uid(), ...)
    DB->>RLS: Check INSERT policy
    RLS-->>DB: Allow (user_id matches)
    DB-->>FE: Return new pipeline row

    U->>FE: Delete pipeline
    FE->>SB: deletePipeline(id)
    SB->>DB: DELETE FROM pipelines WHERE id=? AND user_id=auth.uid()
    DB->>RLS: Check DELETE policy
    RLS-->>DB: Allow only if owner
    DB-->>FE: Confirm deletion
```

---

## 7. Deployment Pathway Flow

```mermaid
flowchart LR
    START([Stack Selected]) --> F1

    subgraph Foundation
        F1[Set up repo\n& CI/CD\n~30 min]
        F2[Configure Auth\n1–2 hrs]
    end

    subgraph DataLayer ["Data Layer"]
        D1[Provision DB\n1–3 hrs]
        D2[Configure Storage\n30–60 min]
    end

    subgraph Deploy ["Deployment"]
        DEP[Deploy Compute\n1–2 hrs]
    end

    subgraph Perf ["Performance"]
        CDN[Set up CDN\n& DNS\n30–60 min]
    end

    subgraph Obs ["Observability"]
        MON[Set up Monitoring\n1–2 hrs]
    end

    subgraph Comm ["Communication"]
        EML[Configure Email\n1–2 hrs]
    end

    subgraph Launch
        L[Pre-launch checklist\n& go live\n2–4 hrs]
    end

    F1 --> F2 --> D1 --> D2 --> DEP --> CDN --> MON --> EML --> L
    L --> DONE([Production 🚀])
```

---

## 8. Explore Page Stack Selection

```mermaid
flowchart TD
    EP([Explore Page]) --> GRID[8 Pre-built Stacks]

    GRID --> S1[🚀 SaaS MVP\nRender + Supabase\n~$57/mo]
    GRID --> S2[🛍️ E-commerce\nVercel + Postgres\n~$89/mo]
    GRID --> S3[🤖 AI / ML Product\nModal + Neon\n~$195/mo]
    GRID --> S4[🔄 Data Pipeline\nModal + Neon\n~$120/mo]
    GRID --> S5[📄 Static Blog\nVercel + CF CDN\n$0/mo]
    GRID --> S6[📱 Mobile Backend\nSupabase Free\n~$0/mo]
    GRID --> S7[⚡ High-Scale API\nCF Workers + PlanetScale\n~$140/mo]
    GRID --> S8[🏢 Enterprise SaaS\nRailway + CockroachDB\n~$650/mo]

    S1 & S2 & S3 & S4 & S5 & S6 & S7 & S8 --> VIEW[View Full Stack →]
    VIEW --> RESULTS[Results View\n4 Tabs]
    RESULTS --> TAB1[📊 Overview\nPros & Cons]
    RESULTS --> TAB2[🏗️ Architecture\nLayer Diagram]
    RESULTS --> TAB3[🗺️ Deployment\nPathway Steps]
    RESULTS --> TAB4[⚖️ vs Default\nAWS Comparison]
```

---

## 9. Cost Comparison — Optimized vs AWS Baseline

```mermaid
xychart-beta
    title "Monthly Cost: Optimized Stack vs AWS Default (USD)"
    x-axis ["SaaS MVP", "E-commerce", "AI/ML", "Data Pipeline", "Mobile App", "High-Scale API"]
    y-axis "Cost ($/mo)" 0 --> 700
    bar [57, 89, 195, 120, 25, 140]
    bar [340, 420, 680, 570, 210, 510]
```

---

## 10. Technology Architecture Diagram

```mermaid
graph TB
    subgraph Browser ["🌐 Browser (React 19)"]
        UI[React UI\nTailwind CSS v4]
        CTX[AuthContext\nSupabase Session]
        REC[Recommender Engine\nDeterministic JS]
    end

    subgraph Vercel_Cloudflare ["☁️ Edge / CDN"]
        CDN[Cloudflare CDN\nor Vercel Edge]
    end

    subgraph Supabase ["🗄️ Supabase (BaaS)"]
        AUTH[Auth\nJWT + RLS]
        PG[Postgres DB\nRLS Policies]
        STORE[Object Storage]
        RT[Realtime\nWS Subscriptions]
    end

    subgraph GitHub ["🔧 GitHub"]
        REPO[Source Code\nmain branch]
        CI[GitHub Actions\nCI/CD Pipeline]
    end

    UI -- REST/WS --> AUTH
    UI -- PostgREST API --> PG
    CTX -- JWT --> AUTH
    PG -- RLS check --> AUTH
    REC -- pure JS --> UI
    CDN -- serves --> UI
    CI -- deploys to --> CDN
    REPO --> CI
    STORE -- presigned URLs --> UI
    RT -- websocket --> UI
```

---

*Last updated: auto-committed by StackPilot CI on every push to `main`.*
