import type { ExtractedSkills } from './skillExtraction'
import type { CompanyIntel } from './historyService'
import type { RoundMappingItem } from './analysisEntrySchema'

function hasAnySkill(skills: ExtractedSkills) {
  return Object.values(skills).some((arr) => arr.length > 0)
}

function hasSkillLike(arr: string[], needle: string) {
  const n = needle.toLowerCase()
  return arr.some((s) => s.toLowerCase().includes(n))
}

function detectSignals(extractedSkills: ExtractedSkills) {
  const coreCS = extractedSkills.coreCS
  const web = extractedSkills.web

  const dsaDetected =
    hasSkillLike(coreCS, 'dsa') ||
    hasSkillLike(coreCS, 'data structures') ||
    hasSkillLike(coreCS, 'algorithms')

  const reactDetected = web.some((s) => s.toLowerCase() === 'react' || s.toLowerCase().includes('react'))
  const nodeDetected = web.some((s) => s.toLowerCase().includes('node') || s.toLowerCase().includes('express'))
  const webStackDetected = reactDetected || nodeDetected || web.some((s) => ['next.js', 'graphql', 'rest'].includes(s.toLowerCase()))

  return { dsaDetected, webStackDetected }
}

export function generateRoundMapping(
  extractedSkills: ExtractedSkills,
  companyIntel?: CompanyIntel
): { sizeCategory: 'Startup' | 'Mid-size' | 'Enterprise'; rounds: RoundMappingItem[] } {
  const sizeCategory = companyIntel?.sizeCategory || 'Startup'
  const { dsaDetected, webStackDetected } = detectSignals(extractedSkills)

  // If no skills are detected at all, treat as "general fresher stack"
  const general = !hasAnySkill(extractedSkills)
  const effectiveDSA = dsaDetected || general

  if (sizeCategory === 'Enterprise') {
    if (effectiveDSA) {
      return {
        sizeCategory,
        rounds: [
          {
            roundTitle: 'Round 1: Online Test (DSA + Aptitude)',
            focusAreas: ['DSA', 'Aptitude', 'Timed problem solving'],
            whyItMatters: 'Enterprises use this to quickly filter for consistency under constraints.',
          },
          {
            roundTitle: 'Round 2: Technical (DSA + Core CS)',
            focusAreas: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks'],
            whyItMatters: 'This validates your foundations and reasoning, not just final answers.',
          },
          {
            roundTitle: 'Round 3: Tech + Projects',
            focusAreas: ['Projects', 'Stack depth', 'Trade-offs'],
            whyItMatters: 'They check practical execution and clarity in real engineering decisions.',
          },
          {
            roundTitle: 'Round 4: HR',
            focusAreas: ['Communication', 'Motivation', 'Role fit'],
            whyItMatters: 'Ensures you align with team expectations and can collaborate calmly.',
          },
        ],
      }
    }

    return {
      sizeCategory,
      rounds: [
        {
          roundTitle: 'Round 1: Online Test (Basics + Aptitude)',
          focusAreas: ['Aptitude', 'Basics', 'Programming fundamentals'],
          whyItMatters: 'A consistent baseline makes later interviews more meaningful.',
        },
        {
          roundTitle: 'Round 2: Technical (Core CS + Stack)',
          focusAreas: ['Core CS', 'Stack', 'Debugging'],
          whyItMatters: 'Enterprises want reliability—clear thinking beats flashy answers.',
        },
        {
          roundTitle: 'Round 3: Projects + Practical',
          focusAreas: ['Architecture', 'APIs', 'Ownership'],
          whyItMatters: 'This reveals how you work in real-world constraints.',
        },
        {
          roundTitle: 'Round 4: HR',
          focusAreas: ['Behavioral', 'Alignment', 'Communication'],
          whyItMatters: 'Culture fit and communication reduce team friction.',
        },
      ],
    }
  }

  if (sizeCategory === 'Mid-size') {
    return {
      sizeCategory,
      rounds: [
        {
          roundTitle: 'Round 1: Online Assessment',
          focusAreas: ['Aptitude', 'Coding basics', 'Light DSA'],
          whyItMatters: 'Ensures a minimum bar across a large candidate set.',
        },
        {
          roundTitle: 'Round 2: Technical Interview',
          focusAreas: effectiveDSA ? ['DSA', 'Core CS', 'Practical coding'] : ['Core CS', 'Practical coding', 'Stack'],
          whyItMatters: 'They validate fundamentals and how you approach unfamiliar problems.',
        },
        {
          roundTitle: 'Round 3: Managerial / Project Review',
          focusAreas: ['Ownership', 'Trade-offs', 'Collaboration'],
          whyItMatters: 'Mid-size teams care about execution quality and communication.',
        },
        {
          roundTitle: 'Round 4: HR',
          focusAreas: ['Behavioral', 'Expectations', 'Alignment'],
          whyItMatters: 'Aligns your goals with role needs and team rhythm.',
        },
      ],
    }
  }

  // Startup
  if (webStackDetected) {
    return {
      sizeCategory,
      rounds: [
        {
          roundTitle: 'Round 1: Practical Coding',
          focusAreas: ['Feature build', 'Debugging', 'Stack depth'],
          whyItMatters: 'Startups prioritize shipping ability and practical clarity.',
        },
        {
          roundTitle: 'Round 2: System Discussion',
          focusAreas: ['Data flow', 'API design', 'Performance'],
          whyItMatters: 'They want confident trade-offs and sound engineering judgment.',
        },
        {
          roundTitle: 'Round 3: Culture Fit',
          focusAreas: ['Ownership', 'Communication', 'Learning velocity'],
          whyItMatters: 'Small teams depend on alignment and low-friction collaboration.',
        },
      ],
    }
  }

  return {
    sizeCategory,
    rounds: [
      {
        roundTitle: 'Round 1: Coding Challenge',
        focusAreas: effectiveDSA ? ['DSA', 'Fundamentals'] : ['Practical coding', 'Fundamentals'],
        whyItMatters: 'Startups need signal fast—clean thinking and correctness matter most.',
      },
      {
        roundTitle: 'Round 2: Project Deep Dive',
        focusAreas: ['Architecture', 'Decisions', 'Trade-offs'],
        whyItMatters: 'This checks how you work beyond isolated problems.',
      },
      {
        roundTitle: 'Round 3: Culture Fit',
        focusAreas: ['Collaboration', 'Ownership', 'Communication'],
        whyItMatters: 'Early teams require alignment to move quickly with fewer layers.',
      },
    ],
  }
}

