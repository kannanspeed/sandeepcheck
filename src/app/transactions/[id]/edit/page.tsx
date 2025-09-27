"use client"

import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { TransactionForm } from "@/components/transaction-form"
import { updateTransaction } from "@/lib/actions/transactions"
import { createClient } from "@/lib/supabase/client"
import { Transaction } from "@/lib/types"
import { useEffect, useState, use } from "react"

interface EditTransactionPageProps {
  params: Promise<{
    id: string
  }>
}

export default function EditTransactionPage({ params }: EditTransactionPageProps) {
  const resolvedParams = use(params)
  const [transaction, setTransaction] = useState<Transaction | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function getTransaction() {
      const supabase = createClient()
      
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        setLoading(false)
        return
      }

      const { data: transactionData } = await supabase
        .from('transactions')
        .select('*')
        .eq('id', resolvedParams.id)
        .eq('user_id', user.id)
        .single()

      setTransaction(transactionData)
      setLoading(false)
    }

    getTransaction()
  }, [resolvedParams.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!transaction) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Edit Transaction</h1>
          <p className="text-muted-foreground">
            Update your transaction details
          </p>
        </div>
        
        <TransactionForm 
          onSubmit={async (data) => {
            const result = await updateTransaction(resolvedParams.id, data)
            if (result && 'errors' in result) {
              // Handle validation errors - they should be caught by the form validation
              console.error('Validation errors:', result.errors)
            } else if (result && 'message' in result) {
              // Handle server errors
              console.error('Server error:', result.message)
            }
            // If no result, the function redirected successfully
          }}
          submitText="Update Transaction"
          defaultValues={{
            amount: transaction.amount,
            description: transaction.description,
            category: transaction.category,
            type: transaction.type,
            date: transaction.date,
          }}
        />
      </main>
    </div>
  )
}
