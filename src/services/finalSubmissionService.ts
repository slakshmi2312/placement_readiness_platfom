export interface FinalSubmission {
  lovableProject: string
  githubRepo: string
  deployedUrl: string
  updatedAt: string
}

const STORAGE_KEY = 'prp_final_submission'

export function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export function loadFinalSubmission(): FinalSubmission {
  const empty: FinalSubmission = {
    lovableProject: '',
    githubRepo: '',
    deployedUrl: '',
    updatedAt: new Date().toISOString(),
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw) as Partial<FinalSubmission>
    return {
      lovableProject: typeof parsed.lovableProject === 'string' ? parsed.lovableProject : '',
      githubRepo: typeof parsed.githubRepo === 'string' ? parsed.githubRepo : '',
      deployedUrl: typeof parsed.deployedUrl === 'string' ? parsed.deployedUrl : '',
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : empty.updatedAt,
    }
  } catch {
    return empty
  }
}

export function saveFinalSubmission(next: Omit<FinalSubmission, 'updatedAt'>): FinalSubmission {
  const submission: FinalSubmission = { ...next, updatedAt: new Date().toISOString() }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(submission))
  return submission
}

export function isProofComplete(sub: FinalSubmission): boolean {
  return (
    isValidHttpUrl(sub.lovableProject) &&
    isValidHttpUrl(sub.githubRepo) &&
    isValidHttpUrl(sub.deployedUrl)
  )
}

export function formatFinalSubmissionText(sub: FinalSubmission): string {
  return [
    '------------------------------------------',
    'Placement Readiness Platform — Final Submission',
    '',
    `Lovable Project: ${sub.lovableProject}`,
    `GitHub Repository: ${sub.githubRepo}`,
    `Live Deployment: ${sub.deployedUrl}`,
    '',
    'Core Capabilities:',
    '- JD skill extraction (deterministic)',
    '- Round mapping engine',
    '- 7-day prep plan',
    '- Interactive readiness scoring',
    '- History persistence',
    '------------------------------------------',
    '',
  ].join('\n')
}

