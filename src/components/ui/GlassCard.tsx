import React from 'react'

export default function GlassCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`glass p-6 rounded-xl shadow-2xl ${className}`}>
      {children}
    </div>
  )
}
