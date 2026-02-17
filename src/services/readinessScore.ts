/**
 * Readiness Score Calculation Service
 */

import { ExtractedSkills } from './skillExtraction'

export function calculateReadinessScore(
  skills: ExtractedSkills,
  company?: string,
  role?: string,
  jdText?: string
): number {
  let score = 35 // Base score

  // +5 per detected category present (max 30)
  let categoryCount = 0
  if (skills.coreCS.length > 0) categoryCount++
  if (skills.languages.length > 0) categoryCount++
  if (skills.web.length > 0) categoryCount++
  if (skills.data.length > 0) categoryCount++
  if (skills.cloudDevOps.length > 0) categoryCount++
  if (skills.testing.length > 0) categoryCount++

  score += Math.min(categoryCount * 5, 30)

  // +10 if company name provided
  if (company && company.trim().length > 0) {
    score += 10
  }

  // +10 if role provided
  if (role && role.trim().length > 0) {
    score += 10
  }

  // +10 if JD length > 800 chars
  if (jdText && jdText.length > 800) {
    score += 10
  }

  // Cap at 100
  return Math.min(score, 100)
}
