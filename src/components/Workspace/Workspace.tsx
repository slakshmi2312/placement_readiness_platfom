import React from 'react'
import './Workspace.css'

interface WorkspaceProps {
  children: React.ReactNode
}

export const Workspace: React.FC<WorkspaceProps> = ({ children }) => {
  return <div className="workspace">{children}</div>
}
