"use client"

interface BuilderDropZoneProps {
  onDrop: (e: React.DragEvent) => void
  isActive: boolean
}

export function BuilderDropZone({ onDrop, isActive }: BuilderDropZoneProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none transition-opacity ${
        isActive ? 'opacity-100' : 'opacity-0'
      }`}
      onDrop={onDrop}
    >
      <div className="absolute inset-4 border-2 border-accent border-dashed rounded-lg bg-accent/5 flex items-center justify-center">
        <div className="text-center text-accent">
          <div className="text-2xl mb-2">📥</div>
          <p className="text-sm font-medium">Drop element here</p>
        </div>
      </div>
    </div>
  )
}