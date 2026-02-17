import React from 'react'
import { TopBar } from '../TopBar/TopBar'
import { ContextHeader } from '../ContextHeader/ContextHeader'
import { Workspace } from '../Workspace/Workspace'
import { SecondaryPanel } from '../SecondaryPanel/SecondaryPanel'
import { ProofFooter } from '../ProofFooter/ProofFooter'
import './Layout.css'

interface ProofItem {
  id: string
  label: string
  checked: boolean
  proofInput: string
}

interface LayoutProps {
  projectName: string
  currentStep: number
  totalSteps: number
  status: 'Not Started' | 'In Progress' | 'Shipped'
  headline: string
  subtext: string
  workspaceContent: React.ReactNode
  stepExplanation: string
  promptText: string
  proofItems: ProofItem[]
  onCopy: () => void
  onBuildInLovable: () => void
  onItWorked: () => void
  onError: () => void
  onAddScreenshot: () => void
  onProofChange: (id: string, proof: string) => void
  onProofToggle: (id: string) => void
}

export const Layout: React.FC<LayoutProps> = ({
  projectName,
  currentStep,
  totalSteps,
  status,
  headline,
  subtext,
  workspaceContent,
  stepExplanation,
  promptText,
  proofItems,
  onCopy,
  onBuildInLovable,
  onItWorked,
  onError,
  onAddScreenshot,
  onProofChange,
  onProofToggle,
}) => {
  return (
    <div className="layout">
      <TopBar
        projectName={projectName}
        currentStep={currentStep}
        totalSteps={totalSteps}
        status={status}
      />
      <ContextHeader headline={headline} subtext={subtext} />
      <div className="layout__main-content">
        <Workspace>{workspaceContent}</Workspace>
        <SecondaryPanel
          stepExplanation={stepExplanation}
          promptText={promptText}
          onCopy={onCopy}
          onBuildInLovable={onBuildInLovable}
          onItWorked={onItWorked}
          onError={onError}
          onAddScreenshot={onAddScreenshot}
        />
      </div>
      <ProofFooter
        items={proofItems}
        onProofChange={onProofChange}
        onToggle={onProofToggle}
      />
    </div>
  )
}
