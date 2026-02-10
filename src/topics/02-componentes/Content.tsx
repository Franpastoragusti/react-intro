import { DemoContainer } from '@/components/shared/DemoContainer'

// Componente de ejemplo para mostrar
function Greeting({ name }: { name: string }) {
  return <span className="text-cyan-400">{name}</span>
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-2 py-1 rounded bg-slate-700 text-xs">
      {children}
    </span>
  )
}

export function Content() {
  return (
    <div className="space-y-6">
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold text-white">
          Componentes: Bloques de construcción
        </h2>
        <p className="text-slate-300">
          En React, todo es un componente. Un componente es simplemente una{' '}
          <strong>función que retorna JSX</strong>. Los componentes te permiten
          dividir la UI en piezas independientes y reutilizables.
        </p>
      </div>

      <DemoContainer title="Componentes en acción">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Hola,</span>
            <Greeting name="Desarrollador" />
            <Badge>Nuevo</Badge>
          </div>

          <div className="p-3 rounded bg-slate-800 border border-slate-700">
            <p className="text-sm text-slate-400 mb-2">
              Esta vista está compuesta por:
            </p>
            <ul className="text-sm space-y-1">
              <li className="text-green-400">• Content (este componente)</li>
              <li className="text-blue-400">• DemoContainer (wrapper)</li>
              <li className="text-cyan-400">• Greeting (muestra nombre)</li>
              <li className="text-purple-400">• Badge (etiqueta)</li>
            </ul>
          </div>
        </div>
      </DemoContainer>

      <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
        <h3 className="font-medium text-white mb-3">Anatomía de un componente</h3>
        <pre className="text-sm text-slate-300 overflow-x-auto">
{`// 1. Función con nombre en PascalCase
function MiComponente() {
  // 2. Lógica y estado (hooks)
  const [dato, setDato] = useState('valor');

  // 3. Retornar JSX
  return (
    <div>
      <h1>Hola Mundo</h1>
      <p>{dato}</p>
    </div>
  );
}`}
        </pre>
      </div>
    </div>
  )
}

export const sourceCode = `// Componente de ejemplo
function Greeting({ name }: { name: string }) {
  return <span className="text-cyan-400">{name}</span>
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-2 py-1 rounded bg-slate-700 text-xs">
      {children}
    </span>
  )
}

export function Content() {
  return (
    <div className="space-y-6">
      <DemoContainer title="Componentes en acción">
        <div className="flex items-center gap-2">
          <span>Hola,</span>
          <Greeting name="Desarrollador" />
          <Badge>Nuevo</Badge>
        </div>
      </DemoContainer>
    </div>
  )
}`
