import { useState } from 'react'
import RequirementsForm from '../components/RequirementsForm'
import ResultsView from '../components/ResultsView'
import { recommend } from '../lib/recommender'
import { createPipeline } from '../lib/pipelines'
import { useAuth } from '../contexts/AuthContext'

export default function NewPipeline({ onNavigate, editPipeline }) {
  const { user } = useAuth()
  const [step, setStep] = useState('form') // 'form' | 'results'
  const [formData, setFormData] = useState(null)
  const [result, setResult] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const [saveSuccess, setSaveSuccess] = useState(false)

  function handleResults(data) {
    const rec = recommend(data)
    setFormData(data)
    setResult(rec)
    setStep('results')
    setSaveSuccess(false)
    setSaveError(null)
  }

  async function handleSave() {
    if (!user) return
    setSaving(true)
    setSaveError(null)
    try {
      await createPipeline({
        name:                 formData.name,
        requirements:         formData,
        recommended_services: result.services,
        default_cost:         result.defaultCost,
        optimized_cost:       result.optimizedCost,
      })
      setSaveSuccess(true)
    } catch (err) {
      setSaveError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">
          {step === 'form' ? 'New pipeline' : 'Recommended stack'}
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {step === 'form'
            ? "Describe your app and we'll find the most cost-efficient stack."
            : 'Optimized vs. default AWS baseline.'}
        </p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        {saveSuccess && (
          <div className="mb-4 bg-green-900/40 border border-green-700 text-green-300 rounded-lg px-4 py-3 text-sm flex items-center justify-between">
            <span>Pipeline saved!</span>
            <button
              onClick={() => onNavigate('dashboard')}
              className="underline text-green-400 hover:text-green-300"
            >
              View dashboard →
            </button>
          </div>
        )}
        {saveError && (
          <div className="mb-4 bg-red-900/40 border border-red-700 text-red-300 rounded-lg px-4 py-3 text-sm">
            {saveError}
          </div>
        )}

        {step === 'form' ? (
          <RequirementsForm
            onResults={handleResults}
            initialValues={editPipeline
              ? { ...editPipeline.requirements, name: editPipeline.name }
              : undefined}
          />
        ) : (
          <ResultsView
            result={result}
            onBack={() => setStep('form')}
            onSave={handleSave}
            saving={saving}
          />
        )}
      </div>
    </div>
  )
}
