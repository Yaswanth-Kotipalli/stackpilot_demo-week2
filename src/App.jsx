import { useState } from 'react'
import { useAuth } from './contexts/AuthContext'
import AuthForm from './components/AuthForm'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import NewPipeline from './pages/NewPipeline'
import Explore from './pages/Explore'
import { recommend } from './lib/recommender'

export default function App() {
  const { user, loading } = useAuth()
  const [page, setPage]             = useState('explore') // default to Explore so unauthenticated users see something
  const [editTarget, setEditTarget] = useState(null)
  const [preloadedResult, setPreloadedResult] = useState(null) // from Explore → NewPipeline

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500 text-sm">Loading StackPilot…</p>
        </div>
      </div>
    )
  }

  function handleEdit(pipeline) {
    setEditTarget(pipeline)
    setPreloadedResult(null)
    setPage('new')
  }

  function handleNavigate(dest) {
    if (dest !== 'new') {
      setEditTarget(null)
      setPreloadedResult(null)
    }
    setPage(dest)
  }

  // Called from Explore page when user clicks "View full stack →"
  function handleLoadStack(stack) {
    const result = recommend(stack.params)
    setPreloadedResult({ params: stack.params, name: stack.name, result })
    setEditTarget(null)
    setPage('new')
  }

  if (!user && page === 'auth') {
    return <AuthForm />
  }

  return (
    <Layout page={page} onNavigate={handleNavigate}>
      {page === 'explore' && (
        <Explore onLoadStack={handleLoadStack} />
      )}
      {page === 'dashboard' && user && (
        <Dashboard onNavigate={handleNavigate} onEdit={handleEdit} />
      )}
      {page === 'dashboard' && !user && (
        <AuthForm />
      )}
      {page === 'new' && (
        <NewPipeline
          onNavigate={handleNavigate}
          editPipeline={editTarget}
          preloadedResult={preloadedResult}
        />
      )}
    </Layout>
  )
}
