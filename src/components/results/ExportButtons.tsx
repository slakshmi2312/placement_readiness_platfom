import React from 'react'
import { Button } from '../ui/Button'
import { Copy, Download } from 'lucide-react'
import type { AnalysisEntry } from '../../services/analysisEntrySchema'

interface ExportButtonsProps {
  entry: AnalysisEntry
}

export default function ExportButtons({ entry }: ExportButtonsProps) {
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert(`${label} copied to clipboard!`)
    }).catch(() => {
      alert('Failed to copy to clipboard')
    })
  }

  const format7DayPlan = () => {
    let text = '7-DAY PREPARATION PLAN\n'
    text += '='.repeat(50) + '\n\n'
    
    entry.plan7Days.forEach(day => {
      text += `Day ${day.day}: ${day.focus}\n`
      text += '-'.repeat(50) + '\n'
      day.tasks.forEach((task, idx) => {
        text += `${idx + 1}. ${task}\n`
      })
      text += '\n'
    })
    
    return text
  }

  const formatChecklist = () => {
    let text = 'ROUND-WISE PREPARATION CHECKLIST\n'
    text += '='.repeat(50) + '\n\n'
    
    entry.checklist.forEach(round => {
      text += `${round.roundTitle}\n`
      text += '-'.repeat(50) + '\n'
      round.items.forEach((item, idx) => {
        text += `[ ] ${item}\n`
      })
      text += '\n'
    })
    
    return text
  }

  const formatQuestions = () => {
    let text = '10 LIKELY INTERVIEW QUESTIONS\n'
    text += '='.repeat(50) + '\n\n'
    
    entry.questions.forEach((question, idx) => {
      text += `${idx + 1}. ${question}\n\n`
    })
    
    return text
  }

  const downloadAsTXT = () => {
    let content = `PLACEMENT READINESS ANALYSIS\n`
    content += '='.repeat(50) + '\n\n'
    content += `Company: ${entry.company}\n`
    content += `Role: ${entry.role}\n`
    content += `Date: ${new Date(entry.createdAt).toLocaleDateString()}\n`
    content += `Base Score: ${entry.baseScore}/100\n`
    content += `Final Score: ${entry.finalScore}/100\n\n`
    
    content += '\n' + format7DayPlan() + '\n'
    content += formatChecklist() + '\n'
    content += formatQuestions()
    
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `placement-analysis-${entry.company}-${Date.now()}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() => copyToClipboard(format7DayPlan(), '7-day plan')}
      >
        <Copy className="w-4 h-4 mr-2" />
        Copy 7-day plan
      </Button>
      <Button
        variant="outline"
        onClick={() => copyToClipboard(formatChecklist(), 'Round checklist')}
      >
        <Copy className="w-4 h-4 mr-2" />
        Copy round checklist
      </Button>
      <Button
        variant="outline"
        onClick={() => copyToClipboard(formatQuestions(), '10 questions')}
      >
        <Copy className="w-4 h-4 mr-2" />
        Copy 10 questions
      </Button>
      <Button
        variant="outline"
        onClick={downloadAsTXT}
      >
        <Download className="w-4 h-4 mr-2" />
        Download as TXT
      </Button>
    </div>
  )
}
