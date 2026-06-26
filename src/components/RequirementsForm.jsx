import { useState } from 'react'

const WORKLOAD_OPTIONS = [
  { value: 'web_app',        label: 'Web App',          desc: 'Server-side rendered or SPA', icon: '🌐' },
  { value: 'api',            label: 'API / Backend',    desc: 'REST or GraphQL service',      icon: '⚡' },
  { value: 'static_site',   label: 'Static Site',      desc: 'Jamstack / marketing site',    icon: '📄' },
  { value: 'data_pipeline',  label: 'Data Pipeline',    desc: 'ETL, batch processing',         icon: '🔄' },
  { value: 'ml_inference',   label: 'ML Inference',     desc: 'Model serving endpoint',        icon: '🤖' },
  { value: 'ecommerce',      label: 'E-commerce',       desc: 'Online store / checkout',       icon: '🛍️' },
  { value: 'mobile_backend', label: 'Mobile Backend',   desc: 'iOS / Android API + push',      icon: '📱' },
]

const SLA_OPTIONS = [
  { value: 'best_effort', label: 'Best effort',  desc: 'Dev / hobby project, downtime OK',       icon: '🛠️' },
  { value: 'standard',    label: 'Standard',     desc: '99.5% SLO, startup / small business',    icon: '📈' },
  { value: 'enterprise',  label: 'Enterprise',   desc: '99.9%+ SLA, production critical',         icon: '🏢' },
]

const REGION_OPTIONS = [
  { value: 'us',     label: 'United States',    icon: '🇺🇸' },
  { value: 'eu',     label: 'Europe',           icon: '🇪🇺' },
  { value: 'apac',   label: 'Asia Pacific',     icon: '🌏' },
  { value: 'global', label: 'Multi-region',     icon: '🌍' },
]

const DEFAULTS = {
  name:             '',
  workloadType:     'web_app',
  monthlyRequests:  100_000,
  storageGb:        10,
  needsDb:          true,
  needsAuth:        true,
  needsMonitoring:  false,
  needsEmail:       false,
  teamSize:         1,
  slaRequirement:   'best_effort',
  region:           'us',
}

export default function RequirementsForm({ onResults, initialValues }) {
  const [form, setForm]   = useState(initialValues ?? DEFAULTS)
  const [error, setError] = useState(null)

  function set(field, value) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    if (!form.name.trim()) { setError('Pipeline name is required.'); return }
    if (form.monthlyRequests < 0 || form.storageGb < 0) { setError('Numeric values must be ≥ 0.'); return }
    onResults(form)
  }

  const fmtRequests = n => {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
    if (n >= 1_000)     return `${(n / 1_000).toFixed(0)}k`
    return n.toString()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">

      {/* Pipeline name */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1.5">
          Pipeline name <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          required
          value={form.name}
          onChange={e => set('name', e.target.value)}
          placeholder="e.g. SaaS MVP stack · E-commerce v2"
          className="w-full bg-gray-800/80 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition-all"
        />
      </div>

      {/* Workload type */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Workload type</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
          {WORKLOAD_OPTIONS.map(opt => (
            <button
              key={opt.value}
              type="button"
              onClick={() => set('workloadType', opt.value)}
              className={`text-left px-3 py-3 rounded-xl border transition-all ${
                form.workloadType === opt.value
                  ? 'border-indigo-500 bg-indigo-500/15 text-indigo-300 shadow-[0_0_0_1px_rgba(99,102,241,0.3)]'
                  : 'border-gray-700/80 bg-gray-800/50 text-gray-400 hover:border-gray-600 hover:bg-gray-800'
              }`}
            >
              <div className="text-xl mb-1">{opt.icon}</div>
              <div className="font-medium text-sm leading-tight">{opt.label}</div>
              <div className="text-xs mt-0.5 opacity-60">{opt.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Monthly requests slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-300">Monthly requests</label>
          <span className="text-indigo-400 font-mono font-semibold text-sm bg-indigo-900/30 px-2.5 py-0.5 rounded-lg">
            {fmtRequests(form.monthlyRequests)} / mo
          </span>
        </div>
        <input
          type="range" min={0} max={10_000_000} step={10_000}
          value={form.monthlyRequests}
          onChange={e => set('monthlyRequests', Number(e.target.value))}
          className="w-full accent-indigo-500 h-2"
        />
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>0</span><span>1M</span><span>5M</span><span>10M</span>
        </div>
      </div>

      {/* Storage slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-300">Storage needed</label>
          <span className="text-indigo-400 font-mono font-semibold text-sm bg-indigo-900/30 px-2.5 py-0.5 rounded-lg">
            {form.storageGb >= 1000
              ? `${(form.storageGb / 1000).toFixed(1)} TB`
              : `${form.storageGb} GB`}
          </span>
        </div>
        <input
          type="range" min={0} max={2000} step={5}
          value={form.storageGb}
          onChange={e => set('storageGb', Number(e.target.value))}
          className="w-full accent-indigo-500 h-2"
        />
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>0</span><span>500 GB</span><span>1 TB</span><span>2 TB</span>
        </div>
      </div>

      {/* Team size */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-300">Team size</label>
          <span className="text-indigo-400 font-mono font-semibold text-sm bg-indigo-900/30 px-2.5 py-0.5 rounded-lg">
            {form.teamSize} engineer{form.teamSize !== 1 ? 's' : ''}
          </span>
        </div>
        <input
          type="range" min={1} max={50} step={1}
          value={form.teamSize}
          onChange={e => set('teamSize', Number(e.target.value))}
          className="w-full accent-indigo-500 h-2"
        />
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>1</span><span>10</span><span>25</span><span>50</span>
        </div>
      </div>

      {/* SLA Requirement */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">SLA requirement</label>
        <div className="grid grid-cols-3 gap-2">
          {SLA_OPTIONS.map(opt => (
            <button
              key={opt.value}
              type="button"
              onClick={() => set('slaRequirement', opt.value)}
              className={`text-left px-3 py-3 rounded-xl border transition-all ${
                form.slaRequirement === opt.value
                  ? 'border-indigo-500 bg-indigo-500/15 text-indigo-300 shadow-[0_0_0_1px_rgba(99,102,241,0.3)]'
                  : 'border-gray-700/80 bg-gray-800/50 text-gray-400 hover:border-gray-600 hover:bg-gray-800'
              }`}
            >
              <div className="text-lg mb-1">{opt.icon}</div>
              <div className="font-medium text-sm">{opt.label}</div>
              <div className="text-xs mt-0.5 opacity-60 leading-tight">{opt.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Region */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Primary region</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {REGION_OPTIONS.map(opt => (
            <button
              key={opt.value}
              type="button"
              onClick={() => set('region', opt.value)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm transition-all ${
                form.region === opt.value
                  ? 'border-indigo-500 bg-indigo-500/15 text-indigo-300'
                  : 'border-gray-700/80 bg-gray-800/50 text-gray-400 hover:border-gray-600'
              }`}
            >
              <span className="text-base">{opt.icon}</span>
              <span className="font-medium">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Feature toggles */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-3">Required services</label>
        <div className="grid grid-cols-2 gap-3">
          {[
            { field: 'needsDb',          label: 'Database',        icon: '🗄️',  desc: 'PostgreSQL / MySQL' },
            { field: 'needsAuth',        label: 'Auth',            icon: '🔐',  desc: 'User login / sessions' },
            { field: 'needsMonitoring',  label: 'Monitoring',      icon: '📊',  desc: 'Errors & uptime' },
            { field: 'needsEmail',       label: 'Email sending',   icon: '✉️',  desc: 'Transactional email' },
          ].map(({ field, label, icon, desc }) => (
            <button
              key={field}
              type="button"
              onClick={() => set(field, !form[field])}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all ${
                form[field]
                  ? 'border-indigo-500 bg-indigo-500/15 text-indigo-300'
                  : 'border-gray-700/80 bg-gray-800/50 text-gray-400 hover:border-gray-600'
              }`}
            >
              {/* Toggle indicator */}
              <div className={`w-9 h-5 rounded-full transition-colors relative shrink-0 ${form[field] ? 'bg-indigo-600' : 'bg-gray-700'}`}>
                <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${form[field] ? 'translate-x-4' : ''}`} />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span>{icon}</span>
                  <span className="text-sm font-medium">{label}</span>
                </div>
                <div className="text-xs opacity-60 mt-0.5">{desc}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="bg-red-900/30 border border-red-700/60 text-red-300 rounded-xl px-4 py-3 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-indigo-900/40 hover:shadow-indigo-900/60 hover:-translate-y-0.5 active:translate-y-0"
      >
        Generate Recommendation →
      </button>
    </form>
  )
}
