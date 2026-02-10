import { ComponentType } from 'react'

export interface Topic {
  id: string
  slug: string
  title: string
  icon: string
  description: string
  angularNote: string
  Content: ComponentType
  sourceCode: string
}

export interface TopicProgress {
  visited: string[]
  lastVisited: string | null
}
