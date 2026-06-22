import { useState } from 'react'
import { useAuth } from './contexts/AuthContext'
import AuthForm from './components/AuthForm'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import NewPipeline from './pages/NewPipeline'

export default function App() {
  const { user, loading } = useAuth()
  const [page, setPage] = useState('dashboard') // 'dashboard' | 'new'
  const [editTarget, setEditTarget] = useState(null)

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!user) return <AuthForm />

  function handleEdit(pipeline) {
    setEditTarget(pipeline)
    setPage('new')
  }

  function handleNavigate(dest) {
    if (dest !== 'new') setEditTarget(null)
    setPage(dest)
  }

  return (
    <Layout page={page} onNavigate={handleNavigate}>
      {page === 'dashboard' && (
        <Dashboard onNavigate={handleNavigate} onEdit={handleEdit} />
      )}
      {page === 'new' && (
        <NewPipeline
          onNavigate={handleNavigate}
          editPipeline={editTarget}
        />
      )}
    </Layout>
  )
}
