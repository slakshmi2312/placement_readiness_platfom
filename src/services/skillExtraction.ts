/**
 * Skill Extraction Service
 * Detects keywords from JD text and categorizes them
 */

export interface SkillCategory {
  name: string
  skills: string[]
}

export interface ExtractedSkills {
  coreCS: string[]
  languages: string[]
  web: string[]
  data: string[]
  cloud: string[]
  testing: string[]
  other: string[]
}

const SKILL_KEYWORDS: Record<string, string[]> = {
  coreCS: ['DSA', 'Data Structures', 'Algorithms', 'OOP', 'Object Oriented Programming', 'DBMS', 'Database', 'OS', 'Operating System', 'Networks', 'Computer Networks', 'CN'],
  languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go', 'Golang', 'Rust', 'Kotlin', 'Swift'],
  web: ['React', 'Next.js', 'NextJS', 'Node.js', 'NodeJS', 'Express', 'REST', 'GraphQL', 'Vue', 'Angular', 'HTML', 'CSS'],
  data: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Cassandra', 'DynamoDB', 'Elasticsearch'],
  cloud: ['AWS', 'Azure', 'GCP', 'Google Cloud', 'Docker', 'Kubernetes', 'K8s', 'CI/CD', 'Linux', 'Jenkins', 'Terraform'],
  testing: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest', 'Jest', 'Mocha', 'Testing'],
}

export function extractSkills(jdText: string): ExtractedSkills {
  const text = jdText.toLowerCase()
  const extracted: ExtractedSkills = {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloud: [],
    testing: [],
    other: [],
  }

  // Extract skills for each category
  Object.entries(SKILL_KEYWORDS).forEach(([category, keywords]) => {
    keywords.forEach((keyword) => {
      const regex = new RegExp(`\\b${keyword.toLowerCase()}\\b`, 'i')
      if (regex.test(text)) {
        const categoryKey = category as keyof ExtractedSkills
        // Add original case keyword if not already present
        const normalizedKeyword = keyword.toLowerCase()
        if (!extracted[categoryKey].some(s => s.toLowerCase() === normalizedKeyword)) {
          extracted[categoryKey].push(keyword)
        }
      }
    })
  })

  return extracted
}

export function getAllExtractedSkills(extracted: ExtractedSkills): SkillCategory[] {
  const categories: SkillCategory[] = []

  if (extracted.coreCS.length > 0) {
    categories.push({ name: 'Core CS', skills: extracted.coreCS })
  }
  if (extracted.languages.length > 0) {
    categories.push({ name: 'Languages', skills: extracted.languages })
  }
  if (extracted.web.length > 0) {
    categories.push({ name: 'Web Technologies', skills: extracted.web })
  }
  if (extracted.data.length > 0) {
    categories.push({ name: 'Data & Databases', skills: extracted.data })
  }
  if (extracted.cloud.length > 0) {
    categories.push({ name: 'Cloud & DevOps', skills: extracted.cloud })
  }
  if (extracted.testing.length > 0) {
    categories.push({ name: 'Testing', skills: extracted.testing })
  }
  if (extracted.other.length > 0) {
    categories.push({ name: 'Other', skills: extracted.other })
  }

  // If no skills detected, show general fresher stack
  if (categories.length === 0) {
    categories.push({ name: 'General Fresher Stack', skills: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks'] })
  }

  return categories
}

export function isSkillsEmpty(extracted: ExtractedSkills): boolean {
  return (
    extracted.coreCS.length === 0 &&
    extracted.languages.length === 0 &&
    extracted.web.length === 0 &&
    extracted.data.length === 0 &&
    extracted.cloud.length === 0 &&
    extracted.testing.length === 0 &&
    extracted.other.length === 0
  )
}

export function applyNoSkillsDefault(extracted: ExtractedSkills): ExtractedSkills {
  if (!isSkillsEmpty(extracted)) return extracted
  return {
    ...extracted,
    other: ['Communication', 'Problem solving', 'Basic coding', 'Projects'],
  }
}
