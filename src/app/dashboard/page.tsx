import { Suspense } from "react"
import { Header } from "@/components/header"
import { TransactionSummary } from "@/components/transaction-summary"
import { FinancialTrend } from "@/components/financial-trend"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { createClient } from "@/lib/supabase/server"
// import { formatCurrency } from "@/lib/utils" // Unused import removed

async function getTransactionSummary() {
  try {
    const supabase = await createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const { data: transactions } = await supabase
      .from('transactions')
      .select('amount, type')
      .eq('user_id', user.id)

    if (!transactions) return null

    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)

    return {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses
    }
  } catch (error) {
    console.error('Error fetching transaction summary:', error)
    return null
  }
}

async function getFinancialTrend() {
  try {
    const supabase = await createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return null

    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()
    const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1
    const previousYear = currentMonth === 0 ? currentYear - 1 : currentYear

    // Get current month transactions
    const { data: currentTransactions } = await supabase
      .from('transactions')
      .select('amount, type')
      .eq('user_id', user.id)
      .gte('date', `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-01`)
      .lt('date', `${currentYear}-${String(currentMonth + 2).padStart(2, '0')}-01`)

    // Get previous month transactions
    const { data: previousTransactions } = await supabase
      .from('transactions')
      .select('amount, type')
      .eq('user_id', user.id)
      .gte('date', `${previousYear}-${String(previousMonth + 1).padStart(2, '0')}-01`)
      .lt('date', `${previousYear}-${String(previousMonth + 2).padStart(2, '0')}-01`)

    const currentPeriod = currentTransactions?.reduce((sum, t) => 
      sum + (t.type === 'income' ? t.amount : -t.amount), 0) || 0

    const previousPeriod = previousTransactions?.reduce((sum, t) => 
      sum + (t.type === 'income' ? t.amount : -t.amount), 0) || 0

    const trendPercentage = previousPeriod !== 0 
      ? ((currentPeriod - previousPeriod) / Math.abs(previousPeriod)) * 100
      : 0

    return {
      current_period: currentPeriod,
      previous_period: previousPeriod,
      trend_percentage: trendPercentage
    }
  } catch (error) {
    console.error('Error fetching financial trend:', error)
    return null
  }
}

function SummarySkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <Card key={i}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-8 w-32" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function TrendSkeleton() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-4" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex justify-between items-center">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default async function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto py-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your financial activity
          </p>
        </div>

        <Suspense fallback={<SummarySkeleton />}>
          <TransactionSummaryWrapper />
        </Suspense>

        <div className="grid gap-6 md:grid-cols-2">
          <Suspense fallback={<TrendSkeleton />}>
            <TrendWrapper />
          </Suspense>
          
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Your recent transactions will appear here.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

async function TransactionSummaryWrapper() {
  const summary = await getTransactionSummary()
  
  if (!summary) {
    return <SummarySkeleton />
  }

  return (
    <TransactionSummary
      totalIncome={summary.totalIncome}
      totalExpenses={summary.totalExpenses}
      balance={summary.balance}
    />
  )
}

async function TrendWrapper() {
  const trend = await getFinancialTrend()
  
  if (!trend) {
    return <TrendSkeleton />
  }

  return <FinancialTrend trend={trend} period="Monthly" />
}

