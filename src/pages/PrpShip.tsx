import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { countPassed, isAllPassed, loadChecklistState, TEST_ITEMS } from '../services/testChecklistService'
import { Lock, CheckCircle2 } from 'lucide-react'
import { getShippingStatus } from '../services/shippingStatusService'
import ProjectStatusBadge from '../components/prp/ProjectStatusBadge'

export default function PrpShip() {
  const state = useMemo(() => loadChecklistState(), [])
  const passed = countPassed(state)
  const total = TEST_ITEMS.length
  const allPassed = isAllPassed(state)
  const shipping = useMemo(() => getShippingStatus(), [])

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle>Shipping Gate</CardTitle>
                <p className="mt-1 text-sm text-gray-600">
                  Tests Passed: <span className="font-semibold text-gray-900">{passed}</span> / {total}
                </p>
              </div>
              <ProjectStatusBadge />
            </div>
          </CardHeader>
          <CardContent>
            {!shipping.shipped ? (
              <div className="space-y-4">
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                  <div className="flex items-start gap-3">
                    <Lock className="mt-0.5 h-5 w-5 text-amber-700" />
                    <div>
                      <p className="text-sm font-semibold text-amber-900">
                        Ship is locked until all conditions are met.
                      </p>
                      <p className="mt-1 text-sm text-amber-800">
                        Fix issues before shipping.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-700">
                  <p className="font-medium text-gray-900">Remaining gates:</p>
                  <ul className="list-disc list-inside space-y-1">
                    {!shipping.testsComplete && <li>Complete all 10 test checklist items</li>}
                    {!shipping.stepsComplete && <li>Mark all 8 steps as completed</li>}
                    {!shipping.proofComplete && <li>Provide all 3 proof links (Lovable, GitHub, Deployed)</li>}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {!shipping.testsComplete && (
                    <Link to="/prp/07-test">
                      <Button size="lg">Go to Test Checklist</Button>
                    </Link>
                  )}
                  <Link to="/prp/proof">
                    <Button variant="outline" size="lg">Go to Proof Page</Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-700" />
                    <div>
                      <p className="text-sm font-semibold text-green-900">
                        All gates passed. Shipping is unlocked.
                      </p>
                      <p className="mt-1 text-sm text-green-800">
                        You can proceed with confidence.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link to="/prp/07-test">
                    <Button variant="outline">Review Checklist</Button>
                  </Link>
                  <Link to="/prp/proof">
                    <Button variant="outline">Review Proof</Button>
                  </Link>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

