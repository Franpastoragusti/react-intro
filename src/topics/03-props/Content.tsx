import { useState } from 'react'
import { DemoContainer } from '@/components/shared/DemoContainer'

interface UserCardProps {
  name: string
  role: string
  avatar?: string
}

function UserCard({ name, role, avatar }: UserCardProps) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-lg bg-slate-800 border border-slate-700">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">
        {avatar || name.charAt(0).toUpperCase()}
      </div>
      <div>
        <h3 className="font-medium text-white">{name}</h3>
        <p className="text-sm text-slate-400">{role}</p>
      </div>
    </div>
  )
}

export function Content() {
  const [name, setName] = useState('María García')
  const [role, setRole] = useState('Frontend Developer')

  return (
    <div className="space-y-6">
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold text-white">
          Props: Datos de padre a hijo
        </h2>
        <p className="text-slate-300">
          Las props (propiedades) son la forma de pasar datos de un componente
          padre a un componente hijo. Son <strong>de solo lectura</strong> - el
          hijo no puede modificar las props que recibe.
        </p>
      </div>

      <DemoContainer title="Edita los valores y observa el cambio">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">
                Nombre:
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded bg-slate-700 border border-slate-600 text-white text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">
                Rol:
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 rounded bg-slate-700 border border-slate-600 text-white text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div>
            <p className="text-sm text-slate-400 mb-2">Resultado:</p>
            <UserCard name={name} role={role} />
          </div>
        </div>
      </DemoContainer>

      <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
        <h3 className="font-medium text-white mb-3">Definición con TypeScript</h3>
        <pre className="text-sm text-slate-300 overflow-x-auto">
{`interface UserCardProps {
  name: string;      // Requerido
  role: string;      // Requerido
  avatar?: string;   // Opcional (?)
}

function UserCard({ name, role, avatar }: UserCardProps) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
}`}
        </pre>
      </div>
    </div>
  )
}

export const sourceCode = `import { useState } from 'react'

interface UserCardProps {
  name: string
  role: string
  avatar?: string
}

function UserCard({ name, role, avatar }: UserCardProps) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-lg">
      <div className="w-12 h-12 rounded-full">
        {avatar || name.charAt(0).toUpperCase()}
      </div>
      <div>
        <h3>{name}</h3>
        <p>{role}</p>
      </div>
    </div>
  )
}

export function Content() {
  const [name, setName] = useState('María García')
  const [role, setRole] = useState('Frontend Developer')

  return (
    <DemoContainer>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input value={role} onChange={(e) => setRole(e.target.value)} />
      <UserCard name={name} role={role} />
    </DemoContainer>
  )
}`
