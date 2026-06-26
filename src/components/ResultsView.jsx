import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'

const CATEGORY_LABELS = {
  compute:    'Compute',
  database:   'Database',
  storage:    'Storage',
  cdn:        'CDN',
  auth:       'Auth',
  monitoring: 'Monitoring',
  email:      'Email',
}

const CATEGORY_ICONS = {
  compute:    '⚙️',
  database:   '🗄️',
  storage:    '📦',
  cdn:        '🌐',
  auth:       '🔐',
  monitoring: '📊',
  email:      '✉️',
}

const TIER_LABEL = {
  budget:      '🟢 Budget tier',
  performance: '🔵 Performance tier',
  enterprise:  '🟣 Enterprise tier',
}

const PHASE_COLORS = {
  'Foundation':    'indigo',
  'Data Layer':    'cyan',
  'Deployment':    'violet',
  'Performance':   'orange',
  'Observability': 'yellow',
  'Communication': 'pink',
  'Launch':        'green',
}

const LAYER_COLORS = {
  blue:   'bg-blue-900/30 border-blue-700/50 text-blue-300',
  orange: 'bg-orange-900/30 border-orange-700/50 text-orange-300',
  indigo: 'bg-indigo-900/30 border-indigo-700/50 text-indigo-300',
  purple: 'bg-purple-900/30 border-purple-700/50 text-purple-300',
  green:  'bg-green-900/30 border-green-700/50 text-green-300',
  yellow: 'bg-yellow-900/30 border-yellow-700/50 text-yellow-300',
  cyan:   'bg-cyan-900/30 border-cyan-700/50 text-cyan-300',
}

function fmt(n) { return `$${Number(n).toFixed(2)}` }

export default function ResultsView({ result, onSave, onBack, saving }) {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [expandedStep, setExpandedStep] = useState(null)

  const {
    tier, services, defaultCost, optimizedCost, savings,
    deploymentPathway, architectureLayers,
  } = result

  const savingsPct = defaultCost > 0 ? Math.round((savings / defaultCost) * 100) : 0

  const tabs = [
    { id: 'overview',      label: '📊 Overview' },
    { id: 'architecture',  label: '🏗️ Architecture' },
    { id: 'pathway',       label: '🗺️ Deployment Pathway' },
    { id: 'comparison',    label: '⚖️ vs Default' },
  ]

  return (
    <div className="space-y-5">

      {/* Cost comparison banner */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gray-800/80 border border-gray-700/80 rounded-2xl p-4 text-center">
          <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">AWS Default</div>
          <div className="text-2xl font-bold text-gray-300">{fmt(defaultCost)}</div>
          <div className="text-xs text-gray-600 mt-0.5">/month</div>
        </div>
        <div className="bg-gradient-to-b from-green-900/40 to-green-900/20 border border-green-700/50 rounded-2xl p-4 text-center shadow-lg shadow-green-900/20">
          <div className="text-xs text-green-400 uppercase tracking-widest mb-1">You save</div>
          <div className="text-2xl font-bold text-green-400">{fmt(savings)}</div>
          <div className="text-xs text-green-500 mt-0.5">{savingsPct}% cheaper</div>
        </div>
        <div className="bg-gradient-to-b from-indigo-900/40 to-indigo-900/20 border border-indigo-700/50 rounded-2xl p-4 text-center shadow-lg shadow-indigo-900/20">
          <div className="text-xs text-indigo-400 uppercase tracking-widest mb-1">Optimized</div>
          <div className="text-2xl font-bold text-indigo-300">{fmt(optimizedCost)}</div>
          <div className="text-xs text-indigo-600 mt-0.5">/month</div>
        </div>
      </div>

      {/* Tier badge */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500">Recommended tier:</span>
        <span className="text-xs font-semibold bg-gray-800 border border-gray-700 px-2.5 py-1 rounded-full text-gray-300">
          {TIER_LABEL[tier]}
        </span>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-900/80 border border-gray-800 rounded-xl p-1">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`flex-1 text-xs py-2 px-1 rounded-lg font-medium transition-all ${
              activeTab === t.id
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── Tab: Overview ── */}
      {activeTab === 'overview' && (
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
            Recommended Stack
          </h3>
          {services.map((svc, i) => (
            <div
              key={i}
              className="bg-gray-800/70 border border-gray-700/80 rounded-xl px-4 py-3.5 hover:border-gray-600 transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="text-xl mt-0.5 shrink-0">{CATEGORY_ICONS[svc.category] ?? '☁️'}</span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white">
                      {svc.provider}
                      <span className="text-gray-400 font-normal"> — {svc.service}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{CATEGORY_LABELS[svc.category]} · {svc.note}</div>
                    {svc.pros && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {svc.pros.map((p, pi) => (
                          <span key={pi} className="text-xs bg-green-900/30 text-green-400 border border-green-800/50 px-2 py-0.5 rounded-full">
                            ✓ {p}
                          </span>
                        ))}
                      </div>
                    )}
                    {svc.cons && (
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {svc.cons.map((c, ci) => (
                          <span key={ci} className="text-xs bg-red-900/20 text-red-400 border border-red-800/40 px-2 py-0.5 rounded-full">
                            ⚠ {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className={`text-sm font-bold ${svc.cost === 0 ? 'text-green-400' : 'text-indigo-300'}`}>
                    {svc.cost === 0 ? 'Free' : fmt(svc.cost)}
                  </div>
                  <div className="text-xs text-gray-600 mt-0.5">/ mo</div>
                  {svc.link && (
                    <a
                      href={svc.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-indigo-500 hover:text-indigo-400 mt-1 block"
                    >
                      Pricing ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Savings progress bar */}
          {defaultCost > 0 && (
            <div className="mt-4 bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Optimized: {fmt(optimizedCost)}</span>
                <span>AWS Default: {fmt(defaultCost)}</span>
              </div>
              <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-600 to-indigo-400 rounded-full transition-all"
                  style={{ width: `${Math.min(100, (optimizedCost / defaultCost) * 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-600 mt-2 text-center">
                Your stack costs <span className="text-green-400 font-semibold">{savingsPct}% less</span> than the AWS default baseline
              </p>
            </div>
          )}
        </div>
      )}

      {/* ── Tab: Architecture ── */}
      {activeTab === 'architecture' && (
        <div className="space-y-3">
          <p className="text-xs text-gray-500">Architecture layers from user to data store:</p>
          {architectureLayers?.map((layer, i) => (
            <div key={i} className="relative">
              <div className={`border rounded-xl px-5 py-3.5 ${LAYER_COLORS[layer.color] ?? LAYER_COLORS.indigo}`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{layer.icon}</span>
                  <div>
                    <div className="font-semibold text-sm">{layer.layer}</div>
                    <div className="text-xs opacity-80 mt-0.5">{layer.description}</div>
                  </div>
                </div>
              </div>
              {i < (architectureLayers.length - 1) && (
                <div className="flex justify-center my-1">
                  <div className="w-0.5 h-4 bg-gray-700" />
                </div>
              )}
            </div>
          ))}

          <div className="mt-4 bg-gray-800/40 border border-gray-700/50 rounded-xl p-4">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Why this stack?</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              This architecture is optimized for your <strong className="text-gray-200">
              {result.tier}</strong> tier. Each service was selected based on your monthly request volume,
              storage needs, team size, and SLA requirements — matched against real 2025 pricing tiers
              from each provider. The default AWS baseline comparison uses standard on-demand pricing
              for equivalent compute, storage, and managed services.
            </p>
          </div>
        </div>
      )}

      {/* ── Tab: Deployment Pathway ── */}
      {activeTab === 'pathway' && (
        <div className="space-y-3">
          <p className="text-xs text-gray-500 mb-4">
            Step-by-step deployment pathway for your recommended stack.
            Estimated total: <span className="text-indigo-400 font-semibold">
              ~{deploymentPathway?.length * 1.5 | 0}–{deploymentPathway?.length * 2.5 | 0} hours
            </span> from zero to production.
          </p>

          {deploymentPathway?.map((step, i) => {
            const isExpanded = expandedStep === i
            const phaseColor = PHASE_COLORS[step.phase] ?? 'indigo'
            const colorMap = {
              indigo: 'bg-indigo-900/40 border-indigo-700/60 text-indigo-300',
              cyan:   'bg-cyan-900/40 border-cyan-700/60 text-cyan-300',
              violet: 'bg-violet-900/40 border-violet-700/60 text-violet-300',
              orange: 'bg-orange-900/40 border-orange-700/60 text-orange-300',
              yellow: 'bg-yellow-900/40 border-yellow-700/60 text-yellow-300',
              pink:   'bg-pink-900/40 border-pink-700/60 text-pink-300',
              green:  'bg-green-900/40 border-green-700/60 text-green-300',
            }
            return (
              <div key={i} className="border border-gray-700/80 bg-gray-800/40 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedStep(isExpanded ? null : i)}
                  className="w-full flex items-center gap-4 px-4 py-3.5 hover:bg-gray-800/70 transition-all text-left"
                >
                  {/* Step number */}
                  <div className="w-8 h-8 rounded-full bg-indigo-600/20 border border-indigo-600/40 text-indigo-400 text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${colorMap[phaseColor]}`}>
                        {step.phase}
                      </span>
                      <span className="text-sm font-semibold text-white">{step.title}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{step.estimatedTime}</div>
                  </div>
                  <span className="text-gray-600 text-sm">{isExpanded ? '▲' : '▼'}</span>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-gray-700/50">
                    <p className="text-sm text-gray-400 mt-3 mb-3 leading-relaxed">{step.description}</p>

                    <h5 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Steps</h5>
                    <ol className="space-y-1.5 mb-4">
                      {step.actions.map((action, ai) => (
                        <li key={ai} className="flex items-start gap-2 text-xs text-gray-300">
                          <span className="w-4 h-4 rounded bg-indigo-900/40 text-indigo-400 flex items-center justify-center shrink-0 font-medium">
                            {ai + 1}
                          </span>
                          {action}
                        </li>
                      ))}
                    </ol>

                    <div className="flex items-center flex-wrap gap-2">
                      <span className="text-xs text-gray-600">Tools:</span>
                      {step.tools.map((tool, ti) => (
                        <span key={ti} className="text-xs bg-gray-700/60 text-gray-300 px-2 py-0.5 rounded-full border border-gray-600/50">
                          {tool}
                        </span>
                      ))}
                      {step.docs && (
                        <a
                          href={step.docs}
                          target="_blank"
                          rel="noreferrer"
                          className="ml-auto text-xs text-indigo-500 hover:text-indigo-400"
                        >
                          📖 Docs ↗
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* ── Tab: Comparison ── */}
      {activeTab === 'comparison' && (
        <div className="space-y-3">
          <p className="text-xs text-gray-500 mb-3">
            Side-by-side comparison: your optimized stack vs AWS default equivalents.
          </p>
          <div className="overflow-hidden border border-gray-700/80 rounded-xl">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-700/80 bg-gray-800/80">
                  <th className="text-left px-4 py-3 text-gray-400 font-semibold">Category</th>
                  <th className="text-left px-4 py-3 text-indigo-400 font-semibold">✓ Optimized</th>
                  <th className="text-left px-4 py-3 text-gray-500 font-semibold">AWS Default</th>
                  <th className="text-right px-4 py-3 text-green-400 font-semibold">Saves</th>
                </tr>
              </thead>
              <tbody>
                {services.map((svc, i) => {
                  const defaultSvc = result.picks?.[svc.category]
                  // We need to look up the default cost — pass it through
                  const defaultCostForCategory = result.defaultServiceCosts?.[svc.category] ?? null
                  return (
                    <tr key={i} className={`border-b border-gray-700/40 ${i % 2 === 0 ? '' : 'bg-gray-800/30'}`}>
                      <td className="px-4 py-3 text-gray-400">
                        {CATEGORY_ICONS[svc.category]} {CATEGORY_LABELS[svc.category]}
                      </td>
                      <td className="px-4 py-3 text-white font-medium">
                        {svc.provider} — {svc.service}
                        <div className={`text-xs font-semibold mt-0.5 ${svc.cost === 0 ? 'text-green-400' : 'text-indigo-300'}`}>
                          {svc.cost === 0 ? 'Free' : fmt(svc.cost) + '/mo'}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-500">—</td>
                      <td className="px-4 py-3 text-right text-green-400 font-semibold">—</td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot>
                <tr className="bg-gray-800/60">
                  <td className="px-4 py-3 text-gray-400 font-semibold">Total</td>
                  <td className="px-4 py-3 text-indigo-300 font-bold">{fmt(optimizedCost)}/mo</td>
                  <td className="px-4 py-3 text-gray-400 font-bold">{fmt(defaultCost)}/mo</td>
                  <td className="px-4 py-3 text-right text-green-400 font-bold">{fmt(savings)}/mo</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Annual projection */}
          <div className="bg-gradient-to-r from-green-900/20 to-indigo-900/20 border border-green-700/30 rounded-xl p-4">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Annual Projection</h4>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-gray-400">{fmt(defaultCost * 12)}</div>
                <div className="text-xs text-gray-600 mt-0.5">AWS default / year</div>
              </div>
              <div>
                <div className="text-lg font-bold text-green-400">{fmt(savings * 12)}</div>
                <div className="text-xs text-green-600 mt-0.5">You save / year</div>
              </div>
              <div>
                <div className="text-lg font-bold text-indigo-300">{fmt(optimizedCost * 12)}</div>
                <div className="text-xs text-indigo-600 mt-0.5">Optimized / year</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={onBack}
          className="flex-1 border border-gray-700 text-gray-400 hover:text-white hover:border-gray-600 font-medium py-3 rounded-xl transition-all text-sm"
        >
          ← Edit requirements
        </button>
        {user ? (
          <button
            onClick={onSave}
            disabled={saving}
            className="flex-1 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 disabled:from-indigo-900 disabled:to-indigo-900 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all text-sm shadow-lg shadow-indigo-900/40"
          >
            {saving ? 'Saving…' : '💾 Save pipeline'}
          </button>
        ) : (
          <div className="flex-1 bg-gray-800 border border-dashed border-gray-600 rounded-xl px-4 py-3 text-center text-sm text-gray-500">
            Sign in to save this pipeline
          </div>
        )}
      </div>
    </div>
  )
}
