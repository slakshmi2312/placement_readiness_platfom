import { useEffect, useMemo, useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import {
  TEST_ITEMS,
  countPassed,
  loadChecklistState,
  resetChecklistState,
  saveChecklistState,
  type TestChecklistItemId,
  type TestChecklistState,
} from '../services/testChecklistService'
import { CheckCircle2, RotateCcw, AlertTriangle } from 'lucide-react'

export default function PrpTestChecklist() {
  const [state, setState] = useState<TestChecklistState>(() => loadChecklistState())

  const passed = useMemo(() => countPassed(state), [state])
  const total = TEST_ITEMS.length
  const allPassed = passed === total

  useEffect(() => {
    saveChecklistState(state)
  }, [state])

  const toggle = (id: TestChecklistItemId) => {
    setState((prev) => ({
      checked: { ...prev.checked, [id]: !prev.checked[id] },
      updatedAt: new Date().toISOString(),
    }))
  }

  const reset = () => {
    const next = resetChecklistState()
    setState(next)
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle>Built-in Test Checklist</CardTitle>
                <p className="mt-1 text-sm text-gray-600">
                  Tests Passed: <span className="font-semibold text-gray-900">{passed}</span> / {total}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" onClick={reset}>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset checklist
                </Button>
                {allPassed && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Ready to ship
                  </div>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {!allPassed && (
              <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  <span>Fix issues before shipping.</span>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {TEST_ITEMS.map((t) => (
                <div
                  key={t.id}
                  className="rounded-lg border border-gray-200 bg-white p-4"
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={state.checked[t.id]}
                      onChange={() => toggle(t.id)}
                      className="mt-1 h-5 w-5 accent-[rgb(67,56,202)]"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{t.label}</p>
                      {t.howToTest && (
                        <p className="mt-1 text-sm text-gray-600">
                          <span className="font-medium text-gray-700">How to test:</span> {t.howToTest}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs text-gray-500">
              Stored locally in your browser. Reset clears only this checklist.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

