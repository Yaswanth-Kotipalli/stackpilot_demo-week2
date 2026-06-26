import { useState } from 'react'
import { useAuth } from './contexts/AuthContext'
import Landing from './pages/Landing'
import AuthForm from './components/AuthForm'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import NewPipeline from './pages/NewPipeline'

export default function App() {
  const { user, loading } = useAuth()
  const [page, setPage]             = useState('landing')
  const [editTarget, setEditTarget] = useState(null)

  if (loading) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-500 text-sm">Loading StackPilot…</p>
        </div>
      </div>
    )
  }

  // If authenticated, show the app — skip landing
  if (user) {
    const appPage = (page === 'landing' || page === 'auth') ? 'dashboard' : page
    function handleEdit(pipeline) {
      setEditTarget(pipeline)
      setPage('new')
    }
    function handleNavigate(dest) {
      if (dest !== 'new') setEditTarget(null)
      setPage(dest)
    }
    return (
      <Layout page={appPage} onNavigate={handleNavigate}>
        {appPage === 'dashboard' && (
          <Dashboard onNavigate={handleNavigate} onEdit={handleEdit} />
        )}
        {appPage === 'new' && (
          <NewPipeline onNavigate={handleNavigate} editPipeline={editTarget} />
        )}
      </Layout>
    )
  }

  // Not authenticated — show Landing or Auth
  if (page === 'auth') {
    return <AuthForm onBack={() => setPage('landing')} />
  }

  return <Landing onGetStarted={() => setPage('auth')} />
}
