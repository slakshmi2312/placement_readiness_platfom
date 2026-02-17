import React from 'react'
import type { RoundMappingItem } from '../../services/analysisEntrySchema'

interface RoundTimelineProps {
  mapping: { sizeCategory: 'Startup' | 'Mid-size' | 'Enterprise'; rounds: RoundMappingItem[] }
}

export default function RoundTimeline({ mapping }: RoundTimelineProps) {
  return (
    <div className="space-y-4">
      {mapping.rounds.map((round, idx) => {
        const isLast = idx === mapping.rounds.length - 1
        return (
          <div key={idx} className="relative pl-8">
            {/* connector */}
            {!isLast && (
              <div className="absolute left-[11px] top-7 bottom-0 w-px bg-gray-200" />
            )}

            {/* dot */}
            <div className="absolute left-[4px] top-2 h-4 w-4 rounded-full border-2 border-primary bg-white" />

            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{round.roundTitle}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {round.focusAreas.map((a) => (
                      <span
                        key={a}
                        className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-xs font-medium text-gray-700"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-3 border-t border-gray-100 pt-3">
                <p className="text-xs font-medium text-gray-700">Why this round matters</p>
                <p className="mt-1 text-sm text-gray-600">{round.whyItMatters}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

