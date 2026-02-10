import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollToTop } from '@/components/shared/ScrollToTop'
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation'
import { useProgress } from '@/hooks/useProgress'

export function AppLayout() {
  useKeyboardNavigation()
  const { progress, markVisited, isVisited, visitedCount } = useProgress()

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      <ScrollToTop />
      <Header visitedCount={visitedCount} totalTopics={10} />

      <div className="flex flex-1 pt-14 pb-14">
        <Sidebar isVisited={isVisited} />

        <main className="flex-1 ml-64 p-8 overflow-auto">
          <Outlet context={{ markVisited, progress }} />
        </main>
      </div>

      <Footer />
    </div>
  )
}
