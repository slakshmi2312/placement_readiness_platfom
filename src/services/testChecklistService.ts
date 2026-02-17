export type TestChecklistItemId =
  | 'jd-required'
  | 'short-jd-warning'
  | 'skills-grouping'
  | 'round-mapping-dynamic'
  | 'score-deterministic'
  | 'toggles-live-score'
  | 'persist-refresh'
  | 'history-save-load'
  | 'export-buttons'
  | 'no-console-errors'

export interface TestChecklistItem {
  id: TestChecklistItemId
  label: string
  howToTest?: string
}

export interface TestChecklistState {
  checked: Record<TestChecklistItemId, boolean>
  updatedAt: string
}

const STORAGE_KEY = 'prp_test_checklist_v1'

export const TEST_ITEMS: TestChecklistItem[] = [
  {
    id: 'jd-required',
    label: 'JD required validation works',
    howToTest: 'On /dashboard/resources, try clicking Analyze with an empty JD. It should block and show a required message.',
  },
  {
    id: 'short-jd-warning',
    label: 'Short JD warning shows for <200 chars',
    howToTest: 'Paste a JD shorter than 200 chars and confirm the calm warning appears under the textarea.',
  },
  {
    id: 'skills-grouping',
    label: 'Skills extraction groups correctly',
    howToTest: 'Analyze a JD containing React, SQL, AWS, DSA and confirm skills appear under the right category chips on /results.',
  },
  {
    id: 'round-mapping-dynamic',
    label: 'Round mapping changes based on company + skills',
    howToTest: 'Analyze for Amazon + DSA vs an unknown startup + React/Node and confirm the round timeline changes.',
  },
  {
    id: 'score-deterministic',
    label: 'Score calculation is deterministic',
    howToTest: 'Analyze the same JD twice (same company/role). Base score should match across runs.',
  },
  {
    id: 'toggles-live-score',
    label: 'Skill toggles update score live',
    howToTest: 'On /results, toggle 2 skills to “I know this” and confirm final score increases by +4 instantly.',
  },
  {
    id: 'persist-refresh',
    label: 'Changes persist after refresh',
    howToTest: 'Toggle a few skills, refresh the browser, and confirm toggles + final score remain unchanged.',
  },
  {
    id: 'history-save-load',
    label: 'History saves and loads correctly',
    howToTest: 'Analyze two JDs. Open /dashboard/history and confirm both entries show and open the correct /results.',
  },
  {
    id: 'export-buttons',
    label: 'Export buttons copy the correct content',
    howToTest: 'Use copy buttons on /results and paste into a text editor; confirm plan/checklist/questions are correct.',
  },
  {
    id: 'no-console-errors',
    label: 'No console errors on core pages',
    howToTest: 'Open DevTools console and navigate: /dashboard/resources → /dashboard/results → /dashboard/history. No errors should appear.',
  },
]

export function getDefaultState(): TestChecklistState {
  const checked = {} as Record<TestChecklistItemId, boolean>
  TEST_ITEMS.forEach((t) => {
    checked[t.id] = false
  })
  return { checked, updatedAt: new Date().toISOString() }
}

export function loadChecklistState(): TestChecklistState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaultState()
    const parsed = JSON.parse(raw) as Partial<TestChecklistState>
    const base = getDefaultState()
    const checked = { ...base.checked }

    if (parsed.checked && typeof parsed.checked === 'object') {
      for (const item of TEST_ITEMS) {
        const v = (parsed.checked as any)[item.id]
        checked[item.id] = typeof v === 'boolean' ? v : false
      }
    }

    return {
      checked,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : base.updatedAt,
    }
  } catch {
    return getDefaultState()
  }
}

export function saveChecklistState(state: TestChecklistState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function resetChecklistState(): TestChecklistState {
  const next = getDefaultState()
  saveChecklistState(next)
  return next
}

export function countPassed(state: TestChecklistState): number {
  return TEST_ITEMS.reduce((acc, t) => acc + (state.checked[t.id] ? 1 : 0), 0)
}

export function isAllPassed(state: TestChecklistState): boolean {
  return countPassed(state) === TEST_ITEMS.length
}

