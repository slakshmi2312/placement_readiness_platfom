import type { CompanyIntel } from './historyService'

const ENTERPRISE_COMPANIES = [
  'amazon',
  'google',
  'microsoft',
  'meta',
  'apple',
  'netflix',
  'oracle',
  'ibm',
  'sap',
  'accenture',
  'deloitte',
  'capgemini',
  'cognizant',
  'infosys',
  'tcs',
  'tata consultancy services',
  'wipro',
  'hcl',
  'tech mahindra',
  'flipkart',
]

function normalize(input: string) {
  return input.trim().toLowerCase()
}

function inferIndustryFromText(text: string): string {
  const t = normalize(text)
  const rules: Array<{ keywords: string[]; industry: string }> = [
    { keywords: ['bank', 'banking', 'finance', 'fintech', 'payments', 'trading', 'insurance'], industry: 'FinTech' },
    { keywords: ['health', 'hospital', 'pharma', 'healthcare', 'medical'], industry: 'HealthTech' },
    { keywords: ['ecommerce', 'e-commerce', 'retail', 'marketplace', 'shopping'], industry: 'E-commerce' },
    { keywords: ['edtech', 'education', 'learning', 'lms', 'students'], industry: 'EdTech' },
    { keywords: ['saas', 'b2b', 'subscription', 'crm'], industry: 'SaaS' },
    { keywords: ['telecom', '5g', 'network operator'], industry: 'Telecommunications' },
    { keywords: ['logistics', 'supply chain', 'delivery'], industry: 'Logistics' },
    { keywords: ['gaming', 'games'], industry: 'Gaming' },
  ]

  for (const rule of rules) {
    if (rule.keywords.some((k) => t.includes(k))) return rule.industry
  }
  return 'Technology Services'
}

export function inferCompanyIntel(companyName: string, contextText?: string): CompanyIntel {
  const name = companyName.trim()
  const n = normalize(companyName)
  const isEnterprise = ENTERPRISE_COMPANIES.some((c) => n === c || n.includes(c) || c.includes(n))

  const sizeCategory: CompanyIntel['sizeCategory'] = isEnterprise ? 'Enterprise' : 'Startup'
  const industry = inferIndustryFromText(`${companyName} ${contextText || ''}`)
  const typicalHiringFocus =
    sizeCategory === 'Enterprise'
      ? 'Structured screening with strong emphasis on DSA, core CS fundamentals, and consistent problem-solving under time constraints.'
      : 'Practical problem solving with emphasis on stack depth, shipping mindset, and project-level clarity.'

  return {
    companyName: name,
    industry,
    sizeCategory,
    typicalHiringFocus,
    demoNote: 'Demo Mode: Company intel generated heuristically.',
  }
}

