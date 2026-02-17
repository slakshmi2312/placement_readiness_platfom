import React from 'react'
import { CheckCircle2, Circle } from 'lucide-react'

interface SkillToggleProps {
  skill: string
  confidence: 'know' | 'practice' | undefined
  onChange: (skill: string, confidence: 'know' | 'practice') => void
}

export default function SkillToggle({ skill, confidence, onChange }: SkillToggleProps) {
  const currentConfidence = confidence || 'practice'
  
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
      currentConfidence === 'know'
        ? 'bg-green-50 text-green-700 border-green-200'
        : 'bg-orange-50 text-orange-700 border-orange-200'
    }`}>
      <span className="font-medium">{skill}</span>
      <div className="flex items-center gap-1 ml-1">
        <button
          onClick={() => onChange(skill, 'know')}
          className={`p-1 rounded transition-colors ${
            currentConfidence === 'know'
              ? 'text-green-600 hover:text-green-700'
              : 'text-gray-400 hover:text-green-600'
          }`}
          title="I know this"
        >
          <CheckCircle2 className={`w-4 h-4 ${currentConfidence === 'know' ? 'fill-current' : ''}`} />
        </button>
        <button
          onClick={() => onChange(skill, 'practice')}
          className={`p-1 rounded transition-colors ${
            currentConfidence === 'practice'
              ? 'text-orange-600 hover:text-orange-700'
              : 'text-gray-400 hover:text-orange-600'
          }`}
          title="Need practice"
        >
          <Circle className={`w-4 h-4 ${currentConfidence === 'practice' ? 'fill-current' : ''}`} />
        </button>
      </div>
    </div>
  )
}
