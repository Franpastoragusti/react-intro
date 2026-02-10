import type { Topic } from '@/types/topic'

// Import all topic content components
import { Content as QueEsReactContent, sourceCode as queEsReactSource } from './01-que-es-react/Content'
import { Content as ComponentesContent, sourceCode as componentesSource } from './02-componentes/Content'
import { Content as PropsContent, sourceCode as propsSource } from './03-props/Content'
import { Content as EstadoContent, sourceCode as estadoSource } from './04-estado/Content'
import { Content as EventosContent, sourceCode as eventosSource } from './05-eventos/Content'
import { Content as RenderizadoCondicionalContent, sourceCode as renderizadoSource } from './06-renderizado-condicional/Content'
import { Content as ListasContent, sourceCode as listasSource } from './07-listas/Content'
import { Content as UseEffectContent, sourceCode as useEffectSource } from './08-useeffect/Content'
import { Content as FlujoDeDatosContent, sourceCode as flujoSource } from './09-flujo-de-datos/Content'
import { Content as ComposicionContent, sourceCode as composicionSource } from './10-composicion/Content'

export const topics: Topic[] = [
  {
    id: '01',
    slug: 'que-es-react',
    title: '¿Qué es React?',
    icon: '⚛️',
    description: 'Introducción a React y su filosofía declarativa',
    angularNote: 'En Angular usas templates, en React todo es JavaScript',
    Content: QueEsReactContent,
    sourceCode: queEsReactSource,
  },
  {
    id: '02',
    slug: 'componentes',
    title: 'Componentes',
    icon: '🧩',
    description: 'Bloques de construcción reutilizables',
    angularNote: 'Similar a @Component pero sin decoradores',
    Content: ComponentesContent,
    sourceCode: componentesSource,
  },
  {
    id: '03',
    slug: 'props',
    title: 'Props',
    icon: '📦',
    description: 'Pasando datos a componentes',
    angularNote: 'Como @Input() pero pasados directamente en JSX',
    Content: PropsContent,
    sourceCode: propsSource,
  },
  {
    id: '04',
    slug: 'estado',
    title: 'Estado (useState)',
    icon: '🔄',
    description: 'Manejando estado local en componentes',
    angularNote: 'No hay two-way binding, el estado es explícito',
    Content: EstadoContent,
    sourceCode: estadoSource,
  },
  {
    id: '05',
    slug: 'eventos',
    title: 'Eventos',
    icon: '👆',
    description: 'Manejando interacciones del usuario',
    angularNote: 'Similar a (click) pero camelCase',
    Content: EventosContent,
    sourceCode: eventosSource,
  },
  {
    id: '06',
    slug: 'renderizado-condicional',
    title: 'Renderizado Condicional',
    icon: '🔀',
    description: 'Mostrando contenido según condiciones',
    angularNote: 'Sin *ngIf, usas JavaScript puro',
    Content: RenderizadoCondicionalContent,
    sourceCode: renderizadoSource,
  },
  {
    id: '07',
    slug: 'listas',
    title: 'Listas y Keys',
    icon: '📋',
    description: 'Renderizando colecciones de elementos',
    angularNote: 'Sin *ngFor, usas .map() de JavaScript',
    Content: ListasContent,
    sourceCode: listasSource,
  },
  {
    id: '08',
    slug: 'useeffect',
    title: 'useEffect',
    icon: '⚡',
    description: 'Efectos secundarios y ciclo de vida',
    angularNote: 'Como ngOnInit + ngOnDestroy combinados',
    Content: UseEffectContent,
    sourceCode: useEffectSource,
  },
  {
    id: '09',
    slug: 'flujo-de-datos',
    title: 'Flujo de Datos',
    icon: '🌊',
    description: 'Datos fluyendo de padre a hijo',
    angularNote: 'Sin servicios inyectados por defecto, todo fluye por props',
    Content: FlujoDeDatosContent,
    sourceCode: flujoSource,
  },
  {
    id: '10',
    slug: 'composicion',
    title: 'Composición',
    icon: '🏗️',
    description: 'Componentes flexibles con children',
    angularNote: 'Similar a ng-content pero más flexible',
    Content: ComposicionContent,
    sourceCode: composicionSource,
  },
]

export function getTopicById(id: string): Topic | undefined {
  return topics.find((t) => t.id === id)
}

export function getNextTopicId(currentId: string): string | null {
  const currentIndex = topics.findIndex((t) => t.id === currentId)
  if (currentIndex === -1 || currentIndex === topics.length - 1) return null
  return topics[currentIndex + 1].id
}

export function getPrevTopicId(currentId: string): string | null {
  const currentIndex = topics.findIndex((t) => t.id === currentId)
  if (currentIndex <= 0) return null
  return topics[currentIndex - 1].id
}

export function getTopicIndex(id: string): number {
  return topics.findIndex((t) => t.id === id)
}
