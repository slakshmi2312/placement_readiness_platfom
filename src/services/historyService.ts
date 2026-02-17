/**
 * History Service - localStorage management
 */

import { ExtractedSkills, applyNoSkillsDefault } from './skillExtraction'

import type { AnalysisEntry, ChecklistItemGroup, Plan7DayItem, RoundMappingItem, RoundMapping } from './analysisEntrySchema'
import { buildSkillConfidenceMapFromSkills, computeFinalScore } from './analysisEntrySchema'

export interface CompanyIntel {
  companyName: string
  industry: string
  sizeCategory: 'Startup' | 'Mid-size' | 'Enterprise'
  typicalHiringFocus: string
  demoNote: string
}

export interface RoundMappingRound {
  title: string
  focus: string
  whyItMatters: string
}

export interface RoundMapping {
  sizeCategory: 'Startup' | 'Mid-size' | 'Enterprise'
  rounds: RoundMappingRound[]
}



const STORAGE_KEY = 'placement_readiness_history'

let lastLoadWarning: string | null = null

export function getLastHistoryLoadWarning(): string | null {
  return lastLoadWarning
}

function normalizeToAnalysisEntry(raw: any): AnalysisEntry | null {
  // Migrate from our previous HistoryEntry shapes if needed.
  try {
    const nowIso = new Date().toISOString()
    const id = typeof raw?.id === 'string' ? raw.id : Date.now().toString()
    const createdAt = typeof raw?.createdAt === 'string' ? raw.createdAt : nowIso
    const updatedAt = typeof raw?.updatedAt === 'string' ? raw.updatedAt : createdAt

    const company = typeof raw?.company === 'string' ? raw.company : ''
    const role = typeof raw?.role === 'string' ? raw.role : ''
    const jdText = typeof raw?.jdText === 'string' ? raw.jdText : ''
    if (!jdText) return null

    // Extracted skills migration
    const extractedSkillsRaw = raw?.extractedSkills || {}
    const extractedSkills: ExtractedSkills = applyNoSkillsDefault({
      coreCS: Array.isArray(extractedSkillsRaw.coreCS) ? extractedSkillsRaw.coreCS : [],
      languages: Array.isArray(extractedSkillsRaw.languages) ? extractedSkillsRaw.languages : [],
      web: Array.isArray(extractedSkillsRaw.web) ? extractedSkillsRaw.web : [],
      data: Array.isArray(extractedSkillsRaw.data) ? extractedSkillsRaw.data : [],
      cloud: Array.isArray(extractedSkillsRaw.cloud)
        ? extractedSkillsRaw.cloud
        : Array.isArray(extractedSkillsRaw.cloudDevOps)
          ? extractedSkillsRaw.cloudDevOps
          : [],
      testing: Array.isArray(extractedSkillsRaw.testing) ? extractedSkillsRaw.testing : [],
      other: Array.isArray(extractedSkillsRaw.other) ? extractedSkillsRaw.other : [],
    })

    // Round mapping migration
    let roundMapping: RoundMapping | null = null
    if (raw?.roundMapping && typeof raw.roundMapping === 'object' && 'sizeCategory' in raw.roundMapping && Array.isArray(raw.roundMapping.rounds)) {
      // new schema with sizeCategory
      roundMapping = {
        sizeCategory: raw.roundMapping.sizeCategory === 'Mid-size' ? 'Mid-size' : raw.roundMapping.sizeCategory === 'Enterprise' ? 'Enterprise' : 'Startup',
        rounds: raw.roundMapping.rounds
          .filter((r: any) => r && typeof r.roundTitle === 'string' && Array.isArray(r.focusAreas))
          .map((r: any) => ({
            roundTitle: r.roundTitle,
            focusAreas: r.focusAreas,
            whyItMatters: typeof r.whyItMatters === 'string' ? r.whyItMatters : '',
          })),
      }
    } else if (Array.isArray(raw?.roundMapping)) {
      // array of rounds without sizeCategory wrapper
      roundMapping = {
        sizeCategory: 'Startup',
        rounds: raw.roundMapping
          .filter((r: any) => r && typeof r.roundTitle === 'string' && Array.isArray(r.focusAreas))
          .map((r: any) => ({
            roundTitle: r.roundTitle,
            focusAreas: r.focusAreas,
            whyItMatters: typeof r.whyItMatters === 'string' ? r.whyItMatters : '',
          })),
      }
    } else if (raw?.roundMapping?.rounds && Array.isArray(raw.roundMapping.rounds)) {
      // older mapping schema
      roundMapping = {
        sizeCategory: raw.roundMapping.sizeCategory === 'Mid-size' ? 'Mid-size' : raw.roundMapping.sizeCategory === 'Enterprise' ? 'Enterprise' : 'Startup',
        rounds: raw.roundMapping.rounds.map((r: any) => ({
          roundTitle: r.title || '',
          focusAreas: typeof r.focus === 'string' ? r.focus.split('+').map((s: string) => s.trim()).filter(Boolean) : [],
          whyItMatters: r.whyItMatters || '',
        })),
      }
    }

    // Checklist migration (store strings)
    let checklist: ChecklistItemGroup[] = []
    if (Array.isArray(raw?.checklist) && raw.checklist.length > 0 && typeof raw.checklist[0]?.roundTitle === 'string') {
      checklist = raw.checklist.map((g: any) => ({
        roundTitle: g.roundTitle,
        items: Array.isArray(g.items) ? g.items : [],
      }))
    } else if (Array.isArray(raw?.checklist)) {
      // older: [{ round, items: [{text}] }]
      checklist = raw.checklist.map((g: any) => ({
        roundTitle: g.round || g.roundTitle || '',
        items: Array.isArray(g.items) ? g.items.map((it: any) => (typeof it === 'string' ? it : it?.text)).filter(Boolean) : [],
      }))
    }

    // Plan migration
    let plan7Days: Plan7DayItem[] = []
    if (Array.isArray(raw?.plan7Days)) {
      plan7Days = raw.plan7Days.map((d: any) => ({
        day: Number(d.day) || 0,
        focus: typeof d.focus === 'string' ? d.focus : '',
        tasks: Array.isArray(d.tasks) ? d.tasks : [],
      }))
    } else if (Array.isArray(raw?.plan)) {
      plan7Days = raw.plan.map((d: any) => ({
        day: Number(d.day) || 0,
        focus: typeof d.title === 'string' ? d.title : typeof d.focus === 'string' ? d.focus : '',
        tasks: Array.isArray(d.tasks) ? d.tasks : [],
      }))
    }

    const questions = Array.isArray(raw?.questions) ? raw.questions.filter((q: any) => typeof q === 'string') : []

    const baseScore =
      typeof raw?.baseScore === 'number'
        ? raw.baseScore
        : typeof raw?.readinessScore === 'number'
          ? raw.readinessScore
          : 35

    // Confidence map
    const mapRaw = raw?.skillConfidenceMap
    const skillConfidenceMap =
      mapRaw && typeof mapRaw === 'object'
        ? mapRaw
        : buildSkillConfidenceMapFromSkills(extractedSkills)

    const finalScore =
      typeof raw?.finalScore === 'number'
        ? raw.finalScore
        : computeFinalScore(baseScore, skillConfidenceMap)

    return {
      id,
      createdAt,
      updatedAt,
      company,
      role,
      jdText,
      extractedSkills,
      roundMapping,
      checklist,
      plan7Days,
      questions,
      baseScore,
      skillConfidenceMap,
      finalScore,
    }
  } catch {
    return null
  }
}

function readAllEntries(): AnalysisEntry[] {
  lastLoadWarning = null
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) return []

    let hadCorruption = false
    const normalized = parsed
      .map((x) => normalizeToAnalysisEntry(x))
      .filter((x): x is AnalysisEntry => {
        if (!x) {
          hadCorruption = true
          return false
        }
        return true
      })

    if (hadCorruption) {
      lastLoadWarning = "One saved entry couldn't be loaded. Create a new analysis."
    }

    // If we migrated anything, rewrite in strict schema to harden future loads.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized))
    return normalized
  } catch (error) {
    console.error('Error reading history from localStorage:', error)
    lastLoadWarning = "One saved entry couldn't be loaded. Create a new analysis."
    return []
  }
}

export function saveToHistory(entry: Omit<AnalysisEntry, 'id' | 'createdAt' | 'updatedAt' | 'finalScore'> & { finalScore?: number }): AnalysisEntry {
  const nowIso = new Date().toISOString()
  const id = Date.now().toString()

  const extractedSkills = applyNoSkillsDefault(entry.extractedSkills)
  const skillConfidenceMap = entry.skillConfidenceMap || buildSkillConfidenceMapFromSkills(extractedSkills)
  const baseScore = entry.baseScore
  const finalScore = typeof entry.finalScore === 'number' ? entry.finalScore : computeFinalScore(baseScore, skillConfidenceMap)

  const historyEntry: AnalysisEntry = {
    ...entry,
    extractedSkills,
    skillConfidenceMap,
    finalScore,
    id,
    createdAt: nowIso,
    updatedAt: nowIso,
  }

  const history = readAllEntries()
  history.unshift(historyEntry) // Add to beginning

  // Keep only last 50 entries
  const limitedHistory = history.slice(0, 50)

  localStorage.setItem(STORAGE_KEY, JSON.stringify(limitedHistory))
  return historyEntry
}

export function getHistory(): AnalysisEntry[] {
  return readAllEntries()
}

export function getHistoryEntryById(id: string): AnalysisEntry | null {
  const history = getHistory()
  return history.find(entry => entry.id === id) || null
}

export function deleteHistoryEntry(id: string): void {
  const history = getHistory()
  const filtered = history.filter(entry => entry.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY)
}

export function updateHistoryEntry(id: string, updates: Partial<AnalysisEntry>): void {
  const history = getHistory()
  const index = history.findIndex(entry => entry.id === id)
  if (index !== -1) {
    const prev = history[index] as any
    const next: any = { ...prev, ...updates }
    // Score stability: baseScore never changes after analyze
    if (typeof prev.baseScore === 'number') next.baseScore = prev.baseScore
    // If confidence map changed, recompute finalScore + updatedAt
    if (updates && (updates as any).skillConfidenceMap) {
      next.finalScore = computeFinalScore(next.baseScore ?? 35, (updates as any).skillConfidenceMap)
      next.updatedAt = new Date().toISOString()
    }
    history[index] = next
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  }
}
