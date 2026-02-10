import { cn } from '@/lib/utils'

interface DemoContainerProps {
  children: React.ReactNode
  title?: string
  className?: string
}

export function DemoContainer({
  children,
  title = 'Demo',
  className,
}: DemoContainerProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-slate-600 bg-slate-800/50 overflow-hidden',
        className
      )}
    >
      <div className="px-4 py-2 bg-slate-700/50 border-b border-slate-600">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">
          {title}
        </span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}
