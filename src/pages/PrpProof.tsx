import { useEffect, useMemo, useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import ProjectStatusBadge from '../components/prp/ProjectStatusBadge'
import {
  PRP_STEPS,
  loadStepsState,
  saveStepsState,
  type PrpStepId,
} from '../services/prpStepsService'
import {
  formatFinalSubmissionText,
  isProofComplete,
  isValidHttpUrl,
  loadFinalSubmission,
  saveFinalSubmission,
} from '../services/finalSubmissionService'
import { getShippingStatus } from '../services/shippingStatusService'
import { CheckCircle2, Circle, Copy, Link2 } from 'lucide-react'

type Errors = Partial<Record<'lovableProject' | 'githubRepo' | 'deployedUrl', string>>

export default function PrpProof() {
  const [steps, setSteps] = useState(() => loadStepsState())
  const [submission, setSubmission] = useState(() => loadFinalSubmission())
  const [errors, setErrors] = useState<Errors>({})

  useEffect(() => {
    saveStepsState(steps)
  }, [steps])

  const proofComplete = useMemo(() => isProofComplete(submission), [submission])
  const shipping = useMemo(() => getShippingStatus(), [steps, submission])

  const toggleStep = (id: PrpStepId) => {
    setSteps((prev) => ({
      completed: { ...prev.completed, [id]: !prev.completed[id] },
      updatedAt: new Date().toISOString(),
    }))
  }

  const validate = (next: typeof submission): Errors => {
    const e: Errors = {}
    if (!next.lovableProject || !isValidHttpUrl(next.lovableProject)) {
      e.lovableProject = 'Enter a valid URL (https://...)'
    }
    if (!next.githubRepo || !isValidHttpUrl(next.githubRepo)) {
      e.githubRepo = 'Enter a valid URL (https://...)'
    }
    if (!next.deployedUrl || !isValidHttpUrl(next.deployedUrl)) {
      e.deployedUrl = 'Enter a valid URL (https://...)'
    }
    return e
  }

  const onSave = () => {
    const e = validate(submission)
    setErrors(e)
    if (Object.keys(e).length > 0) return
    const saved = saveFinalSubmission({
      lovableProject: submission.lovableProject.trim(),
      githubRepo: submission.githubRepo.trim(),
      deployedUrl: submission.deployedUrl.trim(),
    })
    setSubmission(saved)
  }

  const copyFinal = async () => {
    const text = formatFinalSubmissionText(submission)
    try {
      await navigator.clipboard.writeText(text)
      alert('Final submission copied to clipboard.')
    } catch {
      alert('Copy failed. Please try again.')
    }
  }

  const shipped = shipping.shipped

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Proof + Submission</h1>
            <p className="mt-1 text-sm text-gray-600">
              Provide final artifacts and mark steps complete to unlock shipping.
            </p>
          </div>
          <ProjectStatusBadge />
        </div>

        {/* Step Completion Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Step Completion Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {PRP_STEPS.map((s) => {
                const done = steps.completed[s.id]
                return (
                  <div
                    key={s.id}
                    className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4"
                  >
                    <div className="flex items-center gap-3">
                      {done ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      ) : (
                        <Circle className="h-5 w-5 text-gray-400" />
                      )}
                      <div>
                        <p className="text-sm font-medium text-gray-900">{s.title}</p>
                        <p className="text-xs text-gray-600">{done ? 'Completed' : 'Pending'}</p>
                      </div>
                    </div>
                    <Button variant="outline" onClick={() => toggleStep(s.id)}>
                      {done ? 'Mark Pending' : 'Mark Completed'}
                    </Button>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Artifact Inputs */}
        <Card>
          <CardHeader>
            <CardTitle>Artifact Inputs (Required for Ship Status)</CardTitle>
            <p className="mt-1 text-sm text-gray-600">
              Stored locally in <code className="rounded bg-gray-100 px-1 py-0.5">prp_final_submission</code>.
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Lovable Project Link
                </label>
                <div className="relative">
                  <Link2 className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    value={submission.lovableProject}
                    onChange={(e) => setSubmission((p) => ({ ...p, lovableProject: e.target.value }))}
                    placeholder="https://..."
                    className={`w-full rounded-lg border p-2 pl-9 focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.lovableProject ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.lovableProject && (
                  <p className="mt-1 text-sm text-red-600">{errors.lovableProject}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  GitHub Repository Link
                </label>
                <div className="relative">
                  <Link2 className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    value={submission.githubRepo}
                    onChange={(e) => setSubmission((p) => ({ ...p, githubRepo: e.target.value }))}
                    placeholder="https://github.com/..."
                    className={`w-full rounded-lg border p-2 pl-9 focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.githubRepo ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.githubRepo && <p className="mt-1 text-sm text-red-600">{errors.githubRepo}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Deployed URL
                </label>
                <div className="relative">
                  <Link2 className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    value={submission.deployedUrl}
                    onChange={(e) => setSubmission((p) => ({ ...p, deployedUrl: e.target.value }))}
                    placeholder="https://..."
                    className={`w-full rounded-lg border p-2 pl-9 focus:outline-none focus:ring-2 focus:ring-primary ${
                      errors.deployedUrl ? 'border-red-300' : 'border-gray-300'
                    }`}
                  />
                </div>
                {errors.deployedUrl && <p className="mt-1 text-sm text-red-600">{errors.deployedUrl}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button onClick={onSave} size="lg">
                  Save proof links
                </Button>
                <Button
                  variant="outline"
                  onClick={copyFinal}
                  disabled={!proofComplete}
                  title={!proofComplete ? 'Provide all valid links to enable copy' : undefined}
                >
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Final Submission
                </Button>
                {!proofComplete && (
                  <p className="text-sm text-gray-600">
                    Provide all 3 valid links to enable export.
                  </p>
                )}
              </div>

              <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-xs text-gray-600">
                Demo Mode: Company intel generated heuristically.
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Completion Message */}
        {shipped && (
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-6">
              <p className="text-sm font-semibold text-green-900">
                You built a real product.
              </p>
              <p className="mt-2 text-sm text-green-800">
                Not a tutorial. Not a clone.
                <br />
                A structured tool that solves a real problem.
                <br />
                <br />
                This is your proof of work.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

