import { useState } from 'react'
import RequirementsForm from '../components/RequirementsForm'
import ResultsView from '../components/ResultsView'
import { recommend } from '../lib/recommender'
import { createPipeline } from '../lib/pipelines'
import { useAuth } from '../contexts/AuthContext'

export default function NewPipeline({ onNavigate, editPipeline, preloadedResult }) {
  const { user } = useAuth()

  // If loaded from Explore, jump straight to results
  const [step, setStep] = useState(preloadedResult ? 'results' : 'form')
  const [formData, setFormData]     = useState(preloadedResult?.params ?? null)
  const [result, setResult]         = useState(preloadedResult?.result ?? null)
  const [saving, setSaving]         = useState(false)
  const [saveError, setSaveError]   = useState(null)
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
        name:                 formData.name || preloadedResult?.name || 'Untitled Pipeline',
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

  const pipelineName = formData?.name || preloadedResult?.name || ''

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-600 mb-3">
          <button onClick={() => onNavigate('explore')} className="hover:text-gray-400 transition-colors">Explore</button>
          <span>/</span>
          <span className="text-gray-400">{step === 'form' ? 'New pipeline' : 'Results'}</span>
        </div>

        <h1 className="text-2xl font-bold text-white">
          {step === 'form' ? 'New pipeline' : pipelineName || 'Recommended stack'}
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {step === 'form'
            ? "Describe your app and we'll find the most cost-efficient stack."
            : 'Real-world cost-optimized stack vs. AWS default baseline.'}
        </p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-3 mb-6">
        <div className={`flex items-center gap-1.5 text-xs font-medium ${step === 'form' ? 'text-indigo-400' : 'text-gray-500'}`}>
          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${step === 'form' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-400'}`}>
            1
          </div>
          Requirements
        </div>
        <div className="flex-1 h-px bg-gray-800" />
        <div className={`flex items-center gap-1.5 text-xs font-medium ${step === 'results' ? 'text-indigo-400' : 'text-gray-500'}`}>
          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${step === 'results' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-400'}`}>
            2
          </div>
          Results
        </div>
      </div>

      <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-6">
        {saveSuccess && (
          <div className="mb-4 bg-green-900/40 border border-green-700 text-green-300 rounded-xl px-4 py-3 text-sm flex items-center justify-between">
            <span>✓ Pipeline saved!</span>
            <button
              onClick={() => onNavigate('dashboard')}
              className="underline text-green-400 hover:text-green-300"
            >
              View dashboard →
            </button>
          </div>
        )}
        {saveError && (
          <div className="mb-4 bg-red-900/40 border border-red-700 text-red-300 rounded-xl px-4 py-3 text-sm">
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
