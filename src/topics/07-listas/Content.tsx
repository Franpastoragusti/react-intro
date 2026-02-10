import { useState } from 'react'
import { DemoContainer } from '@/components/shared/DemoContainer'
import { Button } from '@/components/ui/button'
import { Plus, Trash2 } from 'lucide-react'

interface Todo {
  id: number
  text: string
  completed: boolean
}

export function Content() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Aprender React', completed: true },
    { id: 2, text: 'Practicar useState', completed: true },
    { id: 3, text: 'Dominar listas y keys', completed: false },
  ])
  const [newTodo, setNewTodo] = useState('')

  const addTodo = () => {
    if (!newTodo.trim()) return
    setTodos([
      ...todos,
      { id: Date.now(), text: newTodo, completed: false },
    ])
    setNewTodo('')
  }

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold text-white">
          Listas y Keys: Renderizando colecciones
        </h2>
        <p className="text-slate-300">
          Para renderizar listas en React, usas el método{' '}
          <code className="text-cyan-400">.map()</code> de JavaScript. Cada
          elemento necesita una prop <code className="text-cyan-400">key</code>{' '}
          única para que React pueda identificarlo eficientemente.
        </p>
      </div>

      <DemoContainer title="Lista de tareas interactiva">
        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTodo()}
              placeholder="Nueva tarea..."
              className="flex-1 px-3 py-2 rounded bg-slate-700 border border-slate-600 text-white text-sm focus:outline-none focus:border-cyan-500"
            />
            <Button onClick={addTodo} size="icon">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center gap-3 p-3 rounded bg-slate-800 border border-slate-700"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="rounded bg-slate-700 border-slate-600"
                />
                <span
                  className={`flex-1 ${
                    todo.completed ? 'line-through text-slate-500' : 'text-white'
                  }`}
                >
                  {todo.text}
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  key={todo.id}
                </span>
                <Button
                  onClick={() => deleteTodo(todo.id)}
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-red-400 hover:text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </li>
            ))}
          </ul>

          {todos.length === 0 && (
            <p className="text-center text-slate-500 py-4">
              No hay tareas. ¡Añade una!
            </p>
          )}
        </div>
      </DemoContainer>

      <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
        <h3 className="font-medium text-white mb-3">El patrón .map()</h3>
        <pre className="text-sm text-slate-300 overflow-x-auto">
{`const todos = [
  { id: 1, text: 'Aprender React' },
  { id: 2, text: 'Practicar' },
];

return (
  <ul>
    {todos.map((todo) => (
      <li key={todo.id}>  {/* ← key es obligatorio */}
        {todo.text}
      </li>
    ))}
  </ul>
);`}
        </pre>
      </div>

      <div className="p-4 rounded-lg bg-yellow-900/20 border border-yellow-800">
        <h3 className="font-medium text-yellow-400 mb-2">⚠️ Sobre las keys</h3>
        <ul className="text-sm text-slate-300 space-y-1">
          <li>• Deben ser <strong>únicas</strong> entre hermanos</li>
          <li>• Deben ser <strong>estables</strong> (no usar índice si la lista cambia)</li>
          <li>• Usa IDs de tu data, no el índice del array</li>
        </ul>
      </div>
    </div>
  )
}

export const sourceCode = `import { useState } from 'react'

interface Todo {
  id: number
  text: string
  completed: boolean
}

export function Content() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Aprender React', completed: true },
    { id: 2, text: 'Practicar useState', completed: true },
  ])

  const toggleTodo = (id: number) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(todo.id)}
          />
          <span>{todo.text}</span>
          <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
        </li>
      ))}
    </ul>
  )
}`
