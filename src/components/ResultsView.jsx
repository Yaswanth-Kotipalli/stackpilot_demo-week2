import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

const CATEGORY_LABELS = {
  compute: 'Compute', database: 'Database', storage: 'Storage',
  cdn: 'CDN', auth: 'Auth', monitoring: 'Monitoring', email: 'Email',
}
const CATEGORY_ICONS = {
  compute: '⚙️', database: '🗄️', storage: '📦',
  cdn: '🌐', auth: '🔐', monitoring: '📊', email: '✉️',
}
const TIER_LABEL = {
  budget: '🟢 Budget tier', performance: '🔵 Performance tier', enterprise: '🟣 Enterprise tier',
}
const PHASE_DOT = {
  'Foundation': 'bg-blue-500', 'Data Layer': 'bg-cyan-500', 'Deployment': 'bg-violet-500',
  'Performance': 'bg-orange-500', 'Observability': 'bg-yellow-500',
  'Communication': 'bg-pink-500', 'Launch': 'bg-green-500',
}
const LAYER_STYLE = {
  blue:   'bg-blue-50 border-blue-200 text-blue-800',
  orange: 'bg-orange-50 border-orange-200 text-orange-800',
  indigo: 'bg-indigo-50 border-indigo-200 text-indigo-800',
  purple: 'bg-purple-50 border-purple-200 text-purple-800',
  green:  'bg-green-50 border-green-200 text-green-800',
  yellow: 'bg-yellow-50 border-yellow-200 text-yellow-800',
  cyan:   'bg-cyan-50 border-cyan-200 text-cyan-800',
}

function fmt(n) { return `$${Number(n).toFixed(2)}` }

export default function ResultsView({ result, onSave, onBack, saving }) {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [expandedStep, setExpandedStep] = useState(null)

  const { tier, services, defaultCost, optimizedCost, savings,
          deploymentPathway, architectureLayers } = result
  const savingsPct = defaultCost > 0 ? Math.round((savings / defaultCost) * 100) : 0

  const tabs = [
    { id: 'overview',     label: '📊 Overview' },
    { id: 'architecture', label: '🏗️ Architecture' },
    { id: 'pathway',      label: '🗺️ Pathway' },
    { id: 'comparison',   label: '⚖️ vs Default' },
  ]

  return (
    <div className="space-y-5">

      {/* Cost banner */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white border border-slate-200 rounded-2xl p-4 text-center shadow-sm">
          <div className="text-xs text-slate-400 uppercase tracking-widest mb-1">AWS Default</div>
          <div className="text-2xl font-extrabold text-slate-700">{fmt(defaultCost)}</div>
          <div className="text-xs text-slate-400 mt-0.5">/month</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center shadow-sm">
          <div className="text-xs text-green-600 uppercase tracking-widest mb-1">You save</div>
          <div className="text-2xl font-extrabold text-green-600">{fmt(savings)}</div>
          <div className="text-xs text-green-500 mt-0.5">{savingsPct}% cheaper</div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-center shadow-sm">
          <div className="text-xs text-blue-600 uppercase tracking-widest mb-1">Optimized</div>
          <div className="text-2xl font-extrabold text-blue-700">{fmt(optimizedCost)}</div>
          <div className="text-xs text-blue-400 mt-0.5">/month</div>
        </div>
      </div>

      {/* Tier badge */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-400">Recommended tier:</span>
        <span className="text-xs font-semibold bg-blue-50 border border-blue-200 text-blue-700 px-2.5 py-1 rounded-full">
          {TIER_LABEL[tier]}
        </span>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 border border-slate-200 rounded-xl p-1">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)}
            className={`flex-1 text-xs py-2 px-1 rounded-lg font-semibold transition-all ${
              activeTab === t.id ? 'bg-white text-blue-700 shadow-sm border border-blue-100' : 'text-slate-500 hover:text-slate-700'
            }`}
          >{t.label}</button>
        ))}
      </div>

      {/* ── Overview ── */}
      {activeTab === 'overview' && (
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Recommended Stack</h3>
          {services.map((svc, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-xl px-4 py-3.5 hover:border-blue-300 hover:shadow-sm transition-all">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="text-xl mt-0.5 shrink-0">{CATEGORY_ICONS[svc.category] ?? '☁️'}</span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-800">
                      {svc.provider}<span className="text-slate-400 font-normal"> — {svc.service}</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">{CATEGORY_LABELS[svc.category]} · {svc.note}</div>
                    {svc.pros && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {svc.pros.map((p, pi) => (
                          <span key={pi} className="text-xs bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">✓ {p}</span>
                        ))}
                      </div>
                    )}
                    {svc.cons && (
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {svc.cons.map((c, ci) => (
                          <span key={ci} className="text-xs bg-orange-50 text-orange-600 border border-orange-200 px-2 py-0.5 rounded-full">⚠ {c}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className={`text-sm font-extrabold ${svc.cost === 0 ? 'text-green-600' : 'text-blue-700'}`}>
                    {svc.cost === 0 ? 'Free' : fmt(svc.cost)}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">/ mo</div>
                  {svc.link && (
                    <a href={svc.link} target="_blank" rel="noreferrer"
                      className="text-xs text-blue-500 hover:text-blue-600 mt-1 block">Pricing ↗</a>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Savings bar */}
          {defaultCost > 0 && (
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
              <div className="flex justify-between text-xs text-slate-500 mb-2">
                <span>Optimized: {fmt(optimizedCost)}</span>
                <span>AWS Default: {fmt(defaultCost)}</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
                  style={{ width: `${Math.min(100, (optimizedCost / defaultCost) * 100)}%` }} />
              </div>
              <p className="text-xs text-slate-500 mt-2 text-center">
                Your stack costs <span className="text-green-600 font-bold">{savingsPct}% less</span> than the AWS baseline
              </p>
            </div>
          )}
        </div>
      )}

      {/* ── Architecture ── */}
      {activeTab === 'architecture' && (
        <div className="space-y-3">
          <p className="text-xs text-slate-500">Architecture layers from users to data store:</p>
          {architectureLayers?.map((layer, i) => (
            <div key={i} className="relative">
              <div className={`border rounded-xl px-5 py-3.5 ${LAYER_STYLE[layer.color] ?? LAYER_STYLE.blue}`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{layer.icon}</span>
                  <div>
                    <div className="font-bold text-sm">{layer.layer}</div>
                    <div className="text-xs opacity-70 mt-0.5">{layer.description}</div>
                  </div>
                </div>
              </div>
              {i < (architectureLayers.length - 1) && (
                <div className="flex justify-center my-1">
                  <div className="w-0.5 h-4 bg-slate-200" />
                </div>
              )}
            </div>
          ))}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h4 className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-2">Why this stack?</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              This architecture is optimized for your <strong>{result.tier}</strong> tier, based on
              your monthly request volume, storage needs, team size, and SLA requirements — matched
              against real 2025 pricing. The AWS baseline uses standard on-demand pricing.
            </p>
          </div>
        </div>
      )}

      {/* ── Deployment Pathway ── */}
      {activeTab === 'pathway' && (
        <div className="space-y-3">
          <p className="text-xs text-slate-500 mb-4">
            Estimated total: <span className="text-blue-600 font-bold">
              ~{(deploymentPathway?.length * 1.5) | 0}–{(deploymentPathway?.length * 2.5) | 0} hours
            </span> from zero to production.
          </p>
          {deploymentPathway?.map((step, i) => {
            const isExpanded = expandedStep === i
            const dotColor = PHASE_DOT[step.phase] ?? 'bg-blue-500'
            return (
              <div key={i} className="border border-slate-200 bg-white rounded-xl overflow-hidden shadow-sm">
                <button type="button" onClick={() => setExpandedStep(isExpanded ? null : i)}
                  className="w-full flex items-center gap-4 px-4 py-3.5 hover:bg-blue-50/50 transition-all text-left"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`w-2 h-2 rounded-full ${dotColor} shrink-0`} />
                      <span className="text-xs text-slate-500 font-medium">{step.phase}</span>
                      <span className="text-sm font-bold text-slate-800">{step.title}</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{step.estimatedTime}</div>
                  </div>
                  <span className="text-slate-400 text-sm">{isExpanded ? '▲' : '▼'}</span>
                </button>
                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-slate-100">
                    <p className="text-sm text-slate-600 mt-3 mb-3 leading-relaxed">{step.description}</p>
                    <h5 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Steps</h5>
                    <ol className="space-y-1.5 mb-4">
                      {step.actions.map((action, ai) => (
                        <li key={ai} className="flex items-start gap-2 text-xs text-slate-700">
                          <span className="w-4 h-4 rounded bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-semibold">{ai + 1}</span>
                          {action}
                        </li>
                      ))}
                    </ol>
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="text-xs text-slate-400">Tools:</span>
                      {step.tools.map((tool, ti) => (
                        <span key={ti} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full border border-slate-200">{tool}</span>
                      ))}
                      {step.docs && (
                        <a href={step.docs} target="_blank" rel="noreferrer"
                          className="ml-auto text-xs text-blue-500 hover:text-blue-600">📖 Docs ↗</a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* ── vs Default ── */}
      {activeTab === 'comparison' && (
        <div className="space-y-3">
          <p className="text-xs text-slate-500 mb-3">Optimized stack vs AWS default equivalents.</p>
          <div className="overflow-hidden border border-slate-200 rounded-xl shadow-sm">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="text-left px-4 py-3 text-slate-500 font-semibold">Category</th>
                  <th className="text-left px-4 py-3 text-blue-600 font-semibold">✓ Optimized</th>
                  <th className="text-right px-4 py-3 text-green-600 font-semibold">Monthly cost</th>
                </tr>
              </thead>
              <tbody>
                {services.map((svc, i) => (
                  <tr key={i} className={`border-b border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                    <td className="px-4 py-3 text-slate-500">
                      {CATEGORY_ICONS[svc.category]} {CATEGORY_LABELS[svc.category]}
                    </td>
                    <td className="px-4 py-3 text-slate-800 font-semibold">
                      {svc.provider} — {svc.service}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={`font-extrabold ${svc.cost === 0 ? 'text-green-600' : 'text-blue-700'}`}>
                        {svc.cost === 0 ? 'Free' : fmt(svc.cost) + '/mo'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-blue-50 border-t border-blue-200">
                  <td className="px-4 py-3 text-slate-700 font-bold">Total</td>
                  <td className="px-4 py-3 text-blue-700 font-extrabold">{fmt(optimizedCost)}/mo</td>
                  <td className="px-4 py-3 text-right text-green-600 font-bold">save {fmt(savings)}/mo</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Annual */}
          <div className="bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200 rounded-xl p-4">
            <h4 className="text-xs font-bold text-slate-600 uppercase tracking-widest mb-3">Annual Projection</h4>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-extrabold text-slate-500">{fmt(defaultCost * 12)}</div>
                <div className="text-xs text-slate-400 mt-0.5">AWS default / year</div>
              </div>
              <div>
                <div className="text-lg font-extrabold text-green-600">{fmt(savings * 12)}</div>
                <div className="text-xs text-green-500 mt-0.5">You save / year</div>
              </div>
              <div>
                <div className="text-lg font-extrabold text-blue-700">{fmt(optimizedCost * 12)}</div>
                <div className="text-xs text-blue-500 mt-0.5">Optimized / year</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button onClick={onBack}
          className="flex-1 border border-slate-200 bg-white text-slate-600 hover:text-blue-600 hover:border-blue-300 font-semibold py-3 rounded-xl transition-all text-sm shadow-sm">
          ← Edit requirements
        </button>
        {user ? (
          <button onClick={onSave} disabled={saving}
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 disabled:from-blue-300 disabled:to-blue-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all text-sm shadow-lg shadow-blue-200">
            {saving ? 'Saving…' : '💾 Save pipeline'}
          </button>
        ) : (
          <div className="flex-1 bg-blue-50 border border-dashed border-blue-300 rounded-xl px-4 py-3 text-center text-sm text-blue-500">
            Sign in to save this pipeline
          </div>
        )}
      </div>
    </div>
  )
}
