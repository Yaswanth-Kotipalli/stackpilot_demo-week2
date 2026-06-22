/**
 * Static provider catalog — real-world pricing tiers (USD/month, as of 2025).
 * Each entry has budget + performance variants so the engine can pick per budget.
 */
const CATALOG = {
  compute: {
    static_site: {
      budget:      { provider: 'Vercel',        service: 'Hobby (Static)',        cost: 0,    note: 'Free for personal projects' },
      performance: { provider: 'Vercel',        service: 'Pro (Static)',           cost: 20,   note: 'Custom domains, analytics' },
      default:     { provider: 'AWS',           service: 'EC2 t3.small',          cost: 17,   note: 'General-purpose baseline' },
    },
    web_app: {
      budget:      { provider: 'Render',        service: 'Starter Web Service',   cost: 7,    note: 'Auto-sleep, shared CPU' },
      performance: { provider: 'Render',        service: 'Standard Web Service',  cost: 25,   note: 'Always-on, dedicated CPU' },
      default:     { provider: 'AWS',           service: 'EC2 t3.medium',         cost: 34,   note: 'General-purpose baseline' },
    },
    api: {
      budget:      { provider: 'Cloudflare',    service: 'Workers Free',          cost: 0,    note: '100k req/day free' },
      performance: { provider: 'Cloudflare',    service: 'Workers Paid',          cost: 5,    note: '10M req/month included' },
      default:     { provider: 'AWS',           service: 'API Gateway + Lambda',  cost: 28,   note: 'Pay-per-request baseline' },
    },
    data_pipeline: {
      budget:      { provider: 'Modal',         service: 'Serverless CPU',        cost: 12,   note: 'Pay-per-second compute' },
      performance: { provider: 'Modal',         service: 'Serverless GPU A10G',   cost: 90,   note: 'GPU-accelerated pipelines' },
      default:     { provider: 'AWS',           service: 'Glue + EMR',            cost: 150,  note: 'Managed ETL baseline' },
    },
    ml_inference: {
      budget:      { provider: 'Replicate',     service: 'Serverless Inference',  cost: 20,   note: 'Cold-start, per-prediction billing' },
      performance: { provider: 'Modal',         service: 'A100 GPU endpoint',     cost: 200,  note: 'Warm GPU, <200 ms latency' },
      default:     { provider: 'AWS',           service: 'SageMaker Endpoint',    cost: 280,  note: 'Fully managed ML baseline' },
    },
  },

  database: {
    small: { // ≤ 10 GB
      budget:      { provider: 'Supabase',      service: 'Free Tier (Postgres)',  cost: 0,    note: '500 MB DB, pauses after 7d inactivity' },
      performance: { provider: 'Supabase',      service: 'Pro (Postgres)',        cost: 25,   note: '8 GB DB, no pausing' },
      default:     { provider: 'AWS',           service: 'RDS t3.micro',         cost: 28,   note: 'Managed Postgres baseline' },
    },
    medium: { // 10–100 GB
      budget:      { provider: 'Supabase',      service: 'Pro (Postgres)',        cost: 25,   note: '8 GB included, $0.125/GB extra' },
      performance: { provider: 'Neon',          service: 'Launch (Postgres)',     cost: 19,   note: 'Autoscale, branching, $0.09/GB' },
      default:     { provider: 'AWS',           service: 'RDS t3.small',         cost: 55,   note: 'Managed Postgres baseline' },
    },
    large: { // > 100 GB
      budget:      { provider: 'Neon',          service: 'Scale (Postgres)',      cost: 69,   note: '50 GB compute, autoscale' },
      performance: { provider: 'PlanetScale',   service: 'Scaler Pro',           cost: 99,   note: 'Vitess, horizontal sharding' },
      default:     { provider: 'AWS',           service: 'RDS r6g.large',        cost: 180,  note: 'Production Postgres baseline' },
    },
    none: {
      budget:      { provider: '—',             service: 'No database',           cost: 0,    note: 'Stateless workload' },
      performance: { provider: '—',             service: 'No database',           cost: 0,    note: 'Stateless workload' },
      default:     { provider: '—',             service: 'No database',           cost: 0,    note: 'Stateless workload' },
    },
  },

  storage: {
    small: { // ≤ 10 GB
      budget:      { provider: 'Supabase',      service: 'Storage Free',          cost: 0,    note: '1 GB included' },
      performance: { provider: 'Cloudflare',    service: 'R2 Free Tier',          cost: 0,    note: '10 GB/mo free, no egress fees' },
      default:     { provider: 'AWS',           service: 'S3 Standard',           cost: 0.23, note: '$0.023/GB baseline' },
    },
    medium: { // 10–500 GB
      budget:      { provider: 'Cloudflare',    service: 'R2 Standard',           cost: 4.5,  note: '$0.015/GB, zero egress' },
      performance: { provider: 'Cloudflare',    service: 'R2 Standard',           cost: 4.5,  note: '$0.015/GB, zero egress' },
      default:     { provider: 'AWS',           service: 'S3 Standard',           cost: 11.5, note: '$0.023/GB baseline' },
    },
    large: { // > 500 GB
      budget:      { provider: 'Backblaze',     service: 'B2 Cloud Storage',      cost: 6,    note: '$0.006/GB, free egress via CDN' },
      performance: { provider: 'Cloudflare',    service: 'R2 Standard',           cost: 15,   note: '$0.015/GB, zero egress' },
      default:     { provider: 'AWS',           service: 'S3 Standard',           cost: 30,   note: '$0.023/GB + egress baseline' },
    },
  },

  cdn: {
    budget:      { provider: 'Cloudflare',    service: 'CDN Free',              cost: 0,    note: 'Unlimited bandwidth, global PoPs' },
    performance: { provider: 'Cloudflare',    service: 'CDN Pro',               cost: 20,   note: 'Image optimization, WAF' },
    default:     { provider: 'AWS',           service: 'CloudFront',            cost: 15,   note: '$0.0085/GB transfer baseline' },
  },

  auth: {
    budget:      { provider: 'Supabase',      service: 'Auth Free',             cost: 0,    note: '50k MAU free' },
    performance: { provider: 'Supabase',      service: 'Auth Pro',              cost: 25,   note: '100k MAU, custom SMTP' },
    default:     { provider: 'Auth0',         service: 'Essentials',            cost: 35,   note: '1k MAU, $0.0035/extra MAU' },
  },
}

function dbTier(storageGb) {
  if (storageGb === 0) return 'none'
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
  }
  return map[workloadType] ?? 'web_app'
}

/**
 * Recommends a cost-optimized cloud stack and computes a default comparison.
 *
 * @param {object}  input
 * @param {string}  input.workloadType     - 'web_app' | 'api' | 'data_pipeline' | 'ml_inference' | 'static_site'
 * @param {number}  input.monthlyRequests  - estimated monthly requests
 * @param {number}  input.storageGb        - total storage needed in GB
 * @param {boolean} input.needsDb          - whether a database is required
 * @param {boolean} input.needsAuth        - whether user authentication is required
 *
 * @returns {{ services: object[], defaultCost: number, optimizedCost: number, savings: number }}
 */
export function recommend({ workloadType, monthlyRequests, storageGb, needsDb, needsAuth }) {
  const ckKey = computeKey(workloadType)
  const dbKey = needsDb ? dbTier(storageGb) : 'none'
  const stKey = storageTier(storageGb)

  // High-traffic workloads get performance tier; everything else gets budget tier
  const tier = monthlyRequests > 500_000 ? 'performance' : 'budget'

  const picks = {
    compute:  CATALOG.compute[ckKey][tier],
    database: CATALOG.database[dbKey][tier],
    storage:  CATALOG.storage[stKey][tier],
    cdn:      CATALOG.cdn[tier],
    auth:     needsAuth ? CATALOG.auth[tier] : null,
  }

  const defaults = {
    compute:  CATALOG.compute[ckKey].default,
    database: CATALOG.database[dbKey].default,
    storage:  CATALOG.storage[stKey].default,
    cdn:      CATALOG.cdn.default,
    auth:     needsAuth ? CATALOG.auth.default : null,
  }

  const services = Object.entries(picks)
    .filter(([, v]) => v !== null && v.provider !== '—')
    .map(([category, v]) => ({ category, ...v }))

  const optimizedCost = services.reduce((sum, s) => sum + s.cost, 0)

  const defaultCost = Object.values(defaults)
    .filter(v => v !== null && v.provider !== '—')
    .reduce((sum, s) => sum + s.cost, 0)

  return {
    services,
    defaultCost:    Math.round(defaultCost * 100) / 100,
    optimizedCost:  Math.round(optimizedCost * 100) / 100,
    savings:        Math.round((defaultCost - optimizedCost) * 100) / 100,
  }
}
