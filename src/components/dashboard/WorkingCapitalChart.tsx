import { useState, useMemo, useCallback } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useWorkingCapital } from '@/hooks/useFinancial'
import { formatCurrency } from '@/lib/format'
import { SkeletonShimmer } from '@/components/ui/Skeleton'

const periods = ['Last 6 months', 'Last 12 months'] as const

export function WorkingCapitalChart() {
  const [periodIndex, setPeriodIndex] = useState(0)
  const period = periodIndex === 0 ? 'last6Months' : 'last12Months'
  const { data, isPending, isError } = useWorkingCapital(period)

  // Memoize Y-axis domain calculation
  const yAxisDomain = useMemo(() => {
    if (!data) return [0, 10000]
    const allValues = data.flatMap(d => [d.income, d.expense])
    const minValue = Math.min(...allValues)
    const maxValue = Math.max(...allValues)
    return [Math.floor(minValue * 0.8), Math.ceil(maxValue * 1.2)]
  }, [data])

  // Memoize tooltip formatter
  const tooltipFormatter = useCallback(
    (value: number) => [formatCurrency(value, 'TRY'), ''],
    []
  )

  // Memoize Y-axis tick formatter
  const yAxisTickFormatter = useCallback(
    (v: number) => `${(v / 1000).toFixed(0)}K`,
    []
  )

  const handlePeriodChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setPeriodIndex(Number(e.target.value))
    },
    []
  )

  if (isPending || isError || !data) {
    return (
      <div className="h-[300px] rounded-xl border border-[#F5F5F5] bg-white px-4 py-[15px] sm:h-[300px] sm:px-[25px]">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold leading-[100%] tracking-normal text-[#1B212D] sm:text-[18px]">
            Working Capital
          </h2>
          <SkeletonShimmer className="h-8 w-24" />
        </div>
        <SkeletonShimmer className="mt-4 w-full" />
      </div>
    )
  }

  return (
    <div className="h-[300px] rounded-xl border border-[#F5F5F5] bg-white px-4 py-[15px] sm:h-[300px] sm:px-[25px]">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <h2 className="text-base font-semibold leading-[100%] tracking-normal text-[#1B212D] sm:text-[18px]">
          Working Capital
        </h2>

        <div className="flex w-full flex-col items-start gap-4 sm:w-auto sm:flex-row sm:items-center sm:gap-[195px]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#29A073]"></div>
              <span className="text-xs font-normal leading-[100%] tracking-normal text-[#1B212D]">
                Income
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#C8EE44]"></div>
              <span className="text-xs font-normal leading-[100%] tracking-normal text-[#1B212D]">
                Expenses
              </span>
            </div>
          </div>

          <select
            value={periodIndex}
            onChange={handlePeriodChange}
            className="h-[30px] w-full rounded-[5px] bg-[#F8F8F8] px-[10px] py-[6px] pr-[8px] text-xs font-normal leading-[100%] tracking-normal text-[#1B212D] focus:outline-none sm:w-[130px]"
            aria-label="Dönem seçin"
          >
            {periods.map((p, i) => (
              <option key={p} value={i}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 h-[calc(100%-80px)] w-full sm:h-[calc(100%-60px)]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 10, fill: '#929EAE', fontFamily: 'Kumbh Sans', fontWeight: 400 }}
              tickLine={false}
              axisLine={{ stroke: '#e5e7eb' }}
            />
            <YAxis
              domain={yAxisDomain}
              tick={{ fontSize: 10, fill: '#929EAE', fontFamily: 'Kumbh Sans', fontWeight: 400 }}
              tickFormatter={yAxisTickFormatter}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                fontFamily: 'Kumbh Sans',
              }}
              formatter={tooltipFormatter}
              labelFormatter={(label) => `Ay: ${label}`}
            />
            <Line
              type="natural"
              dataKey="income"
              name="Income"
              stroke="#29A073"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="natural"
              dataKey="expense"
              name="Expenses"
              stroke="#C8EE44"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}