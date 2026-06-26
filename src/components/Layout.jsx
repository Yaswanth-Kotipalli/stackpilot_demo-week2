import { useAuth } from '../contexts/AuthContext'

export default function Layout({ children, page, onNavigate }) {
  const { user, signOut } = useAuth()

  async function handleSignOut() {
    try { await signOut() } catch (_) { /* ignore */ }
  }

  return (
    <div className="min-h-screen bg-blue-50 text-slate-900">

      {/* Top nav */}
      <nav className="border-b border-blue-100 bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 group"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-sm font-bold shadow-md shadow-blue-200">
              ✦
            </div>
            <span className="text-blue-700 font-extrabold text-base tracking-tight group-hover:text-blue-600 transition-colors">
              StackPilot
            </span>
          </button>

          {/* Nav links */}
          {user && (
            <div className="flex items-center gap-1">
              <button
                onClick={() => onNavigate('new')}
                className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  page === 'new'
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-500 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                + New pipeline
              </button>
              <button
                onClick={() => onNavigate('dashboard')}
                className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  page === 'dashboard'
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'text-slate-500 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={handleSignOut}
                className="text-sm text-slate-400 hover:text-red-500 transition-colors ml-2 px-2 py-1.5"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Page content */}
      <main className="max-w-5xl mx-auto px-5 py-8">
        {children}
      </main>
    </div>
  )
}
