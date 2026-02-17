import React, { useState } from 'react'
import './ProofFooter.css'

interface ProofItem {
  id: string
  label: string
  checked: boolean
  proofInput: string
}

interface ProofFooterProps {
  items: ProofItem[]
  onProofChange: (id: string, proof: string) => void
  onToggle: (id: string) => void
}

export const ProofFooter: React.FC<ProofFooterProps> = ({
  items,
  onProofChange,
  onToggle,
}) => {
  return (
    <div className="proof-footer">
      <div className="proof-footer__content">
        <div className="proof-footer__checklist">
          {items.map((item) => (
            <div key={item.id} className="proof-footer__item">
              <label className="proof-footer__label">
                <input
                  type="checkbox"
                  className="proof-footer__checkbox"
                  checked={item.checked}
                  onChange={() => onToggle(item.id)}
                />
                <span className="proof-footer__label-text">{item.label}</span>
              </label>
              {item.checked && (
                <input
                  type="text"
                  className="proof-footer__proof-input"
                  placeholder="Add proof..."
                  value={item.proofInput}
                  onChange={(e) => onProofChange(item.id, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
