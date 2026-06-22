# StackPilot — AI Cloud-Architecture Assistant

StackPilot is an interactive web-based helper designed to estimate, analyze, and optimize monthly cloud infrastructure costs. Users can input their application specs (MAUs, storage sizes, DB type, compute layers) and immediately get a visual comparison of a standard "default" architecture versus a cost-optimized alternative, along with a breakdown of recommended services.

---

## Architecture Overview

```
                      +-----------------------------+
                      |                             |
                      |    React + Vite Frontend    |
                      |       (Tailwind CSS)        |
                      |                             |
                      +---+---------------------+---+
                          |                     |
          1. Authenticate |                     | 2. CRUD Pipelines
          with Supabase   |                     |    via Client SDK
          Auth            v                     v
                +---------+-------+     +-------+---------+
                |                 |     |                 |
                |  Supabase Auth  |     |  PostgreSQL DB  |
                |    (GoTrue)     |     |  (With RLS)     |
                |                 |     |                 |
                +-----------------+     +-----------------+
                         ^                       ^
                         |                       |
                         +-----------+-----------+
                                     |
                                     | Managed inside
                                     | Supabase Platform
```

*   **Frontend**: Built with React, TypeScript, and Vite. Staged and hosted as a static Single Page App. Styled dynamically using Tailwind CSS.
*   **Backend & DB (Supabase)**:
    *   **Supabase Auth** handles user signup, login, session validation, and issues JWTs.
    *   **Postgres Database** stores saved configurations. Security is maintained client-side using Row Level Security (RLS) policies checking `auth.uid() = user_id`.
*   **Deployment**: Hosted on **Netlify** with custom environmental variables mapped to the Supabase endpoint.
*   **CI/CD Pipeline**: Configured via **GitHub Actions** to compile TypeScript and run production build tests automatically on every branch commit or pull request.

---

## Entity Relationship Diagram (ERD)

The database links Supabase Auth metadata records to public user pipeline configurations.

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

## Installation & Setup

Follow these steps to run the application in a local development environment.

### Prerequisites
*   Node.js (v18 or higher recommended)
*   npm (v9 or higher)
*   A free Supabase account

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/stackpilot.git
cd stackpilot
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a `.env` file in the root directory by copying the sample template:
```bash
cp .env.example .env
```
Open `.env` and fill in your Supabase connection parameters:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anonymous-public-api-key
```

### 4. Database Setup
1.  Log in to your [Supabase Dashboard](https://supabase.com).
2.  Create a new project.
3.  Navigate to the **SQL Editor** in the left sidebar.
4.  Copy the migration SQL schema from `supabase/migrations/20260622_create_pipelines_table.sql` and run it to create the `pipelines` table and configure Row Level Security.

### 5. Run the Local Development Server
```bash
npm run dev
```
Open the browser link displayed in your terminal (typically `http://localhost:5173`) to view the application.

---

## Usage Guide

1.  **Register/Login**: Open the application. Sign up for an account using your email and password, or log in if you already have one.
2.  **Configure Workload Requirements**:
    *   Adjust the **Monthly Active Users (MAUs)** slider.
    *   Input the required **File Storage (GB)**.
    *   Select the **Compute Workload Type** (e.g., Static Hosting, Light API Server, or Heavy Processing).
    *   Choose the **Database Model** (Relational or Document-based).
3.  **View Architecture Analysis**: Observe the live price charts updating. View the "Default Architecture" side-by-side with the "Optimized Architecture" to see where cost savings originate.
4.  **Save Your Architecture**: Enter a name for your pipeline in the form input (e.g., "Production Landing Page") and click **Save Pipeline**.
5.  **Manage Pipelines (CRUD)**:
    *   View your saved architectures list on the Dashboard.
    *   Click on a saved pipeline to load its parameters back into the form.
    *   Change parameters and click **Save** (runs an update).
    *   Click **Delete** next to any entry to remove it permanently.

---

## Deployment Notes

This project is optimized for deployment on **Netlify**.

### Deploying manually or linking GitHub:
1.  Log in to [Netlify](https://netlify.com) and click **Add New Site** -> **Import from an existing project**.
2.  Select your GitHub repository.
3.  Configure the build parameters:
    *   **Build command**: `npm run build`
    *   **Publish directory**: `dist`
4.  Under **Environment Variables**, add:
    *   `VITE_SUPABASE_URL` (matching your Supabase project URL)
    *   `VITE_SUPABASE_ANON_KEY` (matching your Supabase anonymous API key)
5.  Deploy the site. Netlify will rebuild the application whenever changes are pushed to your linked branch.

Live Deployment URL: [LIVE_URL](https://stackpilot.netlify.app)
