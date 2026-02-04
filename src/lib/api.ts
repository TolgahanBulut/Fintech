const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://case.nodelabs.dev/api'

export async function api<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const url = path.startsWith('http') ? path : `${BASE_URL}${path}`
  
  const authData = localStorage.getItem('fintech-auth')
  let token = null
  if (authData) {
    try {
      const parsed = JSON.parse(authData)
      token = parsed.state?.token
    } catch (e) {
      console.error('Auth parse error:', e)
    }
  }
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  
  if (options?.headers) {
    Object.assign(headers, options.headers)
  }

  try {
    // 15 saniye timeout 
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 15000)
    
    const res = await fetch(url, {
      ...options,
      headers,
      signal: controller.signal,
    })
    
    clearTimeout(timeoutId)
    
    if (!res.ok) {
      const err = await res.json().catch(() => ({}))
      throw new Error((err as { message?: string }).message ?? `HTTP ${res.status}`)
    }
    return res.json() as Promise<T>
  } catch (error) {
    // Network errors
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        throw new Error('İstek zaman aşımına uğradı. Lütfen tekrar deneyin.')
      }
      if (error.message.includes('Failed to fetch')) {
        throw new Error('Bağlantı hatası. İnternet bağlantınızı kontrol edin.')
      }
    }
    throw error
  }
}

// Auth Types
export type RegisterRequest = {
  fullName: string
  email: string
  password: string
}

export type LoginRequest = {
  email: string
  password: string
}

export type AuthResponse = {
  success: boolean
  message: string
  data: {
    user: {
      id: string
      fullName: string
      email: string
      role: string
      isActive: boolean
      lastLoginAt: string
      lastLoginIP: string
      createdAt: string
      updatedAt: string
    }
    accessToken: string
  }
}

export type RegisterResponse = {
  success: boolean
  message: string
  data: {
    id: string
    fullName: string
    email: string
  }
}

// Financial Types
export type FinancialSummary = {
  totalBalance: {
    amount: number
    currency: string
    change: {
      percentage: number
      trend: string
    }
  }
  totalExpense: {
    amount: number
    currency: string
    change: {
      percentage: number
      trend: string
    }
  }
  totalSavings: {
    amount: number
    currency: string
    change: {
      percentage: number
      trend: string
    }
  }
  lastUpdated: string
}

export type WorkingCapitalPoint = {
  month: string
  income: number
  expense: number
  net: number
}

export type Transaction = {
  id: string
  name: string
  business: string
  image: string
  type: string
  amount: number
  currency: string
  date: string
  status: string
}

export type ScheduledTransfer = {
  id: string
  name: string
  image: string
  date: string
  amount: number
  currency: string
  status: string
}

export type WalletCard = {
  id: string
  name: string
  type: string
  cardNumber: string
  bank: string
  network: string
  expiryMonth: number
  expiryYear: number
  color: string
  isDefault: boolean
}

// Auth API Functions
export async function registerUser(data: RegisterRequest): Promise<RegisterResponse> {
  return api<RegisterResponse>('/users/register', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function loginUser(data: LoginRequest): Promise<AuthResponse> {
  return api<AuthResponse>('/users/login', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

// Financial API Functions
export async function getFinancialSummary(): Promise<{ 
  success: boolean
  data: FinancialSummary 
}> {
  return api<{ success: boolean; data: FinancialSummary }>('/financial/summary')
}

export async function getWorkingCapital(
  period?: 'last6Months' | 'last12Months'
): Promise<{ 
  success: boolean
  data: { 
    period: string
    currency: string
    data: WorkingCapitalPoint[]
    summary: {
      totalIncome: number
      totalExpense: number
      netBalance: number
    }
  } 
}> {
  const q = period ? `?period=${period}` : ''
  return api<{ 
    success: boolean
    data: { 
      period: string
      currency: string
      data: WorkingCapitalPoint[]
      summary: {
        totalIncome: number
        totalExpense: number
        netBalance: number
      }
    } 
  }>(`/financial/working-capital${q}`)
}

export async function getRecentTransactions(): Promise<{ 
  success: boolean
  data: { 
    transactions: Transaction[]
    summary: {
      totalIncome: number
      totalExpense: number
      count: number
    }
  } 
}> {
  return api<{ 
    success: boolean
    data: { 
      transactions: Transaction[]
      summary: {
        totalIncome: number
        totalExpense: number
        count: number
      }
    } 
  }>('/financial/transactions/recent')
}

export async function getScheduledTransfers(): Promise<{
  success: boolean
  data: {
    transfers: ScheduledTransfer[]
    summary: {
      totalScheduledAmount: number
      count: number
    }
  }
}> {
  return api<{ 
    success: boolean
    data: { 
      transfers: ScheduledTransfer[]
      summary: {
        totalScheduledAmount: number
        count: number
      }
    } 
  }>('/financial/transfers/scheduled')
}

export async function getWalletCards(): Promise<{ 
  success: boolean
  data: {
    cards: WalletCard[]
  }
}> {
  return api<{ success: boolean; data: { cards: WalletCard[] } }>('/financial/wallet')
}