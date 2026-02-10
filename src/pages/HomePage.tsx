import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { topics } from '@/topics'
import { ChevronRight } from 'lucide-react'

export function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-24 w-24 text-cyan-400"
            stroke="currentColor"
            strokeWidth="1"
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
        </div>

        <h1 className="text-4xl font-bold text-white mb-4">
          Bienvenido a React Intro
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Una guía interactiva para desarrolladores con experiencia en Angular
          que quieren aprender React. Explora los conceptos fundamentales con
          ejemplos prácticos y comparaciones directas.
        </p>
      </div>
{/* About me section */}
<Card className="mb-10 bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl" />
        <CardContent className="p-6 relative">
          <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
            {/* Avatar placeholder */}
            <div className="shrink-0">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-4xl shadow-lg shadow-cyan-500/20">
                👨‍💻
              </div>
            </div>

            {/* Bio content */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-white mb-1">Fran Pastor</h2>
              <p className="text-cyan-400 text-sm font-medium mb-4">
                Full Stack Developer · Product Engineer · AI Explorer
              </p>

              <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
                <p>
                  <span className="text-white font-medium">11 años</span> construyendo software con
                  <span className="text-slate-400"> TypeScript, C#, Python, Swift, Flutter...</span> y ahora
                  inmerso en el cambio de paradigma que está provocando la <span className="text-cyan-400 font-medium">inteligencia artificial</span>.
                </p>

                <p>
                  Trabajo en la intersección entre <span className="text-white">frontend, backend, producto e IA</span>,
                  explorando cómo los LLMs, los sistemas de agentes y las nuevas interacciones humano-IA
                  están <span className="italic">redefiniendo cómo se construye software</span>.
                </p>

                <div className="pt-2 flex items-center gap-2 justify-center md:justify-start">
                  <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-medium border border-indigo-500/30">
                    🚀 GuruSup
                  </span>
                  <span className="text-slate-400 text-xs">
                    Startup de atención al cliente con agentes de IA + laboratorio de IA aplicada
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="mb-8 bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">¿Qué aprenderás?</CardTitle>
          <CardDescription className="text-slate-400">
            10 temas esenciales para dominar los fundamentos de React
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {topics.map((topic) => (
              <button
                key={topic.id}
                onClick={() => navigate(`/tema/${topic.id}`)}
                className="flex items-center gap-3 p-3 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors text-left"
              >
                <span className="text-xl">{topic.icon}</span>
                <div>
                  <div className="text-sm font-medium text-white">
                    {topic.id}. {topic.title}
                  </div>
                  <div className="text-xs text-slate-400 truncate">
                    {topic.description}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <Button
          size="lg"
          onClick={() => navigate(`/tema/${topics[0].id}`)}
          className="gap-2"
        >
          Comenzar
          <ChevronRight className="h-4 w-4" />
        </Button>
        <p className="mt-4 text-sm text-slate-500">
          Usa las teclas ← → para navegar entre temas
        </p>
      </div>
    </div>
  )
}
