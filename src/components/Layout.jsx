import { useAuth } from '../contexts/AuthContext'

export default function Layout({ children, page, onNavigate }) {
  const { user, signOut } = useAuth()

  async function handleSignOut() {
    try { await signOut() } catch (_) { /* ignore */ }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Top nav */}
      <nav className="border-b border-gray-800 bg-gray-950/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-indigo-400 font-bold text-lg tracking-tight hover:text-indigo-300 transition-colors"
          >
            StackPilot
          </button>
          <div className="flex items-center gap-3">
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
