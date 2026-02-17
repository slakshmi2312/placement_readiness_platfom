import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { extractSkills } from '../services/skillExtraction'
import { generateAnalysis } from '../services/analysisGenerator'
import { calculateReadinessScore } from '../services/readinessScore'
import { saveToHistory } from '../services/historyService'
import { inferCompanyIntel } from '../services/companyIntel'
import { generateRoundMapping } from '../services/roundMapping'
import { FileText, Building2, History } from 'lucide-react'
import { applyNoSkillsDefault } from '../services/skillExtraction'
import { buildSkillConfidenceMapFromSkills } from '../services/analysisEntrySchema'

export default function Resources() {
  const navigate = useNavigate()
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [jdText, setJdText] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [jdWarning, setJdWarning] = useState<string | null>(null)

  const handleAnalyze = () => {
    if (!jdText.trim()) {
      alert('Please enter a job description')
      return
    }

    setIsAnalyzing(true)

    // Simulate processing delay for better UX
    setTimeout(() => {
      try {
        // Extract skills
        const extractedSkills = applyNoSkillsDefault(extractSkills(jdText))
        
        // Generate analysis
        const analysis = generateAnalysis(extractedSkills)
        
        // Calculate readiness score
        const readinessScore = calculateReadinessScore(extractedSkills, company, role, jdText)

        const companyName = company.trim()
        const roleName = role.trim()
        const contextText = `${roleName} ${jdText}`
        const companyIntel = companyName ? inferCompanyIntel(companyName, contextText) : undefined
        const mapping = generateRoundMapping(extractedSkills, companyIntel)
        const skillConfidenceMap = buildSkillConfidenceMapFromSkills(extractedSkills)
        
        // Save to history
        const historyEntry = saveToHistory({
          company: companyName,
          role: roleName,
          jdText,
          extractedSkills,
          // strict schema fields
          roundMapping: mapping.rounds,
          checklist: analysis.checklists.map((g) => ({
            roundTitle: g.round,
            items: g.items.map((it) => it.text),
          })),
          plan7Days: analysis.plan.map((d) => ({
            day: d.day,
            focus: d.title,
            tasks: d.tasks,
          })),
          questions: analysis.questions,
          baseScore: readinessScore,
          skillConfidenceMap,
        })

        // Navigate to results page with the entry ID
        navigate(`/dashboard/results?id=${historyEntry.id}`)
      } catch (error) {
        console.error('Error analyzing JD:', error)
        alert('An error occurred while analyzing. Please try again.')
      } finally {
        setIsAnalyzing(false)
      }
    }, 500)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">JD Analysis</h2>
          <p className="text-gray-600">
            Paste a job description to extract skills, generate a preparation plan, and get interview questions.
          </p>
        </div>
        <Link to="/dashboard/history">
          <Button variant="outline">
            <History className="w-4 h-4 mr-2" />
            View History
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Job Description
              </CardTitle>
            </CardHeader>
            <CardContent>
              <textarea
                value={jdText}
                onChange={(e) => {
                  const next = e.target.value
                  setJdText(next)
                  if (next.trim().length > 0 && next.trim().length < 200) {
                    setJdWarning('This JD is too short to analyze deeply. Paste full JD for better output.')
                  } else {
                    setJdWarning(null)
                  }
                }}
                placeholder="Paste the job description here..."
                className="w-full h-64 p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              {jdWarning && (
                <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                  {jdWarning}
                </div>
              )}
              <p className="text-sm text-gray-500 mt-2">
                {jdText.length} characters
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                Company Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g., Google, Microsoft"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g., Software Engineer, SDE"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </CardContent>
          </Card>

          <Button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !jdText.trim()}
            className="w-full"
            size="lg"
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze JD'}
          </Button>
        </div>
      </div>
    </div>
  )
}
