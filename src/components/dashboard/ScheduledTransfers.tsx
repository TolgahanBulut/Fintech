import { memo } from 'react'
import { useScheduledTransfers } from '@/hooks/useFinancial'
import { formatCurrency, formatDateTime } from '@/lib/format'
import { SkeletonShimmer } from '@/components/ui/Skeleton'

const avatarMap: Record<string, string> = {
  'Saleh Ahmed': '/assets/images/saleh.png',
  'Delowar Hossain': '/assets/images/delowar.png',
  'Moinul Hasan Nayem': '/assets/images/moinul.png',
  'Dr. Jubed Ahmed': '/assets/images/jubed.png',
  'AR. Jakir Alp': '/assets/images/alp.png',
}

// Memoized Transfer Item
const TransferItem = memo(({ 
  transfer, 
  showDivider 
}: { 
  transfer: any
  showDivider: boolean 
}) => (
  <div>
    <div className="flex h-[39px] items-center justify-between">
      <div className="flex items-center gap-3">
        <img
          src={avatarMap[transfer.name] || transfer.image}
          alt={transfer.name}
          className="h-[33px] w-[33px] rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <p className="text-transfer-name">{transfer.name}</p>
          <p className="mt-1 text-transfer-date">
            {formatDateTime(transfer.date, 'en-GB')}
          </p>
        </div>
      </div>
      <p className="text-transfer-amount">
        - {formatCurrency(Math.abs(transfer.amount), transfer.currency)}
      </p>
    </div>
    {showDivider && (
      <div className="my-[11px] border-t border-[#FAFAFA]" />
    )}
  </div>
))

TransferItem.displayName = 'TransferItem'

export function ScheduledTransfers() {
  const { data, isPending, isError } = useScheduledTransfers()

  if (isPending || isError || !data) {
    return (
      <div className="rounded-xl bg-white p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Scheduled Transfers</h2>
          <SkeletonShimmer className="h-4 w-16" />
        </div>
        <div className="mt-4 space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonShimmer key={i} className="h-14 w-full" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl bg-white p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Scheduled Transfers</h2>
        <a href="#view-all" className="text-view-all hover:underline">
          View All &gt;
        </a>
      </div>
      <div className="mt-4">
        {data.map((t, index) => (
          <TransferItem 
            key={t.id} 
            transfer={t} 
            showDivider={index < data.length - 1} 
          />
        ))}
      </div>
    </div>
  )
}