import { DemoContainer } from '@/components/shared/DemoContainer'
import { useState } from 'react'

// Componente Card flexible con slots
interface FlexibleCardProps {
  children: React.ReactNode
}

function FlexibleCard({ children }: FlexibleCardProps) {
  return (
    <div className="rounded-lg border border-slate-600 overflow-hidden bg-slate-800">
      {children}
    </div>
  )
}

function CardHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-4 py-3 bg-slate-700 border-b border-slate-600 font-medium text-white">
      {children}
    </div>
  )
}

function CardBody({ children }: { children: React.ReactNode }) {
  return <div className="p-4">{children}</div>
}

function CardFooter({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-4 py-3 bg-slate-700/50 border-t border-slate-600">
      {children}
    </div>
  )
}

export function Content() {
  const [showFooter, setShowFooter] = useState(true)

  return (
    <div className="space-y-6">
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold text-white">
          Composición: Componentes flexibles con children
        </h2>
        <p className="text-slate-300">
          La prop especial <code className="text-cyan-400">children</code>{' '}
          permite crear componentes que actúan como "contenedores". Esto hace
          que los componentes sean más reutilizables y flexibles.
        </p>
      </div>

      <DemoContainer title="Card con slots personalizables">
        <div className="space-y-4">
          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={showFooter}
              onChange={(e) => setShowFooter(e.target.checked)}
              className="rounded bg-slate-700 border-slate-600"
            />
            Mostrar footer
          </label>

          <FlexibleCard>
            <CardHeader>
              <span className="flex items-center gap-2">
                📦 Producto destacado
              </span>
            </CardHeader>
            <CardBody>
              <h3 className="text-lg font-semibold text-white mb-2">
                React para Angular Devs
              </h3>
              <p className="text-slate-400 text-sm">
                Un curso completo para desarrolladores Angular que quieren
                aprender React de manera práctica y efectiva.
              </p>
            </CardBody>
            {showFooter && (
              <CardFooter>
                <div className="flex items-center justify-between">
                  <span className="text-green-400 font-bold">$99</span>
                  <button className="px-3 py-1 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-sm">
                    Comprar
                  </button>
                </div>
              </CardFooter>
            )}
          </FlexibleCard>
        </div>
      </DemoContainer>

      <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
        <h3 className="font-medium text-white mb-3">Patrón de composición</h3>
        <pre className="text-sm text-slate-300 overflow-x-auto">
{`// Componente contenedor
function Card({ children }: { children: React.ReactNode }) {
  return <div className="card">{children}</div>;
}

// Sub-componentes
function CardHeader({ children }) { /* ... */ }
function CardBody({ children }) { /* ... */ }
function CardFooter({ children }) { /* ... */ }

// Uso flexible
<Card>
  <CardHeader>Título</CardHeader>
  <CardBody>
    <p>Contenido personalizado</p>
    <Button>Acción</Button>
  </CardBody>
  {showFooter && <CardFooter>Pie</CardFooter>}
</Card>`}
        </pre>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-green-900/20 border border-green-800">
          <h4 className="font-medium text-green-400 mb-2">✅ Ventajas</h4>
          <ul className="text-sm text-slate-300 space-y-1">
            <li>• Componentes más flexibles</li>
            <li>• Fácil de personalizar</li>
            <li>• Evita "prop drilling" excesivo</li>
          </ul>
        </div>
        <div className="p-4 rounded-lg bg-cyan-900/20 border border-cyan-800">
          <h4 className="font-medium text-cyan-400 mb-2">💡 Cuándo usar</h4>
          <ul className="text-sm text-slate-300 space-y-1">
            <li>• Layouts y contenedores</li>
            <li>• Modales y diálogos</li>
            <li>• Cards y paneles</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export const sourceCode = `import { useState } from 'react'

// Componente Card flexible con children
function FlexibleCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border overflow-hidden">
      {children}
    </div>
  )
}

function CardHeader({ children }: { children: React.ReactNode }) {
  return <div className="px-4 py-3 bg-slate-700">{children}</div>
}

function CardBody({ children }: { children: React.ReactNode }) {
  return <div className="p-4">{children}</div>
}

function CardFooter({ children }: { children: React.ReactNode }) {
  return <div className="px-4 py-3 bg-slate-700/50">{children}</div>
}

export function Content() {
  const [showFooter, setShowFooter] = useState(true)

  return (
    <FlexibleCard>
      <CardHeader>📦 Producto destacado</CardHeader>
      <CardBody>
        <h3>React para Angular Devs</h3>
        <p>Un curso completo...</p>
      </CardBody>
      {showFooter && (
        <CardFooter>
          <span>$99</span>
          <button>Comprar</button>
        </CardFooter>
      )}
    </FlexibleCard>
  )
}`
