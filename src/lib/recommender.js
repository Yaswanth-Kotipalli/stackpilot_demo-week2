/**
 * StackPilot Recommender Engine — real-world pricing (USD/month, 2025).
 * Deterministic: maps workload parameters → concrete service picks + costs.
 */

// ─── Provider Catalog ────────────────────────────────────────────────────────

export const CATALOG = {
  compute: {
    static_site: {
      budget: {
        provider: 'Vercel', service: 'Hobby (Static)', cost: 0,
        note: 'Free for personal projects, 100 GB bandwidth', link: 'https://vercel.com/pricing',
        pros: ['Zero cost', 'Instant global CDN', 'Auto-deploy from Git'],
        cons: ['No commercial use on Hobby', 'Limited bandwidth'],
      },
      performance: {
        provider: 'Vercel', service: 'Pro (Static)', cost: 20,
        note: 'Custom domains, Web Analytics, 1 TB bandwidth', link: 'https://vercel.com/pricing',
        pros: ['1 TB bandwidth', 'Web Analytics', 'Password protection'],
        cons: ['Per-seat pricing at scale'],
      },
      enterprise: {
        provider: 'Cloudflare Pages', service: 'Pages Pro', cost: 20,
        note: 'Unlimited bandwidth, 500 concurrent builds', link: 'https://pages.cloudflare.com',
        pros: ['Unlimited bandwidth', 'No egress fees', 'Workers integration'],
        cons: ['Build minutes cap'],
      },
      default: {
        provider: 'AWS', service: 'S3 + CloudFront', cost: 22,
        note: 'S3 static hosting + CDN, $0.023/GB storage + $0.0085/GB transfer',
      },
    },
    web_app: {
      budget: {
        provider: 'Render', service: 'Starter Web Service', cost: 7,
        note: 'Auto-sleep after 15 min, shared CPU, 512 MB RAM', link: 'https://render.com/pricing',
        pros: ['Very cheap', 'Auto-deploy from Git', 'Free SSL'],
        cons: ['Sleeps on inactivity (30s cold start)', 'Shared CPU'],
      },
      performance: {
        provider: 'Render', service: 'Standard Web Service', cost: 25,
        note: 'Always-on, 1 CPU, 2 GB RAM, no cold starts', link: 'https://render.com/pricing',
        pros: ['Always-on', 'Dedicated CPU', 'DDoS protection'],
        cons: ['Manual scaling'],
      },
      enterprise: {
        provider: 'Railway', service: 'Pro Plan', cost: 20,
        note: '$20 credit/mo included, usage-based, $0.000463/vCPU-min', link: 'https://railway.app/pricing',
        pros: ['Usage-based pricing', 'Private networking', 'Multi-region'],
        cons: ['Can spike with high usage'],
      },
      default: {
        provider: 'AWS', service: 'EC2 t3.medium', cost: 34,
        note: '2 vCPU, 4 GB RAM, general-purpose baseline',
      },
    },
    api: {
      budget: {
        provider: 'Cloudflare', service: 'Workers Free', cost: 0,
        note: '100k req/day, 10ms CPU per request', link: 'https://developers.cloudflare.com/workers/platform/pricing/',
        pros: ['Zero cost', 'Edge execution globally', 'Instant deploys'],
        cons: ['10ms CPU limit', 'No persistent memory', 'Cold start on free'],
      },
      performance: {
        provider: 'Cloudflare', service: 'Workers Paid', cost: 5,
        note: '10M req/mo included, then $0.30/M', link: 'https://developers.cloudflare.com/workers/platform/pricing/',
        pros: ['10M requests/mo', '30s CPU time', 'Durable Objects available'],
        cons: ['Edge-only runtime limitations'],
      },
      enterprise: {
        provider: 'Fly.io', service: 'Machines (2 x shared-cpu-1x)', cost: 6,
        note: '2 machines, 256 MB RAM each, 2 GB outbound', link: 'https://fly.io/pricing',
        pros: ['Full Linux containers', 'Multi-region', 'Low latency'],
        cons: ['More ops overhead than serverless'],
      },
      default: {
        provider: 'AWS', service: 'API Gateway + Lambda', cost: 28,
        note: 'REST API, 1M req/mo Lambda + API GW baseline',
      },
    },
    data_pipeline: {
      budget: {
        provider: 'Modal', service: 'Serverless CPU', cost: 12,
        note: 'Pay-per-second, $0.00016/CPU-s, 10k free CPU-s/mo', link: 'https://modal.com/pricing',
        pros: ['No idle cost', 'Python-native', 'Parallelizable'],
        cons: ['Cold starts', 'Limited to Python'],
      },
      performance: {
        provider: 'Modal', service: 'Serverless GPU (A10G)', cost: 90,
        note: '$0.00164/GPU-s, great for ML-heavy pipelines', link: 'https://modal.com/pricing',
        pros: ['GPU acceleration', 'Auto-scale to zero', 'Cron scheduling'],
        cons: ['Expensive if always on'],
      },
      enterprise: {
        provider: 'Prefect Cloud', service: 'Pro Plan', cost: 100,
        note: 'Managed orchestration, unlimited flows, SSO', link: 'https://www.prefect.io/pricing',
        pros: ['Full orchestration', 'Observability', 'Schedule management'],
        cons: ['Requires Prefect SDK adoption'],
      },
      default: {
        provider: 'AWS', service: 'Glue + EMR', cost: 150,
        note: 'Managed ETL + Hadoop/Spark baseline',
      },
    },
    ml_inference: {
      budget: {
        provider: 'Replicate', service: 'Serverless Inference', cost: 20,
        note: 'Per-prediction billing, cold-start latency, 2K free/mo', link: 'https://replicate.com/pricing',
        pros: ['No infra management', 'Many pre-built models', 'Pay per use'],
        cons: ['Cold starts', 'Limited custom models'],
      },
      performance: {
        provider: 'Modal', service: 'A100 GPU Endpoint', cost: 200,
        note: 'Warm GPU endpoint, <200ms latency, $0.00387/GPU-s', link: 'https://modal.com/pricing',
        pros: ['Warm endpoint', 'Custom models', 'Fast inference'],
        cons: ['High cost if always warm'],
      },
      enterprise: {
        provider: 'Together AI', service: 'Dedicated Inference', cost: 500,
        note: 'Dedicated GPU, 24/7 uptime, custom fine-tunes', link: 'https://www.together.ai/pricing',
        pros: ['Dedicated GPU', 'SLA guarantee', 'Custom models'],
        cons: ['High fixed cost'],
      },
      default: {
        provider: 'AWS', service: 'SageMaker Endpoint', cost: 280,
        note: 'ml.g4dn.xlarge endpoint, fully managed ML baseline',
      },
    },
    ecommerce: {
      budget: {
        provider: 'Vercel', service: 'Pro + Edge Functions', cost: 20,
        note: 'Next.js Commerce, global edge, 1 TB bandwidth', link: 'https://vercel.com/pricing',
        pros: ['Next.js native', 'ISR for product pages', 'Fast checkout'],
        cons: ['Per-seat pricing'],
      },
      performance: {
        provider: 'Shopify Plus', service: 'Headless Commerce', cost: 2000,
        note: 'Enterprise-grade, unlimited bandwidth, 24/7 support', link: 'https://www.shopify.com/plus',
        pros: ['99.99% uptime SLA', 'PCI-DSS compliant', 'Global CDN'],
        cons: ['High cost', 'Shopify lock-in'],
      },
      enterprise: {
        provider: 'Medusa.js + Railway', service: 'Self-hosted Commerce', cost: 40,
        note: 'Open-source, Railway-hosted, full control', link: 'https://medusajs.com',
        pros: ['Full control', 'No platform fees', 'Extensible'],
        cons: ['Self-managed', 'More dev work'],
      },
      default: {
        provider: 'AWS', service: 'ECS Fargate + RDS', cost: 120,
        note: 'Containerized commerce stack, managed Postgres',
      },
    },
    mobile_backend: {
      budget: {
        provider: 'Supabase', service: 'Free Tier', cost: 0,
        note: 'Auth + Postgres + Storage + Realtime, 50k MAU free', link: 'https://supabase.com/pricing',
        pros: ['Everything included', 'Realtime subscriptions', 'Row Level Security'],
        cons: ['Pauses after 7 days inactivity'],
      },
      performance: {
        provider: 'Supabase', service: 'Pro Plan', cost: 25,
        note: '8 GB DB, 100k MAU, no pausing, custom SMTP', link: 'https://supabase.com/pricing',
        pros: ['No pausing', 'Daily backups', '8 GB DB included'],
        cons: ['Extra cost for >8 GB DB'],
      },
      enterprise: {
        provider: 'Firebase', service: 'Blaze (Pay-as-you-go)', cost: 50,
        note: 'Firestore, Auth, Storage, FCM — usage-based', link: 'https://firebase.google.com/pricing',
        pros: ['Realtime DB', 'FCM push', 'Google ecosystem'],
        cons: ['NoSQL only', 'Egress costs'],
      },
      default: {
        provider: 'AWS', service: 'AppSync + DynamoDB', cost: 65,
        note: 'Managed GraphQL + NoSQL, pay-per-request',
      },
    },
  },

  database: {
    none: {
      budget:      { provider: '—', service: 'No database', cost: 0, note: 'Stateless workload' },
      performance: { provider: '—', service: 'No database', cost: 0, note: 'Stateless workload' },
      enterprise:  { provider: '—', service: 'No database', cost: 0, note: 'Stateless workload' },
      default:     { provider: '—', service: 'No database', cost: 0, note: 'Stateless workload' },
    },
    small: { // ≤ 10 GB
      budget: {
        provider: 'Supabase', service: 'Free Tier (Postgres)', cost: 0,
        note: '500 MB DB, 50k MAU, pauses after 7d inactivity', link: 'https://supabase.com/pricing',
        pros: ['Auth + Realtime included', 'PostgREST API', 'Row Level Security'],
        cons: ['Pauses after 7 days', '500 MB DB limit'],
      },
      performance: {
        provider: 'Supabase', service: 'Pro (Postgres)', cost: 25,
        note: '8 GB DB, no pausing, daily backups, PITR', link: 'https://supabase.com/pricing',
        pros: ['No pausing', 'Daily backups', 'PITR available'],
        cons: ['$0.125/GB extra storage'],
      },
      enterprise: {
        provider: 'Neon', service: 'Launch Plan', cost: 19,
        note: 'Serverless Postgres, autoscaling, branching, $0.09/GB', link: 'https://neon.tech/pricing',
        pros: ['Scale to zero', 'DB branching for dev', 'Autoscale compute'],
        cons: ['New provider, less mature'],
      },
      default: {
        provider: 'AWS', service: 'RDS t3.micro (Postgres)', cost: 28,
        note: '2 vCPU, 1 GB RAM, 20 GB gp2 storage',
      },
    },
    medium: { // 10–100 GB
      budget: {
        provider: 'Supabase', service: 'Pro (Postgres)', cost: 25,
        note: '8 GB included, $0.125/GB over, compute add-ons', link: 'https://supabase.com/pricing',
        pros: ['Full Postgres', 'Auth + Storage bundled', 'Automatic backups'],
        cons: ['Storage costs scale linearly'],
      },
      performance: {
        provider: 'Neon', service: 'Launch Plan', cost: 19,
        note: 'Serverless Postgres, $0.09/GB, autoscale compute', link: 'https://neon.tech/pricing',
        pros: ['Autoscale', 'Branching', 'Low base cost'],
        cons: ['Compute spikes possible'],
      },
      enterprise: {
        provider: 'PlanetScale', service: 'Scaler', cost: 39,
        note: '10 GB storage, 100M rows read/mo, horizontal scaling', link: 'https://planetscale.com/pricing',
        pros: ['MySQL-compatible', 'Non-blocking schema changes', 'Global branches'],
        cons: ['No foreign key constraints'],
      },
      default: {
        provider: 'AWS', service: 'RDS t3.small (Postgres)', cost: 55,
        note: '2 vCPU, 2 GB RAM, 100 GB gp2 storage',
      },
    },
    large: { // > 100 GB
      budget: {
        provider: 'Neon', service: 'Scale Plan', cost: 69,
        note: '50 GB compute, autoscale, unlimited projects', link: 'https://neon.tech/pricing',
        pros: ['Autoscale to 10 CU', 'Unlimited storage', 'PITR 30 days'],
        cons: ['Usage-based can spike'],
      },
      performance: {
        provider: 'PlanetScale', service: 'Scaler Pro', cost: 99,
        note: '10 GB storage, unlimited rows, Vitess-powered', link: 'https://planetscale.com/pricing',
        pros: ['Vitess sharding', 'Zero-downtime migrations', 'Global replication'],
        cons: ['No foreign key constraints', 'MySQL only'],
      },
      enterprise: {
        provider: 'CockroachDB', service: 'Serverless Scale', cost: 295,
        note: 'Distributed SQL, 50 RU/s burst, 10 GB storage', link: 'https://www.cockroachlabs.com/pricing/',
        pros: ['Distributed', 'Multi-region', 'PostgreSQL wire-compatible'],
        cons: ['Complex pricing', 'Overkill for simple apps'],
      },
      default: {
        provider: 'AWS', service: 'RDS r6g.large (Postgres)', cost: 180,
        note: '2 vCPU, 16 GB RAM, 500 GB gp3, Multi-AZ',
      },
    },
  },

  storage: {
    small: { // ≤ 10 GB
      budget: {
        provider: 'Supabase', service: 'Storage Free', cost: 0,
        note: '1 GB included, image transformations', link: 'https://supabase.com/storage',
        pros: ['Integrated with Supabase Auth', 'Image CDN', 'RLS on storage'],
        cons: ['1 GB limit on free tier'],
      },
      performance: {
        provider: 'Cloudflare', service: 'R2 Free Tier', cost: 0,
        note: '10 GB/mo free, zero egress fees, S3-compatible', link: 'https://developers.cloudflare.com/r2/pricing/',
        pros: ['Zero egress fees', 'S3 API compatible', 'Global CDN'],
        cons: ['10 GB monthly limit on free'],
      },
      enterprise: {
        provider: 'Cloudflare', service: 'R2 Standard', cost: 1.5,
        note: '$0.015/GB, zero egress, S3-compatible API', link: 'https://developers.cloudflare.com/r2/pricing/',
        pros: ['No egress fees ever', 'Global replication', 'Workers integration'],
        cons: ['$4.50/M Class B ops'],
      },
      default: {
        provider: 'AWS', service: 'S3 Standard', cost: 0.23,
        note: '$0.023/GB storage + $0.09/GB egress baseline',
      },
    },
    medium: { // 10–500 GB
      budget: {
        provider: 'Cloudflare', service: 'R2 Standard', cost: 4.5,
        note: '300 GB × $0.015/GB, zero egress', link: 'https://developers.cloudflare.com/r2/pricing/',
        pros: ['Zero egress fees', 'S3 compatible', 'Cost-effective'],
        cons: ['$4.50/M Class B ops'],
      },
      performance: {
        provider: 'Cloudflare', service: 'R2 Standard', cost: 4.5,
        note: '300 GB × $0.015/GB, zero egress, globally distributed',
        pros: ['Global', 'Zero egress', 'S3 compatible'],
        cons: ['$4.50/M Class B ops'],
      },
      enterprise: {
        provider: 'Tigris', service: 'Object Storage', cost: 3,
        note: '$0.02/GB stored, $0.005/GB egress, globally distributed', link: 'https://www.tigrisdata.com/pricing/',
        pros: ['Globally distributed', 'S3 compatible', 'Low egress'],
        cons: ['Newer provider'],
      },
      default: {
        provider: 'AWS', service: 'S3 Standard', cost: 11.5,
        note: '500 GB × $0.023/GB + egress costs baseline',
      },
    },
    large: { // > 500 GB
      budget: {
        provider: 'Backblaze', service: 'B2 Cloud Storage', cost: 6,
        note: '$0.006/GB, free egress via Cloudflare CDN', link: 'https://www.backblaze.com/cloud-storage/pricing',
        pros: ['Cheapest per GB', 'Free Cloudflare egress', 'S3-compatible'],
        cons: ['Limited regions (US only)'],
      },
      performance: {
        provider: 'Cloudflare', service: 'R2 Standard', cost: 15,
        note: '1 TB × $0.015/GB, zero egress, globally distributed',
        pros: ['Zero egress', 'Global', 'Unlimited bandwidth'],
        cons: ['$4.50/M Class B ops'],
      },
      enterprise: {
        provider: 'Cloudflare', service: 'R2 Standard', cost: 15,
        note: '1 TB × $0.015/GB, zero egress, Workers integration',
        pros: ['Workers integration', 'Zero egress', 'Global CDN'],
        cons: ['$4.50/M Class B ops'],
      },
      default: {
        provider: 'AWS', service: 'S3 Standard', cost: 30,
        note: '1 TB × $0.023/GB + $0.09/GB egress baseline',
      },
    },
  },

  cdn: {
    budget: {
      provider: 'Cloudflare', service: 'CDN Free', cost: 0,
      note: 'Unlimited bandwidth, 330+ PoPs, DDoS protection', link: 'https://www.cloudflare.com/plans/',
      pros: ['Free forever', 'Unlimited bandwidth', 'DDoS protection'],
      cons: ['Limited advanced features'],
    },
    performance: {
      provider: 'Cloudflare', service: 'CDN Pro', cost: 20,
      note: 'Image optimization, WAF, custom page rules', link: 'https://www.cloudflare.com/plans/',
      pros: ['Image optimization', 'WAF included', 'Advanced analytics'],
      cons: ['Per-zone pricing'],
    },
    enterprise: {
      provider: 'Fastly', service: 'Edge Cloud', cost: 50,
      note: '$0.12/GB, edge compute, real-time logging', link: 'https://www.fastly.com/pricing/',
      pros: ['Programmable CDN', 'Real-time analytics', 'Edge compute'],
      cons: ['Complex pricing', 'Minimum spend'],
    },
    default: {
      provider: 'AWS', service: 'CloudFront', cost: 15,
      note: '$0.0085/GB data transfer, 47 edge locations',
    },
  },

  auth: {
    budget: {
      provider: 'Supabase', service: 'Auth Free', cost: 0,
      note: '50k MAU free, social logins, magic links', link: 'https://supabase.com/auth',
      pros: ['50k MAU free', 'Social providers', 'MFA support'],
      cons: ['Limited custom SMTP', 'Supabase-tied'],
    },
    performance: {
      provider: 'Clerk', service: 'Pro Plan', cost: 25,
      note: '10k MAU included, then $0.02/MAU, polished UI', link: 'https://clerk.com/pricing',
      pros: ['Best-in-class UI', 'Org/team support', 'Session management'],
      cons: ['Cost scales with MAU'],
    },
    enterprise: {
      provider: 'Auth0', service: 'B2C Essentials', cost: 35,
      note: '7.5k MAU, enterprise connections, $0.0035/extra MAU', link: 'https://auth0.com/pricing',
      pros: ['Enterprise SSO', 'Fine-grained auth', 'Attack protection'],
      cons: ['Expensive at scale'],
    },
    default: {
      provider: 'AWS', service: 'Cognito', cost: 55,
      note: '10k MAU × $0.0055/MAU after 50k free, + SMS costs',
    },
  },

  monitoring: {
    budget: {
      provider: 'BetterStack', service: 'Logs Free', cost: 0,
      note: '1 GB/mo logs, 3-day retention, 10 monitors', link: 'https://betterstack.com/pricing',
      pros: ['Uptime monitoring', 'Log management', 'On-call scheduling'],
      cons: ['3-day retention only'],
    },
    performance: {
      provider: 'Sentry', service: 'Team Plan', cost: 26,
      note: '5M errors/mo, performance tracing, session replay', link: 'https://sentry.io/pricing/',
      pros: ['Error tracking', 'Performance monitoring', 'Session replay'],
      cons: ['Can get expensive at scale'],
    },
    enterprise: {
      provider: 'Datadog', service: 'Pro (5 hosts)', cost: 95,
      note: '$19/host/mo, APM + infra + logs', link: 'https://www.datadoghq.com/pricing/',
      pros: ['Full observability', 'APM', 'Custom dashboards'],
      cons: ['Complex pricing', 'Expensive at scale'],
    },
    default: {
      provider: 'AWS', service: 'CloudWatch', cost: 30,
      note: '$0.30/metric/mo, $0.50/GB logs baseline',
    },
  },

  email: {
    budget: {
      provider: 'Resend', service: 'Free Tier', cost: 0,
      note: '3k emails/mo, 1 domain, REST API', link: 'https://resend.com/pricing',
      pros: ['Dev-friendly API', 'React Email', '3k/mo free'],
      cons: ['3k/mo limit', '1 domain'],
    },
    performance: {
      provider: 'Resend', service: 'Pro Plan', cost: 20,
      note: '50k emails/mo, multiple domains, webhooks', link: 'https://resend.com/pricing',
      pros: ['50k/mo', 'Multiple domains', 'Webhooks'],
      cons: ['Cost per email after limit'],
    },
    enterprise: {
      provider: 'Postmark', service: 'Transactional', cost: 15,
      note: '10k emails/mo included, 99.9% deliverability', link: 'https://postmarkapp.com/pricing',
      pros: ['Best deliverability', 'Detailed analytics', 'DMARC support'],
      cons: ['Cost per extra email'],
    },
    default: {
      provider: 'AWS', service: 'SES', cost: 10,
      note: '$0.10/1k emails, $0.12/GB attachments baseline',
    },
  },
}

// ─── Tier helpers ─────────────────────────────────────────────────────────────

function dbTier(storageGb, needsDb) {
  if (!needsDb || storageGb === 0) return 'none'
  if (storageGb <= 10) return 'small'
  if (storageGb <= 100) return 'medium'
  return 'large'
}

function storageTier(storageGb) {
  if (storageGb <= 10) return 'small'
  if (storageGb <= 500) return 'medium'
  return 'large'
}

function computeKey(workloadType) {
  const map = {
    web_app:       'web_app',
    api:           'api',
    data_pipeline: 'data_pipeline',
    ml_inference:  'ml_inference',
    static_site:   'static_site',
    ecommerce:     'ecommerce',
    mobile_backend:'mobile_backend',
  }
  return map[workloadType] ?? 'web_app'
}

/**
 * Pick budget/performance/enterprise tier based on traffic + team + SLA
 */
function pickTier(monthlyRequests, teamSize, slaRequirement) {
  if (slaRequirement === 'enterprise' || teamSize > 20) return 'enterprise'
  if (monthlyRequests > 500_000 || teamSize > 5) return 'performance'
  return 'budget'
}

// ─── Deployment Pathway Generator ────────────────────────────────────────────

export function buildDeploymentPathway(picks, workloadType, needsAuth, needsMonitoring, needsEmail) {
  const steps = []
  const cKey = computeKey(workloadType)

  // Step 1: Repository & CI/CD
  steps.push({
    phase: 'Foundation',
    step: 1,
    title: 'Set up repository & CI/CD',
    description: 'Initialize Git repo with trunk-based development. Connect to GitHub Actions or the provider\'s native CI.',
    actions: [
      'Create GitHub repo with branch protection on main',
      'Add .github/workflows/deploy.yml with lint → test → deploy pipeline',
      'Set environment variables as GitHub Secrets',
    ],
    tools: ['GitHub', 'GitHub Actions'],
    estimatedTime: '30 min',
    docs: 'https://docs.github.com/en/actions',
  })

  // Step 2: Auth setup
  if (needsAuth) {
    const authProv = picks.auth?.provider ?? 'Supabase'
    steps.push({
      phase: 'Foundation',
      step: 2,
      title: `Configure ${authProv} Authentication`,
      description: `Set up user authentication with ${authProv}. Enable email/password + social providers.`,
      actions: [
        `Create ${authProv} project and copy API keys`,
        'Enable Email + Google OAuth providers',
        'Configure redirect URLs for your domain',
        'Wrap app in AuthProvider context',
        needsAuth && authProv === 'Supabase'
          ? 'Enable Row Level Security on all tables'
          : 'Configure JWT verification middleware',
      ].filter(Boolean),
      tools: [authProv],
      estimatedTime: '1–2 hours',
      docs: authProv === 'Supabase'
        ? 'https://supabase.com/docs/guides/auth'
        : authProv === 'Clerk'
        ? 'https://clerk.com/docs/quickstarts/react'
        : 'https://auth0.com/docs/quickstart/spa/react',
    })
  }

  // Step 3: Database
  if (picks.database?.provider !== '—') {
    const dbProv = picks.database.provider
    steps.push({
      phase: 'Data Layer',
      step: needsAuth ? 3 : 2,
      title: `Provision ${dbProv} Database`,
      description: `Create the database, define schema, and configure connection pooling.`,
      actions: [
        `Create ${dbProv} project/cluster`,
        'Write schema migration files (use Prisma or raw SQL)',
        'Run migrations in CI before deploy',
        'Set DATABASE_URL environment variable',
        dbProv === 'Supabase' ? 'Enable connection pooling via PgBouncer (port 6543)' : 'Configure connection pooling',
        'Add database health check endpoint',
      ],
      tools: [dbProv, 'Prisma', 'pg-migrate'],
      estimatedTime: '1–3 hours',
      docs: dbProv === 'Supabase'
        ? 'https://supabase.com/docs/guides/database'
        : dbProv === 'Neon'
        ? 'https://neon.tech/docs'
        : 'https://planetscale.com/docs',
    })
  }

  // Step 4: Storage
  if (picks.storage?.provider !== '—') {
    const stProv = picks.storage.provider
    steps.push({
      phase: 'Data Layer',
      step: steps.length + 1,
      title: `Configure ${stProv} Object Storage`,
      description: 'Set up file storage with access policies and CDN integration.',
      actions: [
        `Create ${stProv} bucket with private-by-default ACL`,
        'Configure CORS for your domain',
        'Set up pre-signed URL generation endpoint',
        stProv === 'Cloudflare' ? 'Bind R2 bucket to your Cloudflare domain' : 'Configure bucket policy',
        'Test file upload/download with signed URLs',
      ],
      tools: [stProv],
      estimatedTime: '30–60 min',
      docs: stProv === 'Cloudflare'
        ? 'https://developers.cloudflare.com/r2/get-started/'
        : stProv === 'Backblaze'
        ? 'https://www.backblaze.com/b2/docs/'
        : 'https://supabase.com/docs/guides/storage',
    })
  }

  // Step 5: Compute / Deploy
  const compProv = picks.compute?.provider
  steps.push({
    phase: 'Deployment',
    step: steps.length + 1,
    title: `Deploy to ${compProv}`,
    description: `Push your application to ${compProv}. Configure auto-deploy from your main branch.`,
    actions: [
      cKey === 'static_site' || cKey === 'web_app'
        ? `Connect GitHub repo to ${compProv} dashboard`
        : `Install ${compProv} CLI and authenticate`,
      'Set all environment variables in provider dashboard',
      cKey === 'api'
        ? 'Deploy Edge Functions or serverless workers'
        : 'Configure build command and output directory',
      'Add custom domain and provision SSL certificate',
      'Set up preview deployments for pull requests',
    ],
    tools: [compProv, 'GitHub Actions'],
    estimatedTime: '1–2 hours',
    docs: compProv === 'Vercel'
      ? 'https://vercel.com/docs'
      : compProv === 'Render'
      ? 'https://render.com/docs'
      : compProv === 'Cloudflare'
      ? 'https://developers.cloudflare.com/workers/get-started/guide/'
      : 'https://railway.app/docs',
  })

  // Step 6: CDN
  if (picks.cdn?.provider && picks.cdn.provider !== '—') {
    const cdnProv = picks.cdn.provider
    steps.push({
      phase: 'Performance',
      step: steps.length + 1,
      title: `Configure ${cdnProv} CDN & DNS`,
      description: 'Set up your CDN, configure DNS, and enable caching rules.',
      actions: [
        `Add your domain to ${cdnProv}`,
        'Update DNS nameservers to point to CDN',
        'Configure cache rules (HTML: no-cache, assets: 1-year immutable)',
        'Enable HTTP/3 and Brotli compression',
        cdnProv === 'Cloudflare' ? 'Enable Cloudflare DDoS protection' : 'Configure WAF rules',
      ],
      tools: [cdnProv],
      estimatedTime: '30–60 min',
      docs: cdnProv === 'Cloudflare'
        ? 'https://developers.cloudflare.com/dns/'
        : 'https://aws.amazon.com/cloudfront/getting-started/',
    })
  }

  // Step 7: Monitoring
  if (needsMonitoring && picks.monitoring) {
    const monProv = picks.monitoring.provider
    steps.push({
      phase: 'Observability',
      step: steps.length + 1,
      title: `Set up ${monProv} Monitoring`,
      description: 'Add error tracking, uptime monitoring, and performance tracing.',
      actions: [
        `Create ${monProv} project and copy DSN/API key`,
        'Install SDK and initialize in entry point',
        'Configure error boundaries (React)',
        'Set up uptime checks for /health endpoint',
        'Create on-call escalation policy',
        'Set up alerts for error rate > 1% and p99 latency > 500ms',
      ],
      tools: [monProv],
      estimatedTime: '1–2 hours',
      docs: monProv === 'Sentry'
        ? 'https://docs.sentry.io/platforms/javascript/guides/react/'
        : monProv === 'Datadog'
        ? 'https://docs.datadoghq.com/getting_started/'
        : 'https://betterstack.com/docs',
    })
  }

  // Step 8: Email
  if (needsEmail && picks.email) {
    const emailProv = picks.email.provider
    steps.push({
      phase: 'Communication',
      step: steps.length + 1,
      title: `Configure ${emailProv} Email Sending`,
      description: 'Set up transactional email for welcome, reset password, and notifications.',
      actions: [
        `Create ${emailProv} account and verify domain`,
        'Add SPF, DKIM, and DMARC DNS records',
        'Install SDK and create email templates',
        'Test deliverability with Mail Tester',
        'Set up webhook for bounces and complaints',
      ],
      tools: [emailProv],
      estimatedTime: '1–2 hours',
      docs: emailProv === 'Resend'
        ? 'https://resend.com/docs'
        : 'https://postmarkapp.com/developer',
    })
  }

  // Final step: Launch checklist
  steps.push({
    phase: 'Launch',
    step: steps.length + 1,
    title: 'Pre-launch checklist & go live',
    description: 'Final hardening before announcing to users.',
    actions: [
      'Run Lighthouse audit (target: ≥ 90 performance)',
      'Test all auth flows end-to-end in staging',
      'Verify HTTPS, security headers (Content-Security-Policy, HSTS)',
      'Load test with k6 or Locust (simulate 2× expected traffic)',
      'Set up automated DB backups and test restore',
      'Create status page (BetterStack or Instatus)',
    ],
    tools: ['Lighthouse', 'k6', 'BetterStack'],
    estimatedTime: '2–4 hours',
    docs: 'https://web.dev/performance/',
  })

  return steps
}

// ─── Architecture Summary ─────────────────────────────────────────────────────

export function buildArchitectureSummary(picks, form) {
  const layers = []

  // Users / Traffic
  layers.push({
    layer: 'Users',
    icon: '👥',
    description: `~${form.monthlyRequests?.toLocaleString() ?? '100k'} requests/month`,
    color: 'blue',
  })

  // CDN
  if (picks.cdn?.provider && picks.cdn.provider !== '—') {
    layers.push({
      layer: 'CDN / Edge',
      icon: '🌐',
      description: `${picks.cdn.provider} ${picks.cdn.service}`,
      color: 'orange',
    })
  }

  // Compute
  if (picks.compute) {
    layers.push({
      layer: 'Compute',
      icon: '⚙️',
      description: `${picks.compute.provider} — ${picks.compute.service}`,
      color: 'indigo',
    })
  }

  // Auth
  if (picks.auth) {
    layers.push({
      layer: 'Authentication',
      icon: '🔐',
      description: `${picks.auth.provider} — ${picks.auth.service}`,
      color: 'purple',
    })
  }

  // Database
  if (picks.database?.provider !== '—') {
    layers.push({
      layer: 'Database',
      icon: '🗄️',
      description: `${picks.database.provider} — ${picks.database.service}`,
      color: 'green',
    })
  }

  // Storage
  if (picks.storage?.provider !== '—') {
    layers.push({
      layer: 'Storage',
      icon: '📦',
      description: `${picks.storage.provider} — ${picks.storage.service}`,
      color: 'yellow',
    })
  }

  return layers
}

// ─── Main Recommend Function ──────────────────────────────────────────────────

/**
 * @param {object}  input
 * @param {string}  input.workloadType       - workload category
 * @param {number}  input.monthlyRequests    - monthly request count
 * @param {number}  input.storageGb          - storage in GB
 * @param {boolean} input.needsDb            - requires database
 * @param {boolean} input.needsAuth          - requires auth
 * @param {boolean} input.needsMonitoring    - requires monitoring
 * @param {boolean} input.needsEmail         - requires email sending
 * @param {number}  input.teamSize           - number of engineers
 * @param {string}  input.slaRequirement     - 'best_effort' | 'standard' | 'enterprise'
 * @param {string}  input.region             - 'us' | 'eu' | 'apac' | 'global'
 */
export function recommend(input) {
  const {
    workloadType = 'web_app',
    monthlyRequests = 100_000,
    storageGb = 10,
    needsDb = true,
    needsAuth = true,
    needsMonitoring = false,
    needsEmail = false,
    teamSize = 1,
    slaRequirement = 'best_effort',
  } = input

  const ckKey   = computeKey(workloadType)
  const dbKey   = dbTier(storageGb, needsDb)
  const stKey   = storageTier(storageGb)
  const tier    = pickTier(monthlyRequests, teamSize, slaRequirement)

  const picks = {
    compute:    CATALOG.compute[ckKey]?.[tier]    ?? CATALOG.compute.web_app[tier],
    database:   CATALOG.database[dbKey]?.[tier]   ?? null,
    storage:    CATALOG.storage[stKey]?.[tier]    ?? null,
    cdn:        CATALOG.cdn[tier]                 ?? null,
    auth:       needsAuth   ? CATALOG.auth[tier]                ?? null : null,
    monitoring: needsMonitoring ? CATALOG.monitoring[tier]      ?? null : null,
    email:      needsEmail  ? CATALOG.email[tier]               ?? null : null,
  }

  const defaults = {
    compute:    CATALOG.compute[ckKey]?.default,
    database:   CATALOG.database[dbKey]?.default,
    storage:    CATALOG.storage[stKey]?.default,
    cdn:        CATALOG.cdn.default,
    auth:       needsAuth   ? CATALOG.auth.default       : null,
    monitoring: needsMonitoring ? CATALOG.monitoring.default : null,
    email:      needsEmail  ? CATALOG.email.default      : null,
  }

  const services = Object.entries(picks)
    .filter(([, v]) => v !== null && v?.provider !== '—')
    .map(([category, v]) => ({ category, ...v }))

  const optimizedCost = services.reduce((sum, s) => sum + (s.cost ?? 0), 0)
  const defaultCost   = Object.values(defaults)
    .filter(v => v !== null && v?.provider !== '—')
    .reduce((sum, s) => sum + (s.cost ?? 0), 0)

  const pathway     = buildDeploymentPathway(picks, workloadType, needsAuth, needsMonitoring, needsEmail)
  const architecture = buildArchitectureSummary(picks, input)

  return {
    tier,
    services,
    picks,
    defaultCost:    Math.round(defaultCost    * 100) / 100,
    optimizedCost:  Math.round(optimizedCost  * 100) / 100,
    savings:        Math.round((defaultCost - optimizedCost) * 100) / 100,
    deploymentPathway: pathway,
    architectureLayers: architecture,
  }
}
