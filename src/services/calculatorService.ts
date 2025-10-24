import type {
  CalculatorRequest,
  CalculatorResponse,
  ExportFormat,
  FileExport,
} from '../types/calculator'

const DEFAULT_API_BASE_URL = 'https://localhost:7290'
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? DEFAULT_API_BASE_URL

export const calculatePricing = async (
  payload: CalculatorRequest,
): Promise<CalculatorResponse> => {
  const response = await fetch(`${API_BASE_URL}/api/calculate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const errorBody = await safeParseError(response)
    const message = errorBody?.message ?? 'Erro ao calcular valores. Tente novamente.'
    throw new Error(message)
  }

  const data = await response.json()
  return normalizeCalculatorResponse(data)
}

const safeParseError = async (response: Response) => {
  try {
    return (await response.json()) as { message?: string }
  } catch (error) {
    console.error('Falha ao interpretar o corpo de erro', error)
    return null
  }
}

const normalizeCalculatorResponse = (payload: unknown): CalculatorResponse => {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Resposta inválida recebida do servidor.')
  }

  const source = payload as Record<string, unknown>

  const readNumber = (field: keyof CalculatorResponse): number => {
    const value = source[field as string]

    if (typeof value === 'number') {
      return value
    }

    if (typeof value === 'string') {
      const parsed = Number(value)
      if (!Number.isNaN(parsed)) {
        return parsed
      }
    }

    throw new Error(`Campo "${field}" ausente ou inválido na resposta do servidor.`)
  }

  return {
    depreciacaoAnualPorUnidade: readNumber('depreciacaoAnualPorUnidade'),
    custosAdicionaisAnualPorUnidade: readNumber('custosAdicionaisAnualPorUnidade'),
    custoTotalAnualPorUnidade: readNumber('custoTotalAnualPorUnidade'),
    margemLucroAnualPorUnidade: readNumber('margemLucroAnualPorUnidade'),
    receitaAnualPorUnidade: readNumber('receitaAnualPorUnidade'),
    taxaDiariaBasePorUnidade: readNumber('taxaDiariaBasePorUnidade'),
    diasTotaisLocacao: readNumber('diasTotaisLocacao'),
    precoDiarioAjustado: readNumber('precoDiarioAjustado'),
    precoTotalPorUnidade: readNumber('precoTotalPorUnidade'),
    precoTotalParaTodos: readNumber('precoTotalParaTodos'),
  }
}

export const exportPricingReport = async (
  payload: CalculatorRequest,
  format: ExportFormat,
): Promise<FileExport> => {
  const endpoint = format === 'pdf' ? 'pdf' : 'excel'
  const acceptHeader =
    format === 'pdf'
      ? 'application/pdf'
      : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

  const response = await fetch(`${API_BASE_URL}/api/export/${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: acceptHeader,
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const errorBody = await safeParseError(response)
    const message = errorBody?.message ?? 'Erro ao exportar relatório. Tente novamente.'
    throw new Error(message)
  }

  const blob = await response.blob()
  const filename = parseFilename(response.headers.get('content-disposition'), format)
  const contentType = response.headers.get('content-type') ?? acceptHeader

  return { blob, filename, contentType }
}

const parseFilename = (header: string | null, format: ExportFormat): string => {
  if (header) {
    const match = /filename\*=UTF-8''([^;]+)|filename="?([^";]+)"?/i.exec(header)
    const rawName = match?.[1] ?? match?.[2]
    if (rawName) {
      try {
        return decodeURIComponent(rawName)
      } catch (error) {
        console.warn('Falha ao decodificar nome de arquivo', error)
        return rawName
      }
    }
  }

  return `calculadora.${format === 'pdf' ? 'pdf' : 'xlsx'}`
}
