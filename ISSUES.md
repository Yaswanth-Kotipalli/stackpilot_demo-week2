# StackPilot GitHub Issues & Backlog

This document represents the project's issue tracker, containing detailed specifications for each incremental build step along with future enhancements in the product backlog.

---

## Active Milestone: Prototype Release

### Issue #1: Project Scaffold: React, Vite, TypeScript & Tailwind CSS
*   **Description**: Set up the frontend workspace base utilizing React with TypeScript under Vite, and configure Tailwind CSS for modern responsive styling.
*   **User Story**: As a developer, I want a clean, fast-loading, pre-configured development workspace so that I can implement components without configuration issues.
*   **Acceptance Criteria**:
    *   [ ] Initialize project successfully via Vite CLI.
    *   [ ] Configure Tailwind CSS content directories and import layers.
    *   [ ] Set up global CSS styling variables for colors and layout.
    *   [ ] Clean up template default files (`App.css`, branding assets, boilerplate logos).
    *   [ ] Verify the server builds and runs locally with functional Tailwind classes.

---

### Issue #2: Supabase Integration and User Authentication
*   **Description**: Add user authentication (register, log in, log out, persistent session checking) leveraging Supabase Auth SDK.
*   **User Story**: As a user, I want to securely sign up and log in so that my saved cloud configurations remain private to me.
*   **Acceptance Criteria**:
    *   [ ] Install `@supabase/supabase-js` package.
    *   [ ] Configure environmental variable routing in Vite (`.env`).
    *   [ ] Implement a Supabase client initializer module.
    *   [ ] Build signup page (email + password validation) and login page.
    *   [ ] Create dashboard auth wrapper to toggle views based on user session state.
    *   [ ] Implement sign-out functionality.

---

### Issue #3: Database Migration Script and Row-Level Security
*   **Description**: Provision the PostgreSQL table `pipelines` and lock down queries with SQL RLS policies in Supabase.
*   **User Story**: As a user, I want my data to be protected so that other logged-in users cannot access, edit, or delete my configurations.
*   **Acceptance Criteria**:
    *   [ ] Create a SQL migration script creating the `pipelines` table with columns: `id`, `user_id`, `name`, `requirements`, `recommended_services`, `default_cost`, `optimized_cost`, and timestamps.
    *   [ ] Establish the foreign key reference from `pipelines.user_id` to `auth.users(id)`.
    *   [ ] Enable Row Level Security (RLS) on the `pipelines` table.
    *   [ ] Implement security policies ensuring user rows are select/insert/update/delete restricted to `auth.uid() = user_id`.
    *   [ ] Verify that manual SQL commands in the Supabase console successfully construct the tables.

---

### Issue #4: Implement Deterministic Recommender Algorithm
*   **Description**: Develop the core business logic calculation engine mapping application requirements (such as traffic limits, database needs, and storage size) to monthly costs for standard and optimized stacks.
*   **User Story**: As a user, I want the system to calculate precise cost breakdowns for recommended cloud services based on my input parameters.
*   **Acceptance Criteria**:
    *   [ ] Define structured interfaces for application `Requirements` and `RecommendedServices`.
    *   [ ] Code a deterministic cost calculation function in TypeScript.
    *   [ ] Build rules comparing standard Virtual Machines/databases against serverless/hybrid solutions.
    *   [ ] Calculate estimated costs for both "Default Stack" and "Optimized Stack".
    *   [ ] Write unit tests or terminal verify scripts ensuring calculated values are accurate.

---

### Issue #5: Build Configurator Form and Cost Visualization Dashboard
*   **Description**: Create the interactive form controls and dashboard UI to capture user inputs and display the side-by-side cost breakdown.
*   **User Story**: As a user, I want a modern visual UI to enter my requirements and instantly see my projected savings.
*   **Acceptance Criteria**:
    *   [ ] Create form components for traffic sliders, storage input, database select, and compute radio groups.
    *   [ ] Implement state hooks to pass form inputs immediately into the recommender engine.
    *   [ ] Design side-by-side display cards for Default vs. Optimized Stacks.
    *   [ ] Add progress bars, charts, or SVG elements to represent cost categories visually.
    *   [ ] Style with premium dark/glassmorphic aesthetics using Tailwind.

---

### Issue #6: Implement Save & CRUD Integration for Pipelines
*   **Description**: Connect dashboard buttons to Supabase database client commands to save, retrieve, update, and delete saved cloud pipeline architectures.
*   **User Story**: As a logged-in user, I want to save multiple architectures, edit them later, and delete outdated ones.
*   **Acceptance Criteria**:
    *   [ ] Implement a "Save Pipeline" form modal prompting for a project name.
    *   [ ] Set up Supabase `insert` queries sending structured configuration payloads.
    *   [ ] Build a dashboard sidebar/list loading all saved pipelines owned by the authenticated user.
    *   [ ] Enable "Load Pipeline" functionality to prepopulate form inputs with saved database states.
    *   [ ] Support "Update" (saving changes to an existing pipeline) and "Delete" (removing the pipeline from database).

---

### Issue #7: Setup CI/CD and Live Netlify Deployment
*   **Description**: Connect project to a remote git repository, automate builds on GitHub actions, and deploy static assets to Netlify.
*   **User Story**: As a developer, I want changes to build and deploy automatically when merged to main.
*   **Acceptance Criteria**:
    *   [ ] Initialize GitHub Repository and push the local project.
    *   [ ] Connect repository to a Netlify site.
    *   [ ] Configure production build commands (`npm run build`) and target directory (`dist`) inside Netlify settings.
    *   [ ] Inject environment variables safely inside the Netlify portal.
    *   [ ] Configure GitHub Actions workflow running syntax checks and compilation tests on pull requests.
    *   [ ] Verify the live URL operates correctly.

---

## Backlog / Post-Prototype Enhancements

### Issue #8 (Backlog): Google OAuth Integration
*   **Description**: Enhance Supabase Authentication to support Google Social Sign-In as an alternative to email/password credentials.
*   **User Story**: As a user, I want to log in quickly using my Google account.
*   **Acceptance Criteria**:
    *   [ ] Configure OAuth credentials in Google Cloud Console.
    *   [ ] Enable Google Auth provider in Supabase Dashboard.
    *   [ ] Integrate `signInWithOAuth` method into the React login screen UI.
    *   [ ] Manage redirect URIs correctly across development (localhost) and production environments.

### Issue #9 (Backlog): Natural Language Requirements Parser via LLM
*   **Description**: Integrate an AI parsing interface allowing users to type free-form descriptions of their application (e.g., *"I need a standard blog with about 10k monthly readers and image uploads"*) and translate it into a structured input object.
*   **User Story**: As a user, I want to describe my application requirements in plain English instead of adjusting sliders manually.
*   **Acceptance Criteria**:
    *   [ ] Build a text area block on the dashboard.
    *   [ ] Implement a serverless edge function or client handler communicating with the Gemini API.
    *   [ ] Design prompt templates returning formatted JSON schemas containing `mau`, `storage_gb`, `compute`, and `dbType`.
    *   [ ] Feed the returned parsed object directly into the deterministic recommender model.

### Issue #10 (Backlog): Multi-Table Normalized Schema for Pipeline Items
*   **Description**: Refactor the database structure to migrate `recommended_services` from a `jsonb` array column into a separate normalized table `pipeline_items` linked by a foreign key constraint.
*   **User Story**: As an analyst, I want to query individual service costs directly in SQL without parsing JSON blocks.
*   **Acceptance Criteria**:
    *   [ ] Design schema for a new `pipeline_items` table with columns: `id`, `pipeline_id` (foreign key), `provider`, `service_name`, `base_cost`, `optimized_cost`, and `notes`.
    *   [ ] Enable RLS rules cascading from the main pipeline ownership authorization.
    *   [ ] Write a database migration updating the CRUD client hooks to execute batch transactions.
