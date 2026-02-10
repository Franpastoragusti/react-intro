import { useState } from 'react'
import { DemoContainer } from '@/components/shared/DemoContainer'
import { Button } from '@/components/ui/button'

export function Content() {
  const [lastEvent, setLastEvent] = useState<string>('Ninguno todavía')
  const [inputValue, setInputValue] = useState('')
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  return (
    <div className="space-y-6">
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold text-white">
          Eventos: Respondiendo a interacciones
        </h2>
        <p className="text-slate-300">
          React maneja eventos de forma similar al DOM, pero con algunas
          diferencias: los eventos usan <strong>camelCase</strong> (onClick en
          lugar de onclick) y pasas funciones en lugar de strings.
        </p>
      </div>

      <DemoContainer title="Prueba diferentes eventos">
        <div className="space-y-6">
          <div className="p-3 rounded bg-slate-700/50 text-center">
            <span className="text-slate-400">Último evento: </span>
            <span className="text-cyan-400 font-mono">{lastEvent}</span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Button
              onClick={() => setLastEvent('onClick')}
              variant="outline"
            >
              Click me
            </Button>

            <Button
              onDoubleClick={() => setLastEvent('onDoubleClick')}
              variant="outline"
            >
              Double click
            </Button>

            <Button
              onMouseEnter={() => setLastEvent('onMouseEnter')}
              onMouseLeave={() => setLastEvent('onMouseLeave')}
              variant="outline"
            >
              Hover me
            </Button>
          </div>

          <div>
            <label className="block text-sm text-slate-400 mb-2">
              onChange - Escribe algo:
            </label>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value)
                setLastEvent(`onChange: "${e.target.value}"`)
              }}
              onFocus={() => setLastEvent('onFocus')}
              onBlur={() => setLastEvent('onBlur')}
              className="w-full px-3 py-2 rounded bg-slate-700 border border-slate-600 text-white text-sm focus:outline-none focus:border-cyan-500"
              placeholder="Escribe aquí..."
            />
          </div>

          <div
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              setMousePos({
                x: Math.round(e.clientX - rect.left),
                y: Math.round(e.clientY - rect.top),
              })
            }}
            className="h-24 rounded bg-slate-700/30 border border-slate-600 flex items-center justify-center relative"
          >
            <span className="text-slate-400 text-sm">
              onMouseMove - Posición: ({mousePos.x}, {mousePos.y})
            </span>
          </div>
        </div>
      </DemoContainer>

      <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
        <h3 className="font-medium text-white mb-3">Sintaxis de eventos</h3>
        <pre className="text-sm text-slate-300 overflow-x-auto">
{`// Función directa
<button onClick={() => alert('¡Hola!')}>

// Función con parámetro
<button onClick={(e) => console.log(e.target)}>

// Referencia a función
const handleClick = () => { /* ... */ };
<button onClick={handleClick}>`}
        </pre>
      </div>
    </div>
  )
}

export const sourceCode = `import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function Content() {
  const [lastEvent, setLastEvent] = useState('Ninguno')
  const [inputValue, setInputValue] = useState('')

  return (
    <div className="space-y-6">
      <Button onClick={() => setLastEvent('onClick')}>
        Click me
      </Button>

      <Button onDoubleClick={() => setLastEvent('onDoubleClick')}>
        Double click
      </Button>

      <Button
        onMouseEnter={() => setLastEvent('onMouseEnter')}
        onMouseLeave={() => setLastEvent('onMouseLeave')}
      >
        Hover me
      </Button>

      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onFocus={() => setLastEvent('onFocus')}
        onBlur={() => setLastEvent('onBlur')}
      />
    </div>
  )
}`
