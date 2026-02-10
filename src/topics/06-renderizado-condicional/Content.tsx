import { useState } from 'react'
import { DemoContainer } from '@/components/shared/DemoContainer'
import { Button } from '@/components/ui/button'
import { LogIn, LogOut, User } from 'lucide-react'

export function Content() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showNotifications, setShowNotifications] = useState(true)
  const notificationCount = 3

  return (
    <div className="space-y-6">
      <div className="prose prose-invert max-w-none">
        <h2 className="text-xl font-semibold text-white">
          Renderizado Condicional: Mostrando según condiciones
        </h2>
        <p className="text-slate-300">
          En React no hay directivas especiales como *ngIf. En su lugar, usas{' '}
          <strong>JavaScript puro</strong>: operador ternario, && lógico, o
          if/else en variables.
        </p>
      </div>

      <DemoContainer title="Login/Logout con ternario">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-slate-800 border border-slate-700">
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-white">Bienvenido, Usuario</p>
                  <p className="text-sm text-slate-400">Sesión activa</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <p className="text-slate-400">No has iniciado sesión</p>
              </div>
            )}

            <Button
              onClick={() => setIsLoggedIn(!isLoggedIn)}
              variant={isLoggedIn ? 'destructive' : 'default'}
              className="gap-2"
            >
              {isLoggedIn ? (
                <>
                  <LogOut className="h-4 w-4" /> Salir
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" /> Entrar
                </>
              )}
            </Button>
          </div>

          <p className="text-xs text-slate-500 font-mono">
            {`{isLoggedIn ? <WelcomePanel /> : <LoginPrompt />}`}
          </p>
        </div>
      </DemoContainer>

      <DemoContainer title="&& para mostrar/ocultar">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={showNotifications}
                onChange={(e) => setShowNotifications(e.target.checked)}
                className="rounded bg-slate-700 border-slate-600"
              />
              Mostrar notificaciones
            </label>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-300">Bandeja</span>
            {showNotifications && notificationCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-xs font-medium">
                {notificationCount}
              </span>
            )}
          </div>

          <p className="text-xs text-slate-500 font-mono">
            {`{showNotifications && count > 0 && <Badge>{count}</Badge>}`}
          </p>
        </div>
      </DemoContainer>

      <div className="p-4 rounded-lg bg-slate-800 border border-slate-700">
        <h3 className="font-medium text-white mb-3">Patrones comunes</h3>
        <pre className="text-sm text-slate-300 overflow-x-auto">
{`// Ternario: A o B
{condition ? <ComponentA /> : <ComponentB />}

// && lógico: mostrar o nada
{condition && <Component />}

// Variable con if/else
let content;
if (loading) content = <Spinner />;
else if (error) content = <Error />;
else content = <Data />;
return <div>{content}</div>;`}
        </pre>
      </div>
    </div>
  )
}

export const sourceCode = `import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function Content() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showNotifications, setShowNotifications] = useState(true)

  return (
    <div>
      {/* Ternario: muestra uno u otro */}
      {isLoggedIn ? (
        <WelcomePanel user={user} />
      ) : (
        <LoginPrompt />
      )}

      {/* && lógico: muestra o no muestra */}
      {showNotifications && notificationCount > 0 && (
        <Badge>{notificationCount}</Badge>
      )}

      <Button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? 'Salir' : 'Entrar'}
      </Button>
    </div>
  )
}`
