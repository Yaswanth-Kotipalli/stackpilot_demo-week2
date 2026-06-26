import { useState } from 'react'
import RequirementsForm from '../components/RequirementsForm'
import ResultsView from '../components/ResultsView'
import { recommend } from '../lib/recommender'
import { createPipeline } from '../lib/pipelines'
import { useAuth } from '../contexts/AuthContext'

export default function NewPipeline({ onNavigate, editPipeline, preloadedResult }) {
  const { user } = useAuth()

  const [step, setStep] = useState(preloadedResult ? 'results' : 'form')
  const [formData, setFormData]       = useState(preloadedResult?.params ?? null)
  const [result, setResult]           = useState(preloadedResult?.result ?? null)
  const [saving, setSaving]           = useState(false)
  const [saveError, setSaveError]     = useState(null)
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
        <h1 className="text-2xl font-extrabold text-slate-900">
          {step === 'form' ? 'New pipeline' : pipelineName || 'Recommended stack'}
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          {step === 'form'
            ? "Describe your app and we'll find the most cost-efficient stack."
            : 'Real-world cost-optimized stack vs. AWS default baseline.'}
        </p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-3 mb-6">
        <div className={`flex items-center gap-1.5 text-xs font-semibold ${step === 'form' ? 'text-blue-700' : 'text-slate-400'}`}>
          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${step === 'form' ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-200 text-slate-500'}`}>
            1
          </div>
          Requirements
        </div>
        <div className="flex-1 h-px bg-slate-200" />
        <div className={`flex items-center gap-1.5 text-xs font-semibold ${step === 'results' ? 'text-blue-700' : 'text-slate-400'}`}>
          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${step === 'results' ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-200 text-slate-500'}`}>
            2
          </div>
          Results
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        {saveSuccess && (
          <div className="mb-4 bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 text-sm flex items-center justify-between shadow-sm">
            <span className="font-semibold">✓ Pipeline saved!</span>
            <button
              onClick={() => onNavigate('dashboard')}
              className="font-medium text-green-600 hover:text-green-800 transition-colors"
            >
              View dashboard →
            </button>
          </div>
        )}
        {saveError && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm shadow-sm">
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
