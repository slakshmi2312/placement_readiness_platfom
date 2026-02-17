import React from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { Play } from 'lucide-react'

export default function ContinuePractice() {
  const completed = 3
  const total = 10
  const progress = (completed / total) * 100

  return (
    <Card>
      <CardHeader>
        <CardTitle>Continue Practice</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Last Topic</p>
            <p className="text-lg font-semibold text-gray-900">Dynamic Programming</p>
          </div>
          
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Progress</span>
              <span className="text-gray-900 font-medium">{completed}/{total} completed</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-primary h-2.5 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <Button className="w-full">
            <Play className="w-4 h-4 mr-2" />
            Continue
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
