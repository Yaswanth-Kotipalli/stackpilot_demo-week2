import { useAuth } from './contexts/AuthContext'
import AuthForm from './components/AuthForm'

export default function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!user) return <AuthForm />

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-indigo-400 mb-2">StackPilot</h1>
        <p className="text-gray-400">Logged in as {user.email}</p>
        <p className="text-gray-600 mt-2 text-sm">Dashboard coming in Step 5</p>
      </div>
    </div>
  )
}
