import { useEffect, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { topics, getNextTopicId, getPrevTopicId } from '@/topics'

export function useKeyboardNavigation() {
  const navigate = useNavigate()
  const { topicId } = useParams<{ topicId: string }>()

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        if (!topicId) {
          // On home page, go to first topic
          navigate(`/tema/${topics[0].id}`)
        } else {
          const nextId = getNextTopicId(topicId)
          if (nextId) {
            navigate(`/tema/${nextId}`)
          }
        }
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        if (topicId) {
          const prevId = getPrevTopicId(topicId)
          if (prevId) {
            navigate(`/tema/${prevId}`)
          } else {
            navigate('/')
          }
        }
      }
    },
    [navigate, topicId]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])
}
