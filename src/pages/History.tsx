import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { getHistory, deleteHistoryEntry, clearHistory, getLastHistoryLoadWarning } from '../services/historyService'
import type { AnalysisEntry } from '../services/analysisEntrySchema'
import { Calendar, Building2, Briefcase, Trash2, X, TrendingUp } from 'lucide-react'

export default function History() {
  const navigate = useNavigate()
  const [history, setHistory] = useState<AnalysisEntry[]>([])
  const [showClearConfirm, setShowClearConfirm] = useState(false)
  const [loadWarning, setLoadWarning] = useState<string | null>(null)

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = () => {
    const entries = getHistory()
    setHistory(entries)
    setLoadWarning(getLastHistoryLoadWarning())
  }

  const handleViewEntry = (id: string) => {
    navigate(`/dashboard/results?id=${id}`)
  }

  const handleDeleteEntry = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm('Are you sure you want to delete this entry?')) {
      deleteHistoryEntry(id)
      loadHistory()
    }
  }

  const handleClearAll = () => {
    clearHistory()
    setHistory([])
    setShowClearConfirm(false)
  }

  if (history.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Analysis History</h2>
            <p className="text-gray-600">View your past job description analyses</p>
          </div>
        </div>
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-gray-600 mb-4">No analysis history yet</p>
            <Button onClick={() => navigate('/dashboard/resources')}>
              Analyze a Job Description
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {loadWarning && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          {loadWarning}
        </div>
      )}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Analysis History</h2>
          <p className="text-gray-600">
            {history.length} {history.length === 1 ? 'entry' : 'entries'}
          </p>
        </div>
        {history.length > 0 && (
          <Button
            variant="outline"
            onClick={() => setShowClearConfirm(true)}
            className="text-red-600 hover:text-red-700 hover:border-red-300"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear All
          </Button>
        )}
      </div>

      {showClearConfirm && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-red-900 mb-1">Clear all history?</p>
                <p className="text-sm text-red-700">
                  This action cannot be undone. All analysis entries will be deleted.
                </p>
              </div>
              <button
                onClick={() => setShowClearConfirm(false)}
                className="text-red-600 hover:text-red-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-2 mt-4">
              <Button
                onClick={handleClearAll}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Clear All
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowClearConfirm(false)}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {history.map((entry) => (
          <Card
            key={entry.id}
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => handleViewEntry(entry.id)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg mb-1">{entry.company?.trim() || 'Not specified'}</CardTitle>
                  <p className="text-sm text-gray-600">{entry.role?.trim() || 'Not specified'}</p>
                </div>
                <button
                  onClick={(e) => handleDeleteEntry(entry.id, e)}
                  className="text-gray-400 hover:text-red-600 transition-colors p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  {new Date(entry.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-gray-900">
                    Score: {entry.finalScore}/100
                  </span>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-xs text-gray-500 line-clamp-2">
                    {entry.jdText.substring(0, 100)}...
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
