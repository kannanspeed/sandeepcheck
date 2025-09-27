"use client"

import { Header } from "@/components/header"
import { TransactionForm } from "@/components/transaction-form"
import { createTransaction } from "@/lib/actions/transactions"

export default function NewTransactionPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Add Transaction</h1>
          <p className="text-muted-foreground">
            Record a new income or expense
          </p>
        </div>
        
        <TransactionForm 
          onSubmit={async (data) => {
            const result = await createTransaction(data)
            if (result && 'errors' in result) {
              // Handle validation errors - they should be caught by the form validation
              console.error('Validation errors:', result.errors)
            } else if (result && 'message' in result) {
              // Handle server errors
              console.error('Server error:', result.message)
            }
            // If no result, the function redirected successfully
          }}
          submitText="Add Transaction"
        />
      </main>
    </div>
  )
}
