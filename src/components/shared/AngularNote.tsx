import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AngularNoteProps {
  children: React.ReactNode
}

export function AngularNote({ children }: AngularNoteProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="mt-4 rounded-lg border border-pink-500/30 bg-pink-500/10 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-pink-500/5 transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="text-pink-400 text-lg">🅰️</span>
          <span className="text-sm font-medium text-pink-300">
            Comparación con Angular
          </span>
        </div>
        <ChevronDown
          className={cn(
            'h-4 w-4 text-pink-400 transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      <div
        className={cn(
          'overflow-hidden transition-all duration-200',
          isOpen ? 'max-h-96' : 'max-h-0'
        )}
      >
        <div className="px-4 pb-4 text-sm text-pink-200/80">{children}</div>
      </div>
    </div>
  )
}
