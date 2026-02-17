import React from 'react'
import { Card, CardContent } from '../ui/Card'

interface OverallReadinessProps {
  score: number
  maxScore: number
}

export default function OverallReadiness({ score, maxScore }: OverallReadinessProps) {
  const percentage = (score / maxScore) * 100
  const circumference = 2 * Math.PI * 90 // radius = 90
  const offset = circumference - (percentage / 100) * circumference

  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center p-8">
        <div className="relative w-48 h-48">
          <svg className="transform -rotate-90 w-48 h-48">
            {/* Background circle */}
            <circle
              cx="96"
              cy="96"
              r="90"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              className="text-gray-200"
            />
            {/* Progress circle */}
            <circle
              cx="96"
              cy="96"
              r="90"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="text-primary transition-all duration-1000 ease-out"
            />
          </svg>
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold text-gray-900">{score}</span>
            <span className="text-sm text-gray-500 mt-1">Readiness Score</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
