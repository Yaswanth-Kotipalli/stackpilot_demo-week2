# StackPilot Project Plan: AI Cloud-Architecture Assistant

## Concept & Problem Statement

### Concept
**StackPilot** is an interactive, cost-focused cloud-architecture assistant. It helps developers and architects estimate, compare, and optimize cloud services based on specific application requirements. By inputting workload parameters (such as traffic, compute needs, and storage), the user receives a tailored, cost-optimized cloud stack, featuring a comparison between a standard "default" architecture and a cost-optimized alternative.

### Problem Solved
Designing cloud architectures is a complex, error-prone task. Developers and startups often face:
*   **Pricing Complexity**: Cloud providers (AWS, GCP, Azure) have convoluted, multi-dimensional pricing tiers (eg. compute hours, storage classes, data egress, request counts) that make manual budgeting difficult.
*   **Overprovisioning**: Out of caution, teams frequently select oversized VM instances or managed services, leading to massive financial waste.
*   **Architecture Choice Paralysis**: Deciding between serverless (eg. Vercel, AWS Lambda), traditional VMs (eg. EC2, DigitalOcean), or hybrid configurations is challenging without an automated tool to compare options.

StackPilot solves this by modeling standard workload inputs, matching them to specific services and pricing sheets, and automatically recommending a cost-optimized deployment stack.

---

## Prototype Scope

For the initial prototype, StackPilot will implement the following features:
1.  **User Authentication**: User registration, login, and session persistence using Supabase Auth.
2.  **Architecture Configurator Form**: A structured questionnaire capturing essential workload parameters:
    *   Expected monthly active users (MAUs).
    *   File storage requirements (GB).
    *   Database transaction volume / type (Relational vs. Document).
    *   Compute load characteristics (Static frontend, light API, or heavy background processing).
3.  **Deterministic Recommendation Engine**: An algorithmic mapping module that translates these requirements into a concrete list of recommended services (e.g., Supabase Postgres, Vercel frontend, AWS S3 file storage) with computed cost tiers.
4.  **Cost Dashboard & Comparison Visuals**: An interactive breakdown of the monthly costs comparing a standard default cloud architecture (e.g., enterprise-grade VMs and managed DBs) to an optimized stack, highlighting total monthly savings.
5.  **Saved Pipelines (CRUD)**: Authorized users can save their configurations (pipelines) with names, recall them, edit/update requirements to see updated estimates, and delete saved architectures.
6.  **Responsive Dashboard**: A UI tailored to desktop and mobile layouts using React, Tailwind CSS, and headless components.

---

## Data Model

StackPilot utilizes Supabase for database storage and user authentication.

### Authentication
*   Managed by Supabase Auth (`auth.users`).
*   Stores credentials, emails, and metadata, providing JWTs for secure access to PostgreSQL.

### Database Tables

#### `public.pipelines`
Stores the saved architecture configurations.

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `uuid` | `PRIMARY KEY`, `DEFAULT gen_random_uuid()` | Unique identifier for each pipeline. |
| `user_id` | `uuid` | `FOREIGN KEY REFERENCES auth.users(id)`, `NOT NULL`, `DEFAULT auth.uid()` | Owner of the pipeline (associates pipeline with a specific user). |
| `name` | `text` | `NOT NULL` | User-defined name for the pipeline. |
| `requirements` | `jsonb` | `NOT NULL` | Structured input parameters (e.g., `{"mau": 50000, "storage_gb": 100, "compute": "light_api"}`). |
| `recommended_services` | `jsonb` | `NOT NULL` | Calculated service items representing the optimized stack (e.g., `[{"provider": "Vercel", "service": "Frontend Hosting", "cost": 0}, {"provider": "Supabase", "service": "PostgreSQL", "cost": 25}]`). |
| `default_cost` | `numeric` | `NOT NULL`, `CHECK (default_cost >= 0)` | Overall estimated monthly cost of the standard, unoptimized default architecture. |
| `optimized_cost` | `numeric` | `NOT NULL`, `CHECK (optimized_cost >= 0)` | Overall estimated monthly cost of the recommended, optimized architecture. |
| `created_at` | `timestamp with time zone` | `DEFAULT now()` | Creation timestamp. |
| `updated_at` | `timestamp with time zone` | `DEFAULT now()` | Last update timestamp. |

---

## Key Design Decisions

### 1. Why Supabase?
Supabase was chosen as the backend-as-a-service (BaaS) for StackPilot due to:
*   **Rapid Development**: Provides instant PostgreSQL database creation, RESTful APIs automatically generated from schemas (PostgREST), and user management out-of-the-box.
*   **Relational Strength**: Unlike Firebase (NoSQL-centric), Supabase runs on Postgres, which supports complex data integrity constraints, relational queries, and standard schemas.
*   **Developer Experience**: Enables a serverless React frontend where developers interact with the DB directly via the Supabase JS SDK, bypassing the need to write and deploy a separate Node/Express backend.

### 2. Why Row Level Security (RLS)?
Security is enforced directly at the database layer using Postgres Row Level Security (RLS) policies:
*   **Security-by-Default**: Prevents clients from fetching, updating, or deleting other users' pipelines by leveraging Supabase Auth JWTs.
*   **Decoupled Logic**: Authorization rules are declared inside database migration scripts, guaranteeing security even if front-end code is modified or bypassed.
*   **Simplified Rules**: Write policies such as `user_id = auth.uid()` to secure all CRUD operations natively.

### 3. Recommender Engine: Deterministic vs. LLM
For the initial prototype, the recommender engine is **strictly deterministic**:
*   **Reliability & Predictability**: Cloud costs are mathematical. A rule-based calculator maps specific traffic/storage figures to real provider price brackets (e.g., AWS S3 standard tier is $0.023/GB, Supabase Pro is $25/mo). LLMs can introduce hallucinations, arithmetic errors, and inconsistent architecture recommendations.
*   **Cost Control**: Calculating recommendations client-side or in simple local code avoids API latency and token fees.
*   **Future Scope**: Natural-Language Requirements Parsing (using LLMs to convert a user description like *"I need a blog with about 100k views a month and image uploads"* into a structured JSON requirements block) will be added as a future step, but the final recommendation step will remain deterministic for accuracy.
