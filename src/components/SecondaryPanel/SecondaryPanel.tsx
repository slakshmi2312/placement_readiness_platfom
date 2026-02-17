import React from 'react'
import './SecondaryPanel.css'

interface SecondaryPanelProps {
  stepExplanation: string
  promptText: string
  onCopy: () => void
  onBuildInLovable: () => void
  onItWorked: () => void
  onError: () => void
  onAddScreenshot: () => void
}

export const SecondaryPanel: React.FC<SecondaryPanelProps> = ({
  stepExplanation,
  promptText,
  onCopy,
  onBuildInLovable,
  onItWorked,
  onError,
  onAddScreenshot,
}) => {
  return (
    <div className="secondary-panel">
      <div className="secondary-panel__content">
        <div className="secondary-panel__explanation">
          <p>{stepExplanation}</p>
        </div>

        <div className="secondary-panel__prompt-box">
          <textarea
            className="secondary-panel__prompt-textarea"
            value={promptText}
            readOnly
            rows={8}
          />
        </div>

        <div className="secondary-panel__actions">
          <button className="secondary-panel__button secondary-panel__button--primary" onClick={onCopy}>
            Copy
          </button>
          <button className="secondary-panel__button secondary-panel__button--secondary" onClick={onBuildInLovable}>
            Build in Lovable
          </button>
          <button className="secondary-panel__button secondary-panel__button--secondary" onClick={onItWorked}>
            It Worked
          </button>
          <button className="secondary-panel__button secondary-panel__button--secondary" onClick={onError}>
            Error
          </button>
          <button className="secondary-panel__button secondary-panel__button--secondary" onClick={onAddScreenshot}>
            Add Screenshot
          </button>
        </div>
      </div>
    </div>
  )
}
