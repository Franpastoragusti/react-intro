import { useEffect } from 'react'
import { useParams, useOutletContext, Navigate, useNavigate } from 'react-router-dom'
import { getTopicById, getTopicIndex, topics, getNextTopicId, getPrevTopicId } from '@/topics'
import { CodeBlock } from '@/components/shared/CodeBlock'
import { AngularNote } from '@/components/shared/AngularNote'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, PartyPopper } from 'lucide-react'
import type { TopicProgress } from '@/types/topic'

interface OutletContext {
  markVisited: (topicId: string) => void
  progress: TopicProgress
}

export function TopicPage() {
  const { topicId } = useParams<{ topicId: string }>()
  const { markVisited } = useOutletContext<OutletContext>()
  const navigate = useNavigate()

  const topic = topicId ? getTopicById(topicId) : undefined
  const prevTopicId = topicId ? getPrevTopicId(topicId) : null
  const nextTopicId = topicId ? getNextTopicId(topicId) : null
  const isLastTopic = topicId && !nextTopicId

  useEffect(() => {
    if (topicId) {
      markVisited(topicId)
    }
  }, [topicId, markVisited])

  if (!topic) {
    return <Navigate to="/" replace />
  }

  const topicIndex = getTopicIndex(topic.id)
  const Content = topic.Content

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
          <span>
            Tema {topicIndex + 1} de {topics.length}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <span>{topic.icon}</span>
          <span>{topic.title}</span>
        </h1>
        <p className="mt-2 text-slate-400">{topic.description}</p>
      </div>

      <div className="space-y-8">
        <Content />

        <div className="border-t border-slate-700 pt-8">
          <h2 className="text-xl font-semibold text-white mb-4">
            Ver el código
          </h2>
          <CodeBlock
            code={topic.sourceCode}
            language="tsx"
            title="Content.tsx"
            collapsible
            defaultCollapsed={false}
          />
        </div>

        <AngularNote>
          <p>{topic.angularNote}</p>
        </AngularNote>

        <div className="flex justify-between items-center pt-8 border-t border-slate-700">
          {prevTopicId ? (
            <Button
              variant="ghost"
              onClick={() => navigate(`/tema/${prevTopicId}`)}
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </Button>
          ) : (
            <div />
          )}

          {isLastTopic ? (
            <Button
              onClick={() => navigate('/compartir')}
              className="gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
            >
              <PartyPopper className="h-4 w-4" />
              ¡Terminé! Ver más
            </Button>
          ) : nextTopicId ? (
            <Button
              onClick={() => navigate(`/tema/${nextTopicId}`)}
              className="gap-2"
            >
              Siguiente
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
