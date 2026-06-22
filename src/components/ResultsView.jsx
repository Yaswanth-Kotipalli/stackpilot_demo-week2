import { useAuth } from '../contexts/AuthContext'

const CATEGORY_LABELS = {
  compute:  'Compute',
  database: 'Database',
  storage:  'Storage',
  cdn:      'CDN',
  auth:     'Auth',
}

const CATEGORY_ICONS = {
  compute:  '⚙️',
  database: '🗄️',
  storage:  '📦',
  cdn:      '🌐',
  auth:     '🔐',
}

function fmt(n) {
  return `$${Number(n).toFixed(2)}`
}

export default function ResultsView({ result, onSave, onBack, saving }) {
  const { user } = useAuth()
  const { services, defaultCost, optimizedCost, savings } = result
  const savingsPct = defaultCost > 0 ? Math.round((savings / defaultCost) * 100) : 0

  return (
    <div className="space-y-6">
      {/* Cost comparison banner */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-4 text-center">
          <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">Default stack</div>
          <div className="text-2xl font-bold text-gray-300">{fmt(defaultCost)}</div>
          <div className="text-xs text-gray-600 mt-0.5">/month</div>
        </div>
        <div className="bg-green-900/30 border border-green-700/50 rounded-xl p-4 text-center">
          <div className="text-xs text-green-500 uppercase tracking-wide mb-1">You save</div>
          <div className="text-2xl font-bold text-green-400">{fmt(savings)}</div>
          <div className="text-xs text-green-600 mt-0.5">{savingsPct}% cheaper</div>
        </div>
        <div className="bg-indigo-900/30 border border-indigo-700/50 rounded-xl p-4 text-center">
          <div className="text-xs text-indigo-400 uppercase tracking-wide mb-1">Optimized</div>
          <div className="text-2xl font-bold text-indigo-300">{fmt(optimizedCost)}</div>
          <div className="text-xs text-indigo-600 mt-0.5">/month</div>
        </div>
      </div>

      {/* Service breakdown */}
      <div>
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3">Recommended stack</h3>
        <div className="space-y-2">
          {services.map((svc, i) => (
            <div
              key={i}
              className="flex items-center justify-between bg-gray-800 border border-gray-700 rounded-lg px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{CATEGORY_ICONS[svc.category] ?? '☁️'}</span>
                <div>
                  <div className="text-sm font-medium text-white">{svc.provider} — {svc.service}</div>
                  <div className="text-xs text-gray-500">{CATEGORY_LABELS[svc.category]} · {svc.note}</div>
                </div>
              </div>
              <div className="text-sm font-semibold text-indigo-300 ml-4 shrink-0">
                {svc.cost === 0 ? 'Free' : fmt(svc.cost) + '/mo'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Savings bar */}
      {defaultCost > 0 && (
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Optimized cost</span>
            <span>Default cost</span>
          </div>
          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full"
              style={{ width: `${Math.min(100, (optimizedCost / defaultCost) * 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 border border-gray-700 text-gray-400 hover:text-white hover:border-gray-600 font-medium py-2.5 rounded-lg transition-colors text-sm"
        >
          ← Edit requirements
        </button>
        {user ? (
          <button
            onClick={onSave}
            disabled={saving}
            className="flex-1 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-900 disabled:cursor-not-allowed text-white font-medium py-2.5 rounded-lg transition-colors text-sm"
          >
            {saving ? 'Saving…' : '💾 Save pipeline'}
          </button>
        ) : (
          <div className="flex-1 bg-gray-800 border border-dashed border-gray-600 rounded-lg px-4 py-2.5 text-center text-sm text-gray-500">
            <span className="text-gray-400">Sign in to save this pipeline</span>
          </div>
        )}
      </div>
    </div>
  )
}
