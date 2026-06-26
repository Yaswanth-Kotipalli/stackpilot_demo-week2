import { useAuth } from '../contexts/AuthContext'

export default function Layout({ children, page, onNavigate }) {
  const { user, signOut } = useAuth()

  async function handleSignOut() {
    try { await signOut() } catch (_) { /* ignore */ }
  }

  const navItems = [
    { id: 'explore',   label: '🔍 Explore' },
    { id: 'new',       label: '+ New pipeline' },
    { id: 'dashboard', label: 'Dashboard' },
  ]

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Top nav */}
      <nav className="border-b border-gray-800 bg-gray-950/90 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 group shrink-0"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-sm font-bold shadow">
              ✦
            </div>
            <span className="text-indigo-400 font-bold text-base tracking-tight group-hover:text-indigo-300 transition-colors">
              StackPilot
            </span>
          </button>

          {/* Nav links */}
          <div className="flex items-center gap-1">
            {/* Explore — always visible */}
            <button
              onClick={() => onNavigate('explore')}
              className={`text-sm px-3 py-1.5 rounded-lg transition-colors ${
                page === 'explore'
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              🔍 Explore
            </button>

            {user && (
              <>
                <button
                  onClick={() => onNavigate('new')}
                  className={`text-sm px-3 py-1.5 rounded-lg transition-colors ${
                    page === 'new'
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  + New pipeline
                </button>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className={`text-sm px-3 py-1.5 rounded-lg transition-colors ${
                    page === 'dashboard'
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Dashboard
                </button>
                <button
                  onClick={handleSignOut}
                  className="text-sm text-gray-600 hover:text-gray-400 transition-colors ml-2"
                >
                  Sign out
                </button>
              </>
            )}

            {!user && (
              <button
                onClick={() => onNavigate('auth')}
                className="text-sm bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition-colors"
              >
                Sign in
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Page content */}
      <main className="max-w-5xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}
