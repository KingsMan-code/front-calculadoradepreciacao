import { useEffect, useMemo, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { CalculatorRequest, PeriodType } from '../types/calculator'

interface CalculatorFormProps {
  defaultValues: CalculatorRequest
  isSubmitting: boolean
  onSubmit: (values: CalculatorRequest) => Promise<void> | void
}

const periodOptions: Array<{ value: PeriodType; label: string }> = [
  { value: 'dias', label: 'Dias' },
  { value: 'semanas', label: 'Semanas' },
  { value: 'meses', label: 'Meses' },
  { value: 'anos', label: 'Anos' },
]

const parseNumber = (value: string) => {
  const parsed = Number(value)
  return Number.isNaN(parsed) ? 0 : parsed
}

const CalculatorForm = ({ defaultValues, isSubmitting, onSubmit }: CalculatorFormProps) => {
  const [formValues, setFormValues] = useState<CalculatorRequest>(defaultValues)

  useEffect(() => {
    setFormValues(defaultValues)
  }, [defaultValues])

  const canSubmit = useMemo(() => {
    return formValues.quantidade > 0 && formValues.precoCompra > 0 && !isSubmitting
  }, [formValues.precoCompra, formValues.quantidade, isSubmitting])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await onSubmit(formValues)
  }

  const handleNumberChange = (key: keyof CalculatorRequest) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = parseNumber(event.target.value)
      setFormValues((prev) => ({ ...prev, [key]: value }))
    }

  const handleSelectChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setFormValues((prev) => ({ ...prev, tipoPeriodo: event.target.value as PeriodType }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <NumberField
          id="precoCompra"
          label="Preço de Compra"
          value={formValues.precoCompra}
          onChange={handleNumberChange('precoCompra')}
          prefix="R$"
          min={0}
          step={0.01}
        />
        <NumberField
          id="vidaUtilAnos"
          label="Vida Útil (anos)"
          value={formValues.vidaUtilAnos}
          onChange={handleNumberChange('vidaUtilAnos')}
          min={0}
          step={1}
        />
        <NumberField
          id="percentCustos"
          label="Percentual de Custos"
          value={formValues.percentCustos}
          onChange={handleNumberChange('percentCustos')}
          suffix="%"
          min={0}
          step={0.01}
          helperText="Informe em decimal. Ex.: 0.1 equivale a 10%."
        />
        <NumberField
          id="percentMargem"
          label="Percentual de Margem"
          value={formValues.percentMargem}
          onChange={handleNumberChange('percentMargem')}
          suffix="%"
          min={0}
          step={0.01}
          helperText="Informe em decimal. Ex.: 0.3 equivale a 30%."
        />
        <NumberField
          id="diasUtilizacaoAnual"
          label="Dias de Utilização Anual"
          value={formValues.diasUtilizacaoAnual}
          onChange={handleNumberChange('diasUtilizacaoAnual')}
          min={0}
          step={1}
        />
        <NumberField
          id="quantidade"
          label="Quantidade"
          value={formValues.quantidade}
          onChange={handleNumberChange('quantidade')}
          min={1}
          step={1}
        />
        <NumberField
          id="numeroPeriodos"
          label="Número de Períodos"
          value={formValues.numeroPeriodos}
          onChange={handleNumberChange('numeroPeriodos')}
          min={1}
          step={1}
        />
        <NumberField
          id="percentDesconto"
          label="Percentual de Desconto"
          value={formValues.percentDesconto}
          onChange={handleNumberChange('percentDesconto')}
          suffix="%"
          min={0}
          step={0.01}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="tipoPeriodo" className="text-sm font-medium text-slate-700">
            Tipo de Período
          </label>
          <select
            id="tipoPeriodo"
            value={formValues.tipoPeriodo}
            onChange={handleSelectChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {periodOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={!canSubmit}
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-6 py-2 text-sm font-semibold text-white shadow transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {isSubmitting ? 'Calculando...' : 'Calcular valores'}
        </button>
      </div>
    </form>
  )
}

interface NumberFieldProps {
  id: string
  label: string
  value: number
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  min?: number
  step?: number
  prefix?: string
  suffix?: string
  helperText?: string
}

const NumberField = ({ id, label, value, onChange, min, step, prefix, suffix, helperText }: NumberFieldProps) => {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500">
        {prefix ? <span className="text-slate-500">{prefix}</span> : null}
        <input
          id={id}
          name={id}
          type="number"
          inputMode="decimal"
          className="w-full border-0 p-0 text-slate-900 outline-none focus:ring-0"
          value={value}
          onChange={onChange}
          min={min}
          step={step}
        />
        {suffix ? <span className="text-slate-500">{suffix}</span> : null}
      </div>
      {helperText ? <span className="text-xs text-slate-500">{helperText}</span> : null}
    </div>
  )
}

export default CalculatorForm
