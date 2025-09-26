export interface Transaction {
  id: string
  amount: number
  description: string
  category: string
  type: 'income' | 'expense'
  date: string
  created_at: string
  updated_at: string
  user_id: string
}

export interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface TransactionFormData {
  amount: number
  description: string
  category: string
  type: 'income' | 'expense'
  date: string
}

export interface FinanceTrend {
  current_period: number
  previous_period: number
  trend_percentage: number
}

export interface PaginatedTransactions {
  data: Transaction[]
  count: number
  page: number
  limit: number
  has_more: boolean
}
