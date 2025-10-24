import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 px-6 py-16 text-center text-slate-50">
      <div className="max-w-2xl space-y-8">
        <span className="inline-flex items-center rounded-full bg-slate-800/70 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-200">
          Calculadora de Locação
        </span>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
          Configure a precificação de locações de forma rápida e confiável
        </h1>
        <p className="text-base text-slate-200 sm:text-lg">
          Centralize os parâmetros do seu modelo de precificação e obtenha projeções detalhadas com apenas alguns cliques.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            to="/calculadora"
            className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Ir para a calculadora
          </Link>
        </div>
      </div>
    </main>
  )
}

export default HomePage
