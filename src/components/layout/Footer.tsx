import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getNextTopicId, getPrevTopicId, topics } from '@/topics'

export function Footer() {
  const navigate = useNavigate()
  const { topicId } = useParams<{ topicId: string }>()

  const handlePrev = () => {
    if (topicId) {
      const prevId = getPrevTopicId(topicId)
      if (prevId) {
        navigate(`/tema/${prevId}`)
      } else {
        navigate('/')
      }
    }
  }

  const handleNext = () => {
    if (!topicId) {
      navigate(`/tema/${topics[0].id}`)
    } else {
      const nextId = getNextTopicId(topicId)
      if (nextId) {
        navigate(`/tema/${nextId}`)
      }
    }
  }

  const hasPrev = topicId !== undefined
  const hasNext = !topicId || getNextTopicId(topicId) !== null

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-14 border-t border-slate-700 bg-slate-800/95 backdrop-blur z-50">
      <div className="flex items-center justify-between h-full px-6 ml-64">
        <Button
          variant="ghost"
          onClick={handlePrev}
          disabled={!hasPrev}
          className="gap-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Anterior
        </Button>

        <span className="text-xs text-slate-500">
          Usa las flechas ← → para navegar
        </span>

        <Button
          variant="ghost"
          onClick={handleNext}
          disabled={!hasNext}
          className="gap-2"
        >
          Siguiente
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </footer>
  )
}
