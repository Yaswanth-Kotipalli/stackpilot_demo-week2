import { useState } from 'react'

const WORKLOAD_OPTIONS = [
  { value: 'web_app',       label: 'Web App',        desc: 'Server-side rendered or SPA' },
  { value: 'api',           label: 'API / Backend',  desc: 'REST or GraphQL service' },
  { value: 'static_site',   label: 'Static Site',    desc: 'Jamstack / marketing site' },
  { value: 'data_pipeline', label: 'Data Pipeline',  desc: 'ETL, batch processing' },
  { value: 'ml_inference',  label: 'ML Inference',   desc: 'Model serving endpoint' },
]

const DEFAULTS = {
  name: '',
  workloadType: 'web_app',
  monthlyRequests: 100000,
  storageGb: 10,
  needsDb: true,
  needsAuth: true,
}

export default function RequirementsForm({ onResults, initialValues }) {
  const [form, setForm] = useState(initialValues ?? DEFAULTS)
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

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Pipeline name */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Pipeline name</label>
        <input
          type="text"
          required
          value={form.name}
          onChange={e => set('name', e.target.value)}
          placeholder="e.g. SaaS MVP stack"
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        />
      </div>

      {/* Workload type */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Workload type</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {WORKLOAD_OPTIONS.map(opt => (
            <button
              key={opt.value}
              type="button"
              onClick={() => set('workloadType', opt.value)}
              className={`text-left px-4 py-3 rounded-lg border transition-colors ${
                form.workloadType === opt.value
                  ? 'border-indigo-500 bg-indigo-500/10 text-indigo-300'
                  : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
              }`}
            >
              <div className="font-medium text-sm">{opt.label}</div>
              <div className="text-xs mt-0.5 opacity-70">{opt.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Monthly requests */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">
          Monthly requests{' '}
          <span className="text-gray-500 font-normal">({Number(form.monthlyRequests).toLocaleString()})</span>
        </label>
        <input
          type="range"
          min={0}
          max={5000000}
          step={10000}
          value={form.monthlyRequests}
          onChange={e => set('monthlyRequests', Number(e.target.value))}
          className="w-full accent-indigo-500"
        />
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>0</span><span>500k</span><span>1M</span><span>2.5M</span><span>5M</span>
        </div>
      </div>

      {/* Storage */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">
          Storage needed <span className="text-gray-500 font-normal">({form.storageGb} GB)</span>
        </label>
        <input
          type="range"
          min={0}
          max={1000}
          step={5}
          value={form.storageGb}
          onChange={e => set('storageGb', Number(e.target.value))}
          className="w-full accent-indigo-500"
        />
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>0</span><span>250 GB</span><span>500 GB</span><span>1 TB</span>
        </div>
      </div>

      {/* Toggles */}
      <div className="flex flex-wrap gap-4">
        {[
          { field: 'needsDb',   label: 'Needs a database' },
          { field: 'needsAuth', label: 'Needs user auth' },
        ].map(({ field, label }) => (
          <label key={field} className="flex items-center gap-3 cursor-pointer select-none">
            <div
              onClick={() => set(field, !form[field])}
              className={`w-11 h-6 rounded-full transition-colors relative ${form[field] ? 'bg-indigo-600' : 'bg-gray-700'}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${form[field] ? 'translate-x-5' : ''}`} />
            </div>
            <span className="text-sm text-gray-300">{label}</span>
          </label>
        ))}
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-3 rounded-lg transition-colors"
      >
        Generate Recommendation →
      </button>
    </form>
  )
}
