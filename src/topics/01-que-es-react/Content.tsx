import { DemoContainer } from '@/components/shared/DemoContainer'

export function Content() {
  return (
    <div className="space-y-6">
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold text-white">
          React: Una biblioteca para interfaces de usuario
        </h2>
        <p className="text-slate-300">
          React es una biblioteca de JavaScript para construir interfaces de
          usuario de manera <strong>declarativa</strong>. En lugar de manipular
          el DOM directamente, describes cómo quieres que se vea tu UI y React
          se encarga de actualizarla eficientemente.
        </p>
      </div>

      <DemoContainer title="Comparación: Imperativo vs Declarativo">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-red-900/20 border border-red-800">
            <h4 className="font-medium text-red-400 mb-2">❌ Imperativo (DOM)</h4>
            <pre className="text-xs text-slate-400 overflow-x-auto">
{`const btn = document.createElement('button');
btn.textContent = 'Clicks: 0';
btn.onclick = () => {
  count++;
  btn.textContent = 'Clicks: ' + count;
};
container.appendChild(btn);`}
            </pre>
          </div>

          <div className="p-4 rounded-lg bg-green-900/20 border border-green-800">
            <h4 className="font-medium text-green-400 mb-2">✅ Declarativo (React)</h4>
            <pre className="text-xs text-slate-400 overflow-x-auto">
{`function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Clicks: {count}
    </button>
  );
}`}
            </pre>
          </div>
        </div>
      </DemoContainer>

      <div className="p-4 rounded-lg bg-cyan-900/20 border border-cyan-800">
        <h3 className="font-medium text-cyan-400 mb-2">💡 Concepto Clave: JSX</h3>
        <p className="text-slate-300 text-sm">
          JSX es una extensión de sintaxis que permite escribir HTML dentro de
          JavaScript. No es obligatorio, pero hace el código más legible.
          Cada componente React retorna JSX que describe qué debe renderizarse.
        </p>
      </div>
    </div>
  )
}

export const sourceCode = `import { DemoContainer } from '@/components/shared/DemoContainer'

export function Content() {
  return (
    <div className="space-y-6">
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold text-white">
          React: Una biblioteca para interfaces de usuario
        </h2>
        <p className="text-slate-300">
          React es una biblioteca de JavaScript para construir interfaces de
          usuario de manera <strong>declarativa</strong>.
        </p>
      </div>

      <DemoContainer title="Comparación: Imperativo vs Declarativo">
        {/* Comparación visual entre enfoques */}
      </DemoContainer>
    </div>
  )
}`
