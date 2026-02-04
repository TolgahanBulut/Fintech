import { useQuery } from '@tanstack/react-query'
import {
  getFinancialSummary,
  getWorkingCapital,
  getRecentTransactions,
  getScheduledTransfers,
  getWalletCards,
} from '@/lib/api'

export function useFinancialSummary() {
  return useQuery({
    queryKey: ['financial', 'summary'],
    queryFn: async () => {
      const response = await getFinancialSummary()
      return response.data
    },
  })
}

export function useWorkingCapital(period: 'last6Months' | 'last12Months' = 'last6Months') {
  return useQuery({
    queryKey: ['financial', 'working-capital', period],
    queryFn: async () => {
      const response = await getWorkingCapital(period)
      return response.data.data
    },
  })
}

export function useRecentTransactions() {
  return useQuery({
    queryKey: ['financial', 'transactions'],
    queryFn: async () => {
      const response = await getRecentTransactions()
      return response.data.transactions
    },
  })
}

export function useScheduledTransfers() {
  return useQuery({
    queryKey: ['financial', 'transfers'],
    queryFn: async () => {
      const response = await getScheduledTransfers()
      return response.data.transfers
    },
  })
}

export function useWalletCards() {
  return useQuery({
    queryKey: ['financial', 'wallet'],
    queryFn: async () => {
      const response = await getWalletCards()
      return response.data.cards
    },
  })
}