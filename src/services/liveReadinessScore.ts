/**
 * Live Readiness Score Calculation
 * Updates score based on skill confidence selections
 */

import type { AnalysisEntry } from './analysisEntrySchema'
import { computeFinalScore } from './analysisEntrySchema'

export function calculateLiveReadinessScore(entry: AnalysisEntry): number {
  return computeFinalScore(entry.baseScore, entry.skillConfidenceMap)
}
