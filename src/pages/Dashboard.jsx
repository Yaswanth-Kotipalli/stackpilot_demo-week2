import { useEffect, useState } from 'react'
import { getPipelines, deletePipeline } from '../lib/pipelines'

const CATEGORY_ICONS = { compute: '⚙️', database: '🗄️', storage: '📦', cdn: '🌐', auth: '🔐', monitoring: '📊', email: '✉️' }

function fmt(n) { return `$${Number(n).toFixed(2)}` }

export default function Dashboard({ onNavigate, onEdit }) {
  const [pipelines, setPipelines] = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState(null)
  const [deleting, setDeleting]   = useState(null)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true); setError(null)
    try { setPipelines(await getPipelines()) }
    catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this pipeline?')) return
    setDeleting(id)
    try { await deletePipeline(id); setPipelines(prev => prev.filter(p => p.id !== id)) }
    catch (err) { setError(err.message) }
    finally { setDeleting(null) }
  }

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">My pipelines</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            {pipelines.length} saved stack{pipelines.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => onNavigate('new')}
          className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-blue-200 hover:-translate-y-0.5 active:translate-y-0"
        >
          + New pipeline
        </button>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm">{error}</div>
      )}

      {pipelines.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-blue-200 rounded-2xl bg-white">
          <div className="text-5xl mb-4">🏗️</div>
          <p className="text-slate-600 text-lg font-semibold mb-1">No pipelines yet</p>
          <p className="text-slate-400 text-sm mb-6">Build your first cost-optimized stack</p>
          <button
            onClick={() => onNavigate('new')}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-all shadow-md shadow-blue-200"
          >
            + New pipeline
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {pipelines.map(pipeline => {
            const savings     = pipeline.default_cost - pipeline.optimized_cost
            const savingsPct  = pipeline.default_cost > 0
              ? Math.round((savings / pipeline.default_cost) * 100) : 0
            const services    = pipeline.recommended_services ?? []
            return (
              <div key={pipeline.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-md hover:shadow-blue-50 transition-all"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-slate-900 font-bold text-base truncate">{pipeline.name}</h2>
                    <p className="text-slate-400 text-xs mt-0.5">
                      {new Date(pipeline.created_at).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                      {' · '}{pipeline.requirements?.workloadType?.replace('_', ' ') ?? ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2.5 py-1 rounded-full font-semibold">
                      {fmt(pipeline.optimized_cost)}/mo
                    </span>
                    {savingsPct > 0 && (
                      <span className="text-xs bg-green-50 text-green-700 border border-green-200 px-2.5 py-1 rounded-full font-semibold">
                        saves {savingsPct}%
                      </span>
                    )}
                  </div>
                </div>

                {/* Service chips */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {services.map((svc, i) => (
                    <span key={i}
                      className="inline-flex items-center gap-1 text-xs bg-slate-50 text-slate-600 border border-slate-200 px-2.5 py-1 rounded-full">
                      {CATEGORY_ICONS[svc.category] ?? '☁️'}
                      <span className="text-slate-700 font-medium">{svc.provider}</span>
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                  <button
                    onClick={() => onEdit(pipeline)}
                    className="text-sm text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                  >
                    Edit / re-run
                  </button>
                  <span className="text-slate-300">·</span>
                  <button
                    onClick={() => handleDelete(pipeline.id)}
                    disabled={deleting === pipeline.id}
                    className="text-sm text-slate-400 hover:text-red-500 transition-colors disabled:opacity-50"
                  >
                    {deleting === pipeline.id ? 'Deleting…' : 'Delete'}
                  </button>
                  <div className="ml-auto text-xs text-slate-400">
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
