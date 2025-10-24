import { useState } from 'react'
import { Link } from 'react-router-dom'
import CalculatorForm from '../components/CalculatorForm'
import ResultsTable from '../components/ResultsTable'
import { calculatePricing, exportPricingReport } from '../services/calculatorService'
import type {
  CalculatorRequest,
  CalculatorResponse,
  ExportFormat,
  FileExport,
} from '../types/calculator'

const defaultValues: CalculatorRequest = {
  precoCompra: 2800,
  vidaUtilAnos: 3,
  percentCustos: 0.1,
  percentMargem: 0.3,
  diasUtilizacaoAnual: 150,
  quantidade: 1,
  tipoPeriodo: 'dias',
  numeroPeriodos: 5,
  percentDesconto: 0.05,
}

const CalculatorPage = () => {
  const [result, setResult] = useState<CalculatorResponse | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string>('')
  const [exportError, setExportError] = useState<string>('')
  const [lastRequest, setLastRequest] = useState<CalculatorRequest | null>(null)
  const [isExporting, setIsExporting] = useState<Record<ExportFormat, boolean>>({
    pdf: false,
    excel: false,
  })

  const triggerFileDownload = ({ blob, filename }: FileExport) => {
    const url = window.URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = filename
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)
    window.URL.revokeObjectURL(url)
  }

  const handleSubmit = async (values: CalculatorRequest) => {
    try {
      setIsSubmitting(true)
      setErrorMessage('')
      setExportError('')
      const response = await calculatePricing(values)
      setResult(response)
      setLastRequest({ ...values })
    } catch (error) {
      console.error('Erro ao calcular', error)
      const message = error instanceof Error ? error.message : 'Não foi possível calcular os valores.'
      setErrorMessage(message)
      setResult(null)
      setLastRequest(null)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleExport = async (format: ExportFormat) => {
    if (!lastRequest) {
      setExportError('Realize um cálculo antes de exportar os relatórios.')
      return
    }

    try {
      setIsExporting((prev) => ({ ...prev, [format]: true }))
      setExportError('')
      const file = await exportPricingReport(lastRequest, format)
      triggerFileDownload(file)
    } catch (error) {
      console.error('Erro ao exportar', error)
      const message = error instanceof Error ? error.message : 'Não foi possível exportar o relatório.'
      setExportError(message)
    } finally {
      setIsExporting((prev) => ({ ...prev, [format]: false }))
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 pb-16">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Calculadora</h1>
            <p className="text-sm text-slate-600">
              Preencha os campos abaixo para gerar a precificação da locação.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
          >
            Voltar
          </Link>
        </div>
      </header>

      <section className="mx-auto mt-10 max-w-5xl px-6">
        <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-black/5">
          <CalculatorForm defaultValues={defaultValues} isSubmitting={isSubmitting} onSubmit={handleSubmit} />

          {errorMessage ? (
            <div className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </div>
          ) : null}
        </div>

        {result ? (
          <div className="mt-12 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-6 shadow-lg ring-1 ring-black/5">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Resultados</h2>
                <p className="text-sm text-slate-500">
                  Exporte os relatórios no formato que preferir após revisar os valores calculados.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleExport('pdf')}
                  disabled={isExporting.pdf || !lastRequest}
                  className="inline-flex items-center justify-center rounded-lg bg-rose-600 px-5 py-2 text-sm font-semibold text-white shadow transition hover:bg-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2 focus:ring-offset-white disabled:cursor-not-allowed disabled:bg-rose-400"
                >
                  {isExporting.pdf ? 'Gerando PDF...' : 'Baixar PDF'}
                </button>
                <button
                  type="button"
                  onClick={() => handleExport('excel')}
                  disabled={isExporting.excel || !lastRequest}
                  className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-white disabled:cursor-not-allowed disabled:bg-emerald-400"
                >
                  {isExporting.excel ? 'Gerando Excel...' : 'Baixar Excel'}
                </button>
              </div>
            </div>

            {exportError ? (
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                {exportError}
              </div>
            ) : null}

            <ResultsTable data={result} />
          </div>
        ) : null}
      </section>
    </main>
  )
}

export default CalculatorPage
