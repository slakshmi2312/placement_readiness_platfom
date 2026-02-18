import { useEffect, useState, useMemo } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { getHistoryEntryById, getHistory, updateHistoryEntry, getLastHistoryLoadWarning } from '../services/historyService'
import type { AnalysisEntry } from '../services/analysisEntrySchema'
import { getAllExtractedSkills } from '../services/skillExtraction'
import { calculateLiveReadinessScore } from '../services/liveReadinessScore'
import { inferCompanyIntel } from '../services/companyIntel'
import { generateRoundMapping } from '../services/roundMapping'
import SkillToggle from '../components/results/SkillToggle'
import ExportButtons from '../components/results/ExportButtons'
import RoundTimeline from '../components/results/RoundTimeline'
import { ArrowLeft, Circle, Calendar, Building2, Briefcase, Target, Info } from 'lucide-react'

export default function Results() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [entry, setEntry] = useState<AnalysisEntry | null>(null)
  const [loading, setLoading] = useState(true)
  const [skillConfidenceMap, setSkillConfidenceMap] = useState<Record<string, 'know' | 'practice'>>({})
  const [loadWarning, setLoadWarning] = useState<string | null>(null)

  useEffect(() => {
    const id = searchParams.get('id')
    let historyEntry: AnalysisEntry | null = null

    if (id) {
      historyEntry = getHistoryEntryById(id)
      if (!historyEntry) {
        alert('Analysis not found')
        navigate('/dashboard/resources')
        return
      }
    } else {
      // Get latest entry
      const history = getHistory()
      if (history.length > 0) {
        historyEntry = history[0]
      } else {
        navigate('/dashboard/resources')
        return
      }
    }

    if (historyEntry) {
      setEntry(historyEntry)
      // Initialize skill confidence map from entry
      // If no map exists, create one with all skills defaulting to 'practice'
      if (historyEntry.skillConfidenceMap) {
        setSkillConfidenceMap(historyEntry.skillConfidenceMap)
      } else {
        // Initialize all skills to 'practice' by default
        const allSkills: string[] = []
        Object.values(historyEntry.extractedSkills).forEach((skills: string[]) => {
          allSkills.push(...skills)
        })
        const defaultMap: Record<string, 'know' | 'practice'> = {}
        allSkills.forEach(skill => {
          defaultMap[skill] = 'practice'
        })
        setSkillConfidenceMap(defaultMap)
        // Save the default map to the entry
        updateHistoryEntry(historyEntry.id, { skillConfidenceMap: defaultMap })
      }

      // Backfill company intel + round mapping (persist per entry)
      const companyName = historyEntry.company?.trim() || ''
      const roleName = historyEntry.role?.trim() || ''
      const contextText = `${roleName} ${historyEntry.jdText}`

      const nextUpdates: Partial<AnalysisEntry> = {}

      const companyIntel =
        companyName && !historyEntry.companyIntel
          ? inferCompanyIntel(companyName, contextText)
          : historyEntry.companyIntel

      if (companyIntel && !historyEntry.companyIntel) {
        nextUpdates.companyIntel = companyIntel
      }

      const roundMapping =
        !historyEntry.roundMapping
          ? generateRoundMapping(historyEntry.extractedSkills, companyIntel)
          : historyEntry.roundMapping

      if (!historyEntry.roundMapping && roundMapping) {
        nextUpdates.roundMapping = roundMapping
      }

      if (Object.keys(nextUpdates).length > 0) {
        updateHistoryEntry(historyEntry.id, nextUpdates)
        setEntry((prev: AnalysisEntry | null) => (prev ? { ...prev, ...nextUpdates } : prev))
      }
    }
    setLoadWarning(getLastHistoryLoadWarning())
    setLoading(false)
  }, [searchParams, navigate])

  // Calculate live readiness score
  const liveScore = useMemo(() => {
    if (!entry) return 0
    const entryWithConfidence = { ...entry, skillConfidenceMap }
    return calculateLiveReadinessScore(entryWithConfidence)
  }, [entry, skillConfidenceMap])

  // Handle skill confidence change
  const handleSkillConfidenceChange = (skill: string, confidence: 'know' | 'practice') => {
    const newMap = { ...skillConfidenceMap, [skill]: confidence }
    setSkillConfidenceMap(newMap)

    // Update entry in localStorage
    if (entry) {
      const updatedEntry = { ...entry, skillConfidenceMap: newMap }
      updateHistoryEntry(entry.id, { skillConfidenceMap: newMap })
      setEntry(updatedEntry)
    }
  }

  // Get weak skills (practice-marked)
  const weakSkills = useMemo(() => {
    if (!entry) return []
    const allSkills: string[] = []
    Object.values(entry.extractedSkills).forEach(skills => {
      allSkills.push(...skills)
    })
    return allSkills.filter(skill => {
      const confidence = skillConfidenceMap[skill]
      return !confidence || confidence === 'practice'
    }).slice(0, 3)
  }, [entry, skillConfidenceMap])

  if (loading) {
    return <div className="text-center py-12">Loading...</div>
  }

  if (!entry) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">No analysis found</p>
        <Button onClick={() => navigate('/dashboard/resources')}>
          Go to Analysis
        </Button>
      </div>
    )
  }

  const skillCategories = getAllExtractedSkills(entry.extractedSkills)
  const displayCompany = entry.company?.trim() ? entry.company : 'Not specified'
  const displayRole = entry.role?.trim() ? entry.role : 'Not specified'
  const showCompanyIntel = !!entry.company?.trim() && !!entry.companyIntel
  const mapping = entry.roundMapping

  return (
    <div className="space-y-6">
      {loadWarning && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          {loadWarning}
        </div>
      )}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Analysis Results</h2>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Building2 className="w-4 h-4" />
              {displayCompany}
            </div>
            <div className="flex items-center gap-1">
              <Briefcase className="w-4 h-4" />
              {displayRole}
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {new Date(entry.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
        <Button variant="outline" onClick={() => navigate('/dashboard/resources')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
      </div>

      {/* Readiness Score */}
      <Card>
        <CardHeader>
          <CardTitle>Readiness Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">
              {liveScore}/100
            </div>
            {liveScore !== entry.baseScore && (
              <p className="text-sm text-gray-600 mb-2">
                Base score: {entry.baseScore}/100
              </p>
            )}
            <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
              <div
                className="bg-primary h-3 rounded-full transition-all duration-500"
                style={{ width: `${liveScore}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Company Intel */}
      {showCompanyIntel && entry.companyIntel && (
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle>Company Intel</CardTitle>
                <p className="mt-1 text-sm text-gray-600">{entry.companyIntel.demoNote}</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700">
                <Info className="h-4 w-4 text-gray-500" />
                Heuristic
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-gray-200 bg-white p-4">
                <p className="text-xs font-medium text-gray-600">Company</p>
                <p className="mt-1 text-sm font-semibold text-gray-900">{entry.companyIntel.companyName}</p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-4">
                <p className="text-xs font-medium text-gray-600">Industry</p>
                <p className="mt-1 text-sm font-semibold text-gray-900">{entry.companyIntel.industry}</p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-white p-4">
                <p className="text-xs font-medium text-gray-600">Estimated Size</p>
                <p className="mt-1 text-sm font-semibold text-gray-900">{entry.companyIntel.sizeCategory}</p>
              </div>
            </div>
            <div className="mt-4 rounded-lg border border-gray-200 bg-white p-4">
              <p className="text-xs font-medium text-gray-600">Typical Hiring Focus</p>
              <p className="mt-2 text-sm text-gray-700">{entry.companyIntel.typicalHiringFocus}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Round Mapping */}
      {mapping && (
        <Card>
          <CardHeader>
            <CardTitle>Round Mapping</CardTitle>
            <p className="mt-1 text-sm text-gray-600">
              Generated based on detected skills and estimated company size ({mapping.sizeCategory}).
            </p>
          </CardHeader>
          <CardContent>
            <RoundTimeline mapping={mapping} />
          </CardContent>
        </Card>
      )}

      {/* Key Skills Extracted */}
      <Card>
        <CardHeader>
          <CardTitle>Key Skills Extracted</CardTitle>
          <p className="text-sm text-gray-600 mt-1">
            Toggle each skill to indicate your confidence level
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {skillCategories.map((category, idx) => (
              <div key={idx}>
                <h4 className="font-semibold text-gray-900 mb-2">{category.name}</h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIdx) => (
                    <SkillToggle
                      key={skillIdx}
                      skill={skill}
                      confidence={skillConfidenceMap[skill]}
                      onChange={handleSkillConfidenceChange}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Round-wise Preparation Checklist */}
      <Card>
        <CardHeader>
          <CardTitle>Round-wise Preparation Checklist</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {entry.checklist.map((round: any, idx: number) => (
              <div key={idx}>
                <h4 className="font-semibold text-gray-900 mb-3">{round.roundTitle}</h4>
                <ul className="space-y-2">
                  {round.items.map((item: string, itemIdx: number) => (
                    <li key={itemIdx} className="flex items-start gap-2">
                      <Circle className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-900">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 7-Day Plan */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>7-Day Preparation Plan</CardTitle>
            <ExportButtons entry={entry} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {entry.plan7Days.map((day: any) => (
              <div key={day.day} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-2">
                  Day {day.day}: {day.focus}
                </h4>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  {day.tasks.map((task: string, taskIdx: number) => (
                    <li key={taskIdx}>{task}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 10 Likely Interview Questions */}
      <Card>
        <CardHeader>
          <CardTitle>10 Likely Interview Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-3">
            {entry.questions.map((question, idx) => (
              <li key={idx} className="text-gray-900">
                {question}
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>

      {/* Action Next Box */}
      {weakSkills.length > 0 && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Action Next
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Top Weak Skills:</p>
                <div className="flex flex-wrap gap-2">
                  {weakSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-3 border-t border-primary/20">
                <p className="text-gray-900 font-medium mb-2">Suggested Next Action:</p>
                <p className="text-gray-700">
                  Start Day 1 plan now. Focus on building fundamentals in these areas.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
