import type { CalculatorResponse } from '../types/calculator'

interface ResultsTableProps {
  data: CalculatorResponse
}

type MetricDefinition = {
  key: keyof CalculatorResponse
  label: string
  formatter?: (value: number) => string
}

const formatCurrency = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const formatInteger = (value: number) => value.toLocaleString('pt-BR')

const metrics: MetricDefinition[] = [
  { key: 'depreciacaoAnualPorUnidade', label: 'Depreciação anual por unidade', formatter: formatCurrency },
  { key: 'custosAdicionaisAnualPorUnidade', label: 'Custos adicionais anuais por unidade', formatter: formatCurrency },
  { key: 'custoTotalAnualPorUnidade', label: 'Custo total anual por unidade', formatter: formatCurrency },
  { key: 'margemLucroAnualPorUnidade', label: 'Margem de lucro anual por unidade', formatter: formatCurrency },
  { key: 'receitaAnualPorUnidade', label: 'Receita anual por unidade', formatter: formatCurrency },
  { key: 'taxaDiariaBasePorUnidade', label: 'Taxa diária base por unidade', formatter: formatCurrency },
  { key: 'diasTotaisLocacao', label: 'Dias totais de locação', formatter: formatInteger },
  { key: 'precoDiarioAjustado', label: 'Preço diário ajustado', formatter: formatCurrency },
  { key: 'precoTotalPorUnidade', label: 'Preço total por unidade', formatter: formatCurrency },
  { key: 'precoTotalParaTodos', label: 'Preço total para todos', formatter: formatCurrency },
]

const ResultsTable = ({ data }: ResultsTableProps) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
          <tr>
            <th scope="col" className="px-4 py-3">
              Métrica
            </th>
            <th scope="col" className="px-4 py-3">
              Valor
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {metrics.map((metric) => {
            const value = data[metric.key]
            const displayValue =
              typeof value === 'number'
                ? metric.formatter?.(value) ?? value.toString()
                : '—'

            return (
              <tr key={metric.key} className="odd:bg-white even:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-700">{metric.label}</td>
                <td className="px-4 py-3 text-slate-900">{displayValue}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default ResultsTable
