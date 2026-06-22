# StackPilot Build Steps

This guide outlines the step-by-step implementation plan for StackPilot. Each step builds on top of the previous one and finishes with a verification checkpoint to ensure stability before moving forward.

---

## Step 1: Scaffold React + Vite + Tailwind CSS Project
Initialize the frontend application structure, install styling dependencies, and verify the local dev server.

1.  **Initialize Project**:
    ```bash
    npm create vite@latest stackpilot -- --template react-ts
    cd stackpilot
    ```
2.  **Install Tailwind CSS**:
    Install Tailwind CSS and its peer dependencies via npm, and generate `tailwind.config.js` and `postcss.config.js`.
    ```bash
    npm install -D tailwindcss postcss autoprefixer
    npx tailwindcss init -p
    ```
3.  **Configure Tailwind**:
    Update the `tailwind.config.js` content paths to scan for template files:
    ```javascript
    /** @type {import('tailwindcss').Config} */
    export default {
      content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
      ],
      theme: {
        extend: {},
      },
      plugins: [],
    }
    ```
4.  **Add Tailwind Directives**:
    Add the `@tailwind` directives for each of Tailwind’s layers to `./src/index.css`:
    ```css
    @tailwind base;
    @tailwind components;
    @tailwind utilities;
    ```
5.  **Verify Checkpoint**:
    Run `npm run dev` to start the local Vite server. Open the browser to the local URL (usually `http://localhost:5173`) and verify that the page loads with Tailwind styles applied (e.g., test a class like `text-3xl font-bold underline`).

---

## Step 2: Supabase Integration & Authentication
Set up the Supabase JS SDK, configure environmental variables, and implement authentication screens (Register, Login, Logout) with session management.

1.  **Install Supabase Client**:
    ```bash
    npm install @supabase/supabase-js
    ```
2.  **Environmental Variables**:
    Create a `.env` file in the project root:
    ```env
    VITE_SUPABASE_URL=https://your-supabase-project.supabase.co
    VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
    ```
3.  **Initialize Supabase Client**:
    Create `src/supabaseClient.ts` to instantiate the Supabase client:
    ```typescript
    import { createClient } from '@supabase/supabase-js';

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    export const supabase = createClient(supabaseUrl, supabaseAnonKey);
    ```
4.  **Create Auth Interface**:
    *   Create views for Sign Up (email/password) and Log In.
    *   Create a session listener in the root App component (`supabase.auth.onAuthStateChange`) to toggle UI between Auth Screens and the App Dashboard.
    *   Implement a sign-out button.
5.  **Verify Checkpoint**:
    Run the app, register a new user in the browser UI, and check the Supabase Project Dashboard (under authentication -> users) to ensure the user record was created. Log out and log back in, verifying the session state persists on page refresh.

---

## Step 3: Database Schema & Row Level Security (RLS)
Define the SQL schema for saved architectures and secure it with PostgreSQL RLS.

1.  **Write Migration SQL**:
    Create a migration file `supabase/migrations/20260622_create_pipelines_table.sql`:
    ```sql
    -- Create pipelines table
    create table public.pipelines (
      id uuid primary key default gen_random_uuid(),
      user_id uuid references auth.users(id) on delete cascade not null default auth.uid(),
      name text not null,
      requirements jsonb not null,
      recommended_services jsonb not null,
      default_cost numeric not null check (default_cost >= 0),
      optimized_cost numeric not null check (optimized_cost >= 0),
      created_at timestamp with time zone default now() not null,
      updated_at timestamp with time zone default now() not null
    );

    -- Enable Row Level Security (RLS)
    alter table public.pipelines enable row level security;

    -- Create RLS Policies
    create policy "Users can insert their own pipelines"
      on public.pipelines for insert
      with check (auth.uid() = user_id);

    create policy "Users can select their own pipelines"
      on public.pipelines for select
      using (auth.uid() = user_id);

    create policy "Users can update their own pipelines"
      on public.pipelines for update
      using (auth.uid() = user_id)
      with check (auth.uid() = user_id);

    create policy "Users can delete their own pipelines"
      on public.pipelines for delete
      using (auth.uid() = user_id);
    ```
2.  **Execute Migration**:
    Run the SQL query in the Supabase Dashboard's SQL Editor to provision the table and policy.
3.  **Verify Checkpoint**:
    In the frontend app, run a mock select query against `pipelines`. When logged in, it should return an empty array (HTTP 200). When logged out or authenticated with a fake key, the request should fail with an authorization/RLS check error.

---

## Step 4: Core Recommender Engine Logic
Write the deterministic calculation logic that maps app requirements to specific providers and costs.

1.  **Define Cost Structure & Rules**:
    Create `src/utils/recommender.ts` containing the lookup logic:
    *   *Default Tier Stack*: Uses standard enterprise-grade options (e.g., standard VMs, large databases, enterprise cloud CDN).
    *   *Optimized Tier Stack*: Maps configurations dynamically (e.g., if traffic < 100k MAU, recommend serverless hosting and Supabase free/micro tier. If file storage is small, recommend direct object storage instead of provisioning high-capacity block storage).
2.  **Implement Recommendations Formula**:
    ```typescript
    export interface Requirements {
      mau: number;
      storage_gb: number;
      compute: 'static' | 'light_api' | 'heavy_processing';
      dbType: 'relational' | 'nosql';
    }

    export function calculateRecommendations(reqs: Requirements) {
      // Deterministic formulas matching MAU & storage to prices
      // Return: { recommendedServices: [...], defaultCost: X, optimizedCost: Y }
    }
    ```
3.  **Verify Checkpoint**:
    Write a simple unit test file or test execution script (running under a Node shell/console) that invokes `calculateRecommendations({ mau: 50000, storage_gb: 100, compute: 'light_api', dbType: 'relational' })`. Verify that the calculated cost reductions and suggested service arrays are logically correct and match expected values.

---

## Step 5: Configurator Form & Cost Comparison Dashboard
Build the user interface to accept user selections and display estimated savings in real-time.

1.  **Form Component**:
    Build a React form with slider bars for MAUs, input numbers for storage (GB), selection dropdowns for compute intensity and database type.
2.  **Cost Comparison Panel**:
    *   Render a side-by-side card comparing "Default Enterprise Stack" vs. "Optimized Stack".
    *   Show a banner displaying total monthly savings (e.g., "Save $145 / month!").
    *   Use basic Tailwind progress bars or SVG charts to display cost allocations (Compute, Database, Storage) as a visual breakdown.
3.  **Verify Checkpoint**:
    Interact with the form sliders and selection inputs in the browser. Verify that the cost comparison numbers and services update immediately as user inputs change.

---

## Step 6: Pipeline CRUD Operations
Integrate the configurator form and dashboard with Supabase, allowing users to save and manage architectures.

1.  **Add Save Functionality**:
    Add a text field for "Architecture Name" and a "Save Pipeline" button. Trigger a Supabase database insert:
    ```typescript
    const { data, error } = await supabase
      .from('pipelines')
      .insert([{ name, requirements, recommended_services, default_cost, optimized_cost }]);
    ```
2.  **Dashboard List View**:
    Render a list of saved configurations fetched from Supabase. Show saved costs and creation dates.
3.  **Edit & Delete Operations**:
    *   Clicking a saved item loads its `requirements` back into the form. Clicking save triggers an `update` statement.
    *   Add a delete button triggering a database `delete` statement on `pipelines` where the row ID matches.
4.  **Verify Checkpoint**:
    Create a pipeline named "Prototype v1", modify parameters, and save it. Verify it shows on the dashboard. Load the project, change the parameters, click save (update), and verify the modifications in the UI and database. Delete the item and verify it is permanently removed from the interface and database.

---

## Step 7: CI/CD Pipeline & Netlify Deployment
Automate testing/linting using GitHub Actions and deploy the application live to Netlify.

1.  **Configure Build Command**:
    Update the build scripts in `package.json` to ensure TypeScript compiles and Vite outputs static assets correctly into the `dist/` directory.
2.  **Setup GitHub Repository**:
    Initialize a git repo, commit files, and push to a remote GitHub repository.
3.  **Deploy on Netlify**:
    *   Link Netlify to the GitHub repository.
    *   Configure Build settings:
        *   Build command: `npm run build`
        *   Publish directory: `dist`
    *   Add environment variables (`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`) in the Netlify site settings dashboard.
4.  **Setup CI Action**:
    Create `.github/workflows/ci.yml` to run builds and syntax check on pull requests:
    ```yaml
    name: CI Build Check

    on:
      push:
        branches: [ main ]
      pull_request:
        branches: [ main ]

    jobs:
      build:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v3
          - name: Use Node.js
            uses: actions/setup-node@v3
            with:
              node-version: 18
          - run: npm ci
          - run: npm run build
    ```
5.  **Verify Checkpoint**:
    Push a new commit to the `main` branch. Confirm that the GitHub Actions run completes successfully, and that Netlify builds and deploys the site live. Navigate to the live URL, register a new account, and run a complete CRUD operation cycle.
