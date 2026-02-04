import { memo, useMemo } from 'react'
import { useRecentTransactions } from '@/hooks/useFinancial'
import { formatCurrency, formatDateTime } from '@/lib/format'
import { SkeletonShimmer } from '@/components/ui/Skeleton'

// Memoized Transaction Row
const TransactionRow = memo(({ 
  transaction, 
  showDivider 
}: { 
  transaction: any
  showDivider: boolean 
}) => (
  <tr>
    <td className="pt-[14px]">
      <div className="flex items-center gap-3">
        <img
          src={transaction.image}
          alt={transaction.name}
          className="h-10 w-10 rounded object-cover"
          loading="lazy"
        />
        <div>
          <p className="text-body-primary">{transaction.name}</p>
          <p className="mt-1 text-body-secondary">{transaction.business}</p>
        </div>
      </div>
      {showDivider && (
        <div className="mt-[14px] border-t border-[#F5F5F5]" />
      )}
    </td>
    <td className="pt-[14px] text-center">
      <p className="text-body-medium">{transaction.type}</p>
    </td>
    <td className="pt-[14px] text-center">
      <p className="text-body-bold">
        {formatCurrency(Math.abs(transaction.amount), transaction.currency)}
      </p>
    </td>
    <td className="pt-[14px] text-center">
      <p className="text-body-medium">{formatDateTime(transaction.date, 'en-GB')}</p>
    </td>
  </tr>
))

TransactionRow.displayName = 'TransactionRow'

export function RecentTransactions() {
  const { data, isPending, isError } = useRecentTransactions()

  // Memoize sliced data
  const displayData = useMemo(() => {
    if (!data) return []
    return data.slice(0, 3)
  }, [data])

  if (isPending || isError || !data) {
    return (
      <div className="rounded-xl border border-[#F5F5F5] bg-white p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Recent Transaction</h2>
          <SkeletonShimmer className="h-4 w-16" />
        </div>
        <div className="mt-4 space-y-3">
          {[1, 2, 3].map((i) => (
            <SkeletonShimmer key={i} className="h-14 w-full" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-[#F5F5F5] bg-white p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Recent Transaction</h2>
        <a href="#view-all" className="text-view-all hover:underline">
          View All &gt;
        </a>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left" role="table">
          <thead>
            <tr className="border-b border-[#F5F5F5]">
              <th className="pb-3 text-table-header">NAME/BUSINESS</th>
              <th className="pb-3 text-center text-table-header">TYPE</th>
              <th className="pb-3 text-center text-table-header">AMOUNT</th>
              <th className="pb-3 text-center text-table-header">DATE</th>
            </tr>
          </thead>
          <tbody>
            {displayData.map((t, index) => (
              <TransactionRow 
                key={t.id} 
                transaction={t} 
                showDivider={index < displayData.length - 1} 
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}