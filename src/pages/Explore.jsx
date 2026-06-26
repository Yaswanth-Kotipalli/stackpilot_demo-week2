import { recommend } from '../lib/recommender'

const EXAMPLE_STACKS = [
  {
    id: 'saas-mvp',
    name: 'SaaS MVP',
    description: 'A lean multi-tenant SaaS app for a 1–3 person founding team. Minimize costs, maximize speed to market.',
    icon: '🚀',
    color: 'from-indigo-600 to-violet-600',
    tags: ['Startup', 'Web App', 'Auth', 'Database'],
    params: {
      workloadType: 'web_app',
      monthlyRequests: 80_000,
      storageGb: 8,
      needsDb: true,
      needsAuth: true,
      needsMonitoring: true,
      needsEmail: true,
      teamSize: 2,
      slaRequirement: 'best_effort',
      region: 'us',
    },
  },
  {
    id: 'ecommerce-store',
    name: 'E-commerce Store',
    description: 'A product catalog and checkout flow with CDN-optimized images, fast global delivery, and Postgres for orders.',
    icon: '🛍️',
    color: 'from-orange-600 to-pink-600',
    tags: ['E-commerce', 'CDN', 'Database', 'Storage'],
    params: {
      workloadType: 'ecommerce',
      monthlyRequests: 300_000,
      storageGb: 200,
      needsDb: true,
      needsAuth: true,
      needsMonitoring: true,
      needsEmail: true,
      teamSize: 4,
      slaRequirement: 'standard',
      region: 'global',
    },
  },
  {
    id: 'ai-app',
    name: 'AI / ML Product',
    description: 'Serverless ML inference endpoint with GPU acceleration, object storage for model weights, and usage-based billing.',
    icon: '🤖',
    color: 'from-cyan-600 to-blue-600',
    tags: ['ML Inference', 'GPU', 'Serverless', 'Storage'],
    params: {
      workloadType: 'ml_inference',
      monthlyRequests: 200_000,
      storageGb: 100,
      needsDb: true,
      needsAuth: true,
      needsMonitoring: true,
      needsEmail: false,
      teamSize: 3,
      slaRequirement: 'standard',
      region: 'us',
    },
  },
  {
    id: 'data-platform',
    name: 'Data Pipeline Platform',
    description: 'Scheduled ETL jobs, batch processing, and data transformation with pay-per-second serverless compute.',
    icon: '🔄',
    color: 'from-green-600 to-teal-600',
    tags: ['ETL', 'Batch', 'Serverless Compute', 'Storage'],
    params: {
      workloadType: 'data_pipeline',
      monthlyRequests: 50_000,
      storageGb: 500,
      needsDb: true,
      needsAuth: false,
      needsMonitoring: true,
      needsEmail: false,
      teamSize: 5,
      slaRequirement: 'standard',
      region: 'us',
    },
  },
  {
    id: 'static-blog',
    name: 'Static Blog / Portfolio',
    description: 'Zero-cost static site with global CDN. Perfect for personal sites, docs, and marketing landing pages.',
    icon: '📄',
    color: 'from-gray-600 to-slate-600',
    tags: ['Static', 'Free', 'CDN', 'Jamstack'],
    params: {
      workloadType: 'static_site',
      monthlyRequests: 20_000,
      storageGb: 2,
      needsDb: false,
      needsAuth: false,
      needsMonitoring: false,
      needsEmail: false,
      teamSize: 1,
      slaRequirement: 'best_effort',
      region: 'global',
    },
  },
  {
    id: 'mobile-app',
    name: 'Mobile App Backend',
    description: 'Full-featured backend for iOS/Android: real-time DB, push notifications, auth, and file storage.',
    icon: '📱',
    color: 'from-purple-600 to-pink-600',
    tags: ['Mobile', 'Realtime', 'Auth', 'Storage'],
    params: {
      workloadType: 'mobile_backend',
      monthlyRequests: 500_000,
      storageGb: 50,
      needsDb: true,
      needsAuth: true,
      needsMonitoring: true,
      needsEmail: true,
      teamSize: 3,
      slaRequirement: 'standard',
      region: 'us',
    },
  },
  {
    id: 'high-scale-api',
    name: 'High-Scale API',
    description: 'Edge-deployed REST/GraphQL API serving millions of requests per month with sub-50ms global latency.',
    icon: '⚡',
    color: 'from-yellow-600 to-orange-600',
    tags: ['API', 'Edge', 'High-Traffic', 'Serverless'],
    params: {
      workloadType: 'api',
      monthlyRequests: 5_000_000,
      storageGb: 20,
      needsDb: true,
      needsAuth: true,
      needsMonitoring: true,
      needsEmail: false,
      teamSize: 8,
      slaRequirement: 'enterprise',
      region: 'global',
    },
  },
  {
    id: 'enterprise-saas',
    name: 'Enterprise SaaS',
    description: 'Multi-region, 99.9%+ SLA, SSO/SAML auth, PITR backups, APM monitoring — ready for Fortune 500 customers.',
    icon: '🏢',
    color: 'from-red-700 to-rose-600',
    tags: ['Enterprise', 'Multi-Region', 'SLA', 'Compliance'],
    params: {
      workloadType: 'web_app',
      monthlyRequests: 2_000_000,
      storageGb: 300,
      needsDb: true,
      needsAuth: true,
      needsMonitoring: true,
      needsEmail: true,
      teamSize: 25,
      slaRequirement: 'enterprise',
      region: 'global',
    },
  },
]

const CATEGORY_ICONS = {
  compute: '⚙️', database: '🗄️', storage: '📦',
  cdn: '🌐', auth: '🔐', monitoring: '📊', email: '✉️',
}

function fmt(n) { return `$${Number(n).toFixed(2)}` }

function StackCard({ stack, onLoad }) {
  const result = recommend(stack.params)
  const savingsPct = result.defaultCost > 0
    ? Math.round((result.savings / result.defaultCost) * 100)
    : 0

  return (
    <div className="group bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-gray-700 transition-all hover:shadow-xl hover:shadow-black/40 hover:-translate-y-0.5">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stack.color} flex items-center justify-center text-xl shadow-lg`}>
            {stack.icon}
          </div>
          <div>
            <h3 className="font-bold text-white text-base leading-tight">{stack.name}</h3>
            <div className="flex flex-wrap gap-1 mt-1">
              {stack.tags.map(tag => (
                <span key={tag} className="text-xs bg-gray-800 text-gray-500 border border-gray-700 px-1.5 py-0.5 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-sm font-bold text-indigo-300">{fmt(result.optimizedCost)}<span className="text-xs text-gray-600">/mo</span></div>
          {savingsPct > 0 && (
            <div className="text-xs text-green-400 mt-0.5">saves {savingsPct}%</div>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 leading-relaxed mb-4">{stack.description}</p>

      {/* Service chips */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {result.services.map((svc, i) => (
          <span key={i} className="inline-flex items-center gap-1 text-xs bg-gray-800/80 text-gray-400 border border-gray-700/80 px-2 py-1 rounded-full">
            {CATEGORY_ICONS[svc.category] ?? '☁️'}
            <span className="text-gray-300">{svc.provider}</span>
            {svc.cost === 0 && <span className="text-green-500 font-medium">Free</span>}
          </span>
        ))}
      </div>

      {/* Load button */}
      <button
        onClick={() => onLoad(stack)}
        className={`w-full py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r ${stack.color} text-white opacity-90 hover:opacity-100 transition-all hover:shadow-lg`}
      >
        View full stack →
      </button>
    </div>
  )
}

export default function Explore({ onLoadStack }) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Explore stacks</h1>
        <p className="text-gray-500 text-sm mt-1">
          Real-world cloud architectures with actual 2025 pricing. Click any stack to see the full breakdown and deployment pathway.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {EXAMPLE_STACKS.map(stack => (
          <StackCard key={stack.id} stack={stack} onLoad={onLoadStack} />
        ))}
      </div>
    </div>
  )
}
