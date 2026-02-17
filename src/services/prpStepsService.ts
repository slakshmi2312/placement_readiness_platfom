export type PrpStepId =
  | '01-foundation'
  | '02-landing'
  | '03-dashboard'
  | '04-analysis'
  | '05-interactive'
  | '06-intel'
  | '07-test'
  | '08-ship'

export interface PrpStep {
  id: PrpStepId
  title: string
}

export interface PrpStepsState {
  completed: Record<PrpStepId, boolean>
  updatedAt: string
}

const STORAGE_KEY = 'prp_steps_v1'

export const PRP_STEPS: PrpStep[] = [
  { id: '01-foundation', title: '01 — Foundation' },
  { id: '02-landing', title: '02 — Landing Page' },
  { id: '03-dashboard', title: '03 — Dashboard UI' },
  { id: '04-analysis', title: '04 — JD Analysis Logic' },
  { id: '05-interactive', title: '05 — Interactive Results + Export' },
  { id: '06-intel', title: '06 — Company Intel + Round Mapping' },
  { id: '07-test', title: '07 — Built-in Test Checklist' },
  { id: '08-ship', title: '08 — Ship Gate' },
]

export function defaultStepsState(): PrpStepsState {
  const completed = {} as Record<PrpStepId, boolean>
  PRP_STEPS.forEach((s) => (completed[s.id] = false))
  return { completed, updatedAt: new Date().toISOString() }
}

export function loadStepsState(): PrpStepsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultStepsState()
    const parsed = JSON.parse(raw) as Partial<PrpStepsState>
    const base = defaultStepsState()
    const completed = { ...base.completed }
    if (parsed.completed && typeof parsed.completed === 'object') {
      for (const step of PRP_STEPS) {
        const v = (parsed.completed as any)[step.id]
        completed[step.id] = typeof v === 'boolean' ? v : false
      }
    }
    return {
      completed,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : base.updatedAt,
    }
  } catch {
    return defaultStepsState()
  }
}

export function saveStepsState(state: PrpStepsState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function areAllStepsComplete(state: PrpStepsState): boolean {
  return PRP_STEPS.every((s) => state.completed[s.id])
}

