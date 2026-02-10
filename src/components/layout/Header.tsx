import { Progress } from '@/components/ui/progress'

interface HeaderProps {
  visitedCount: number
  totalTopics: number
}

export function Header({ visitedCount, totalTopics }: HeaderProps) {
  const progressPercentage = (visitedCount / totalTopics) * 100

  return (
    <header className="fixed top-0 left-0 right-0 h-14 border-b border-slate-700 bg-slate-800/95 backdrop-blur z-50">
      <div className="flex items-center justify-between h-full px-6">
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-8 w-8 text-cyan-400"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="12" r="2.5" fill="currentColor" />
            <ellipse cx="12" cy="12" rx="10" ry="4" />
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="4"
              transform="rotate(60 12 12)"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="4"
              transform="rotate(120 12 12)"
            />
          </svg>
          <span className="text-lg font-semibold text-white">React Intro</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-400">Progreso:</span>
            <div className="w-32">
              <Progress value={progressPercentage} className="h-2" />
            </div>
            <span className="text-sm font-medium text-slate-300">
              {visitedCount}/{totalTopics}
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
