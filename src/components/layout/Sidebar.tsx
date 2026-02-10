import { NavLink } from 'react-router-dom'
import { ScrollArea } from '@/components/ui/scroll-area'
import { topics } from '@/topics'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

interface SidebarProps {
  isVisited: (topicId: string) => boolean
}

export function Sidebar({ isVisited }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-14 bottom-14 w-64 border-r border-slate-700 bg-slate-800/50">
      <ScrollArea className="h-full">
        <nav className="p-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors mb-2',
                isActive
                  ? 'bg-slate-700 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              )
            }
          >
            <span>🏠</span>
            <span>Inicio</span>
          </NavLink>

          <div className="h-px bg-slate-700 my-3" />

          <ul className="space-y-1">
            {topics.map((topic) => (
              <li key={topic.id}>
                <NavLink
                  to={`/tema/${topic.id}`}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                      isActive
                        ? 'bg-slate-700 text-white'
                        : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                    )
                  }
                >
                  <span>{topic.icon}</span>
                  <span className="flex-1 truncate">{topic.title}</span>
                  {isVisited(topic.id) && (
                    <Check className="h-4 w-4 text-green-400 shrink-0" />
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="h-px bg-slate-700 my-3" />

          <NavLink
            to="/compartir"
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-white border border-cyan-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              )
            }
          >
            <span>🎉</span>
            <span>Compartir</span>
          </NavLink>
        </nav>
      </ScrollArea>
    </aside>
  )
}
