import React from 'react'
import './TopBar.css'

interface TopBarProps {
  projectName: string
  currentStep: number
  totalSteps: number
  status: 'Not Started' | 'In Progress' | 'Shipped'
}

export const TopBar: React.FC<TopBarProps> = ({
  projectName,
  currentStep,
  totalSteps,
  status,
}) => {
  return (
    <div className="top-bar">
      <div className="top-bar__left">
        <span className="top-bar__project-name">{projectName}</span>
      </div>
      <div className="top-bar__center">
        <span className="top-bar__progress">
          Step {currentStep} / {totalSteps}
        </span>
      </div>
      <div className="top-bar__right">
        <span className={`top-bar__status top-bar__status--${status.toLowerCase().replace(' ', '-')}`}>
          {status}
        </span>
      </div>
    </div>
  )
}
