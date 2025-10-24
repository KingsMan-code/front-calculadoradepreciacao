export type PeriodType = 'dias' | 'semanas' | 'meses' | 'anos'
export type ExportFormat = 'pdf' | 'excel'

export interface CalculatorRequest {
  precoCompra: number
  vidaUtilAnos: number
  percentCustos: number
  percentMargem: number
  diasUtilizacaoAnual: number
  quantidade: number
  tipoPeriodo: PeriodType
  numeroPeriodos: number
  percentDesconto: number
}

export interface CalculatorResponse {
  depreciacaoAnualPorUnidade: number
  custosAdicionaisAnualPorUnidade: number
  custoTotalAnualPorUnidade: number
  margemLucroAnualPorUnidade: number
  receitaAnualPorUnidade: number
  taxaDiariaBasePorUnidade: number
  diasTotaisLocacao: number
  precoDiarioAjustado: number
  precoTotalPorUnidade: number
  precoTotalParaTodos: number
}

export interface FileExport {
  blob: Blob
  filename: string
  contentType: string
}
