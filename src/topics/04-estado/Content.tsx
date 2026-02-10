import { useState } from 'react'
import { DemoContainer } from '@/components/shared/DemoContainer'
import { Button } from '@/components/ui/button'
import { Minus, Plus, RotateCcw } from 'lucide-react'

export function Content() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const reset = () => setCount(0)

  return (
    <div className="space-y-6">
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold text-white">
          useState: Estado local del componente
        </h2>
        <p className="text-slate-300">
          El hook <code className="text-cyan-400">useState</code> permite a los
          componentes funcionales tener estado interno. Cuando el estado cambia,
          React <strong>re-renderiza</strong> el componente automáticamente.
        </p>
      </div>

      <DemoContainer title="Contador interactivo">
        <div className="flex flex-col items-center gap-6">
          <div className="text-6xl font-bold text-white tabular-nums">
            {count}
          </div>

          <div className="flex items-center gap-3">
            <Button onClick={decrement} variant="outline" size="icon">
              <Minus className="h-4 w-4" />
            </Button>
            <Button onClick={reset} variant="ghost" size="icon">
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button onClick={increment} variant="outline" size="icon">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <p className="text-sm text-slate-400">
            El contador se actualiza inmediatamente porque React re-renderiza
            cuando <code className="text-cyan-400">setCount</code> es llamado.
          </p>
        </div>
      </DemoContainer>

      <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
        <h3 className="font-medium text-white mb-3">Anatomía de useState</h3>
        <pre className="text-sm text-slate-300 overflow-x-auto">
{`// Desestructuración del hook
const [count, setCount] = useState(0);
//     │       │              │
//     │       │              └─ Valor inicial
//     │       └─ Función para actualizar
//     └─ Valor actual del estado

// Actualizar el estado
setCount(5);           // Valor directo
setCount(prev => prev + 1);  // Basado en valor anterior`}
        </pre>
      </div>

      <div className="p-4 rounded-lg bg-yellow-900/20 border border-yellow-800">
        <h3 className="font-medium text-yellow-400 mb-2">⚠️ Importante</h3>
        <p className="text-sm text-slate-300">
          Nunca modifiques el estado directamente (<code>count++</code>). Siempre
          usa la función setter (<code>setCount</code>). React necesita esta
          función para saber cuándo re-renderizar.
        </p>
      </div>
    </div>
  )
}

export const sourceCode = `import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Minus, Plus, RotateCcw } from 'lucide-react'

export function Content() {
  // useState retorna [valorActual, funcionParaActualizar]
  const [count, setCount] = useState(0)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const reset = () => setCount(0)

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-6xl font-bold">{count}</div>

      <div className="flex items-center gap-3">
        <Button onClick={decrement}><Minus /></Button>
        <Button onClick={reset}><RotateCcw /></Button>
        <Button onClick={increment}><Plus /></Button>
      </div>
    </div>
  )
}`
