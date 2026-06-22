import { useEffect, useState } from 'react'
import { getPipelines, deletePipeline } from '../lib/pipelines'

const CATEGORY_ICONS = { compute: '⚙️', database: '🗄️', storage: '📦', cdn: '🌐', auth: '🔐' }

function fmt(n) { return `$${Number(n).toFixed(2)}` }

export default function Dashboard({ onNavigate, onEdit }) {
  const [pipelines, setPipelines] = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState(null)
  const [deleting, setDeleting]   = useState(null)

  useEffect(() => {
    load()
  }, [])

  async function load() {
    setLoading(true)
    setError(null)
    try {
      const data = await getPipelines()
      setPipelines(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this pipeline?')) return
    setDeleting(id)
    try {
      await deletePipeline(id)
      setPipelines(prev => prev.filter(p => p.id !== id))
    } catch (err) {
      setError(err.message)
    } finally {
      setDeleting(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">My pipelines</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {pipelines.length} saved stack{pipelines.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => onNavigate('new')}
          className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          + New pipeline
        </button>
      </div>

      {error && (
        <div className="mb-4 bg-red-900/40 border border-red-700 text-red-300 rounded-lg px-4 py-3 text-sm">
          {error}
        </div>
      )}

      {pipelines.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-gray-800 rounded-2xl">
          <p className="text-gray-500 text-lg mb-2">No pipelines yet</p>
          <p className="text-gray-600 text-sm mb-6">Build your first cost-optimized stack</p>
          <button
            onClick={() => onNavigate('new')}
            className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors"
          >
            + New pipeline
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {pipelines.map(pipeline => {
            const savings = pipeline.default_cost - pipeline.optimized_cost
            const savingsPct = pipeline.default_cost > 0
              ? Math.round((savings / pipeline.default_cost) * 100)
              : 0
            const services = pipeline.recommended_services ?? []

            return (
              <div
                key={pipeline.id}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-gray-700 transition-colors"
              >
                {/* Header row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-white font-semibold text-base truncate">{pipeline.name}</h2>
                    <p className="text-gray-500 text-xs mt-0.5">
                      {new Date(pipeline.created_at).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                      {' · '}{pipeline.requirements?.workloadType?.replace('_', ' ') ?? ''}
                    </p>
                  </div>
                  {/* Cost badges */}
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs bg-green-900/40 text-green-400 border border-green-800 px-2 py-1 rounded-full">
                      {fmt(pipeline.optimized_cost)}/mo
                    </span>
                    {savingsPct > 0 && (
                      <span className="text-xs bg-indigo-900/40 text-indigo-400 border border-indigo-800 px-2 py-1 rounded-full">
                        saves {savingsPct}%
                      </span>
                    )}
                  </div>
                </div>

                {/* Service chips */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {services.map((svc, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 text-xs bg-gray-800 text-gray-400 border border-gray-700 px-2.5 py-1 rounded-full"
                    >
                      {CATEGORY_ICONS[svc.category] ?? '☁️'} {svc.provider}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-800">
                  <button
                    onClick={() => onEdit(pipeline)}
                    className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    Edit / re-run
                  </button>
                  <span className="text-gray-700">·</span>
                  <button
                    onClick={() => handleDelete(pipeline.id)}
                    disabled={deleting === pipeline.id}
                    className="text-sm text-gray-600 hover:text-red-400 transition-colors disabled:opacity-50"
                  >
                    {deleting === pipeline.id ? 'Deleting…' : 'Delete'}
                  </button>
                  <div className="ml-auto text-xs text-gray-600">
                    Default: {fmt(pipeline.default_cost)}/mo
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
