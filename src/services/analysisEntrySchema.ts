import type { ExtractedSkills } from './skillExtraction'

export type SkillConfidence = 'know' | 'practice'

export interface RoundMappingItem {
  roundTitle: string
  focusAreas: string[]
  whyItMatters: string
}

export interface ChecklistItemGroup {
  roundTitle: string
  items: string[]
}

export interface Plan7DayItem {
  day: number
  focus: string
  tasks: string[]
}

export interface RoundMapping {
  sizeCategory: 'Startup' | 'Mid-size' | 'Enterprise'
  rounds: RoundMappingItem[]
}

export interface AnalysisEntry {
  id: string
  createdAt: string
  updatedAt: string
  company: string
  role: string
  jdText: string
  extractedSkills: ExtractedSkills
  roundMapping: RoundMapping | null
  companyIntel?: any
  checklist: ChecklistItemGroup[]
  plan7Days: Plan7DayItem[]
  questions: string[]
  baseScore: number
  skillConfidenceMap: Record<string, SkillConfidence>
  finalScore: number
  // optional legacy-friendly extra fields may exist in storage; we ignore them during normalization
}

export function computeFinalScore(baseScore: number, map: Record<string, SkillConfidence>): number {
  let score = baseScore
  for (const confidence of Object.values(map)) {
    if (confidence === 'know') score += 2
    else score -= 2
  }
  return Math.max(0, Math.min(100, score))
}

export function buildSkillConfidenceMapFromSkills(skills: ExtractedSkills): Record<string, SkillConfidence> {
  const all: string[] = []
  Object.values(skills).forEach((arr) => all.push(...arr))
  const map: Record<string, SkillConfidence> = {}
  all.forEach((s) => {
    map[s] = 'practice'
  })
  return map
}

export function isNonEmptyString(x: unknown): x is string {
  return typeof x === 'string'
}

