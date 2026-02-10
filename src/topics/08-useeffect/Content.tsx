import { useState, useEffect } from 'react'
import { DemoContainer } from '@/components/shared/DemoContainer'
import { Button } from '@/components/ui/button'
import { Play, Square } from 'lucide-react'

export function Content() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [renderCount, setRenderCount] = useState(0)

  // Efecto para el timer
  useEffect(() => {
    if (!isRunning) return

    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)

    // Cleanup: se ejecuta cuando el componente se desmonta
    // o cuando las dependencias cambian
    return () => {
      clearInterval(intervalId)
    }
  }, [isRunning]) // Solo se re-ejecuta cuando isRunning cambia

  // Efecto para contar renders
  useEffect(() => {
    setRenderCount((prev) => prev + 1)
  },[])

  return (
    <div className="space-y-6">
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold text-white">
          useEffect: Efectos secundarios
        </h2>
        <p className="text-slate-300">
          El hook <code className="text-cyan-400">useEffect</code> te permite
          ejecutar código después del render. Es útil para: llamadas a APIs,
          suscripciones, timers, y manipulación del DOM.
        </p>
      </div>

      <DemoContainer title="Timer con cleanup">
        <div className="space-y-6">
          <div className="text-center">
            <div className="text-5xl font-mono font-bold text-white mb-4">
              {String(Math.floor(seconds / 60)).padStart(2, '0')}:
              {String(seconds % 60).padStart(2, '0')}
            </div>

            <div className="flex items-center justify-center gap-3">
              <Button
                onClick={() => setIsRunning(!isRunning)}
                variant={isRunning ? 'destructive' : 'default'}
                className="gap-2"
              >
                {isRunning ? (
                  <>
                    <Square className="h-4 w-4" /> Detener
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" /> Iniciar
                  </>
                )}
              </Button>
              <Button
                onClick={() => setSeconds(0)}
                variant="outline"
                disabled={isRunning}
              >
                Reiniciar
              </Button>
            </div>
          </div>

          <div className="p-3 rounded bg-slate-800 border border-slate-700 text-sm">
            <p className="text-slate-400">
              Este componente se ha renderizado{' '}
              <span className="text-cyan-400 font-mono">{renderCount}</span>{' '}
              veces
            </p>
          </div>
        </div>
      </DemoContainer>

      <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
        <h3 className="font-medium text-white mb-3">Anatomía de useEffect</h3>
        <pre className="text-sm text-slate-300 overflow-x-auto">
{`useEffect(() => {
  // 1. Código que se ejecuta después del render
  const subscription = api.subscribe(data);

  // 2. Función de cleanup (opcional)
  return () => {
    subscription.unsubscribe();
  };
}, [dependency]); // 3. Array de dependencias

// Sin array: se ejecuta en cada render
// Array vacío []: solo al montar
// [dep]: cuando dep cambia`}
        </pre>
      </div>

      <div className="p-4 rounded-lg bg-cyan-900/20 border border-cyan-800">
        <h3 className="font-medium text-cyan-400 mb-2">💡 El cleanup es importante</h3>
        <p className="text-sm text-slate-300">
          Si tu efecto crea una suscripción, timer, o evento listener, debes
          limpiarlo en la función de retorno. Esto evita memory leaks y
          comportamiento inesperado cuando el componente se desmonta.
        </p>
      </div>
    </div>
  )
}

export const sourceCode = `import { useState, useEffect } from 'react'

export function Content() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    // No hacer nada si no está corriendo
    if (!isRunning) return

    // Crear el intervalo
    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)

    // Cleanup: limpiar el intervalo
    return () => {
      clearInterval(intervalId)
    }
  }, [isRunning]) // Dependencia: solo cuando isRunning cambia

  return (
    <div>
      <div className="text-5xl font-mono">
        {String(seconds).padStart(2, '0')}
      </div>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? 'Detener' : 'Iniciar'}
      </button>
    </div>
  )
}`
