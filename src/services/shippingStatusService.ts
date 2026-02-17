import { areAllStepsComplete, loadStepsState } from './prpStepsService'
import { isAllPassed, loadChecklistState } from './testChecklistService'
import { isProofComplete, loadFinalSubmission } from './finalSubmissionService'

export interface ShippingStatus {
  stepsComplete: boolean
  testsComplete: boolean
  proofComplete: boolean
  shipped: boolean
}

export function getShippingStatus(): ShippingStatus {
  const stepsState = loadStepsState()
  const checklistState = loadChecklistState()
  const proof = loadFinalSubmission()

  const stepsComplete = areAllStepsComplete(stepsState)
  const testsComplete = isAllPassed(checklistState)
  const proofComplete = isProofComplete(proof)

  const shipped = stepsComplete && testsComplete && proofComplete
  return { stepsComplete, testsComplete, proofComplete, shipped }
}

