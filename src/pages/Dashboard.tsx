import OverallReadiness from '../components/dashboard/OverallReadiness'
import SkillBreakdown from '../components/dashboard/SkillBreakdown'
import ContinuePractice from '../components/dashboard/ContinuePractice'
import WeeklyGoals from '../components/dashboard/WeeklyGoals'
import UpcomingAssessments from '../components/dashboard/UpcomingAssessments'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h2>
        <p className="text-gray-600">Welcome back! Here's your placement readiness overview.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Readiness */}
        <OverallReadiness score={72} maxScore={100} />

        {/* Skill Breakdown */}
        <SkillBreakdown />

        {/* Continue Practice */}
        <ContinuePractice />

        {/* Weekly Goals */}
        <WeeklyGoals />

        {/* Upcoming Assessments - spans full width on desktop */}
        <div className="lg:col-span-2">
          <UpcomingAssessments />
        </div>
      </div>
    </div>
  )
}
