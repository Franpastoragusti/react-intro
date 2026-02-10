import { useState, useEffect, useCallback } from 'react'
import type { TopicProgress } from '@/types/topic'

const STORAGE_KEY = 'react-intro-progress'

const initialProgress: TopicProgress = {
  visited: [],
  lastVisited: null,
}

export function useProgress() {
  const [progress, setProgress] = useState<TopicProgress>(initialProgress)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setProgress(JSON.parse(stored))
      } catch {
        setProgress(initialProgress)
      }
    }
  }, [])

  const saveProgress = useCallback((newProgress: TopicProgress) => {
    setProgress(newProgress)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress))
  }, [])

  const markVisited = useCallback((topicId: string) => {
    setProgress((prev) => {
      const newVisited = prev.visited.includes(topicId)
        ? prev.visited
        : [...prev.visited, topicId]
      const newProgress = {
        visited: newVisited,
        lastVisited: topicId,
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress))
      return newProgress
    })
  }, [])

  const isVisited = useCallback(
    (topicId: string) => progress.visited.includes(topicId),
    [progress.visited]
  )

  const visitedCount = progress.visited.length

  const resetProgress = useCallback(() => {
    saveProgress(initialProgress)
  }, [saveProgress])

  return {
    progress,
    markVisited,
    isVisited,
    visitedCount,
    resetProgress,
  }
}
