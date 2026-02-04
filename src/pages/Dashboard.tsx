import { SummaryCards } from '@/components/dashboard/SummaryCards'
import { WorkingCapitalChart } from '@/components/dashboard/WorkingCapitalChart'
import { RecentTransactions } from '@/components/dashboard/RecentTransactions'
import { WalletCards } from '@/components/dashboard/WalletCards'
import { ScheduledTransfers } from '@/components/dashboard/ScheduledTransfers'

export function Dashboard() {
  return (
    <div className="mx-4 sm:mx-10 ">
      <div className="grid gap-6 grid-cols-1 xl-custom:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-[30px]">
          <SummaryCards />
          <WorkingCapitalChart />
          <RecentTransactions />
        </div>

        <div className="flex flex-col gap-[30px]">
          <WalletCards />
          <ScheduledTransfers />
        </div>
      </div>
    </div>
  )
}