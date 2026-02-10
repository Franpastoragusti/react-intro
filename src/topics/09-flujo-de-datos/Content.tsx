import { useState } from 'react'
import { DemoContainer } from '@/components/shared/DemoContainer'
import { ArrowDown } from 'lucide-react'

interface ChildProps {
  count: number
  onIncrement: () => void
  label: string
}

function ChildComponent({ count, onIncrement, label }: ChildProps) {
  return (
    <div className="p-4 rounded-lg bg-slate-700 border border-slate-600">
      <p className="text-sm text-slate-400 mb-2">{label}</p>
      <div className="flex items-center gap-4">
        <span className="text-2xl font-bold text-white">{count}</span>
        <button
          onClick={onIncrement}
          className="px-3 py-1 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-sm"
        >
          +1
        </button>
      </div>
    </div>
  )
}

export function Content() {
  // Estado "elevado" al padre
  const [sharedCount, setSharedCount] = useState(0)

  const handleIncrement = () => {
    setSharedCount((prev) => prev + 1)
  }

  return (
    <div className="space-y-6">
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold text-white">
          Flujo de Datos: De arriba hacia abajo
        </h2>
        <p className="text-slate-300">
          En React, los datos fluyen en una sola dirección:{' '}
          <strong>de padre a hijo</strong> a través de props. Si un hijo
          necesita modificar datos del padre, el padre le pasa una{' '}
          <strong>función callback</strong>.
        </p>
      </div>

      <DemoContainer title="Diagrama de flujo de datos">
        <div className="space-y-4">
          {/* Padre */}
          <div className="p-4 rounded-lg bg-purple-900/30 border-2 border-purple-600">
            <div className="flex items-center justify-between mb-4">
              <span className="text-purple-400 font-medium">
                Componente Padre
              </span>
              <span className="text-xs text-purple-300 font-mono">
                const [count, setCount] = useState({sharedCount})
              </span>
            </div>

            <div className="text-center text-3xl font-bold text-white mb-4">
              Contador: {sharedCount}
            </div>

            {/* Flecha */}
            <div className="flex flex-col items-center text-slate-400 my-2">
              <span className="text-xs mb-1">props + callbacks</span>
              <ArrowDown className="h-6 w-6" />
            </div>

            {/* Hijos */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              <ChildComponent
                count={sharedCount}
                onIncrement={handleIncrement}
                label="Hijo A"
              />
              <ChildComponent
                count={sharedCount}
                onIncrement={handleIncrement}
                label="Hijo B"
              />
            </div>
          </div>

          <p className="text-sm text-slate-400 text-center">
            Ambos hijos muestran el mismo contador y pueden incrementarlo.
            El estado vive en el padre.
          </p>
        </div>
      </DemoContainer>

      <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
        <h3 className="font-medium text-white mb-3">Lifting State Up</h3>
        <pre className="text-sm text-slate-300 overflow-x-auto">
{`// El estado se eleva al ancestro común más cercano
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* Datos fluyen hacia abajo */}
      <ChildA count={count} />
      <ChildB count={count} />

      {/* Acciones fluyen hacia arriba (callbacks) */}
      <ChildC onIncrement={() => setCount(c => c + 1)} />
    </>
  );
}`}
        </pre>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-green-900/20 border border-green-800">
          <h4 className="font-medium text-green-400 mb-2">✅ Datos: ↓ Abajo</h4>
          <p className="text-sm text-slate-300">
            Los props pasan datos del padre al hijo
          </p>
        </div>
        <div className="p-4 rounded-lg bg-blue-900/20 border border-blue-800">
          <h4 className="font-medium text-blue-400 mb-2">✅ Acciones: ↑ Arriba</h4>
          <p className="text-sm text-slate-300">
            Los callbacks permiten al hijo notificar al padre
          </p>
        </div>
      </div>
    </div>
  )
}

export const sourceCode = `import { useState } from 'react'

interface ChildProps {
  count: number
  onIncrement: () => void
  label: string
}

function ChildComponent({ count, onIncrement, label }: ChildProps) {
  return (
    <div>
      <p>{label}</p>
      <span>{count}</span>
      <button onClick={onIncrement}>+1</button>
    </div>
  )
}

export function Content() {
  // Estado "elevado" al padre
  const [sharedCount, setSharedCount] = useState(0)

  const handleIncrement = () => {
    setSharedCount((prev) => prev + 1)
  }

  return (
    <div>
      <p>Contador: {sharedCount}</p>

      {/* Ambos hijos reciben el mismo estado */}
      <ChildComponent
        count={sharedCount}
        onIncrement={handleIncrement}
        label="Hijo A"
      />
      <ChildComponent
        count={sharedCount}
        onIncrement={handleIncrement}
        label="Hijo B"
      />
    </div>
  )
}`
