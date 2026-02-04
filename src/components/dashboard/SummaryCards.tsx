import { memo } from 'react'
import { useFinancialSummary } from '@/hooks/useFinancial'
import { formatCurrency } from '@/lib/format'
import { SkeletonShimmer } from '@/components/ui/Skeleton'

// Memoized Card Component
const SummaryCard = memo(({ 
  label, 
  value, 
  icon, 
  dark 
}: { 
  label: string
  value: string
  icon: string
  dark: boolean 
}) => (
  <div
    className={`flex h-[105px] w-full items-center gap-[15px] rounded-[10px] px-5 py-6 ${
      dark ? 'bg-[#363A3F]' : 'bg-[#F8F8F8]'
    }`}
  >
    <div className="flex-shrink-0">
      <img 
        src={icon} 
        className="h-[42px] w-[42px]" 
        alt="" 
        loading="lazy"
      />
    </div>
    <div className="flex min-w-0 flex-col gap-2">
      <span className="text-sm font-normal leading-[100%] tracking-normal text-[#929EAE]">
        {label}
      </span>
      <p className={`break-words text-xl font-bold leading-[100%] tracking-normal sm:text-2xl ${
        dark ? 'text-white' : 'text-[#363A3F]'
      }`}>
        {value}
      </p>
    </div>
  </div>
))

SummaryCard.displayName = 'SummaryCard'

export function SummaryCards() {
  const { data, isPending, isError } = useFinancialSummary()

  if (isPending || isError) {
    return (
      <div className="grid grid-cols-1 gap-[25px] sm:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <SkeletonShimmer key={i} className="h-[105px]" />
        ))}
      </div>
    )
  }

  const cards = [
    {
      label: 'Total balance',
      value: formatCurrency(data!.totalBalance.amount, data!.totalBalance.currency),
      icon: '/assets/images/total-balance-icon.png',
      dark: true,
    },
    {
      label: 'Total spending',
      value: formatCurrency(data!.totalExpense.amount, data!.totalExpense.currency),
      icon: '/assets/images/total-spending-icon.png',
      dark: false,
    },
    {
      label: 'Total saved',
      value: formatCurrency(data!.totalSavings.amount, data!.totalSavings.currency),
      icon: '/assets/images/total-saved-icon.png',
      dark: false,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-[25px] sm:grid-cols-3">
      {cards.map((card) => (
        <SummaryCard key={card.label} {...card} />
      ))}
    </div>
  )
}